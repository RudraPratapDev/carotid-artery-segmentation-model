from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import torch
import torch.nn as nn
import cv2
import numpy as np
from PIL import Image
import albumentations as A
from albumentations.pytorch import ToTensorV2
import io
import base64
import os

app = Flask(__name__)
CORS(app)

class ConvBlock(nn.Module):
    def __init__(self, in_channels, out_channels):
        super().__init__()
        self.conv = nn.Sequential(
            nn.Conv2d(in_channels, out_channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(out_channels),
            nn.ReLU(inplace=True),
            nn.Conv2d(out_channels, out_channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(out_channels),
            nn.ReLU(inplace=True)
        )
    def forward(self, x):
        return self.conv(x)

class AttentionGate(nn.Module):
    def __init__(self, F_g, F_l, F_int):
        super(AttentionGate, self).__init__()
        self.W_g = nn.Sequential(
            nn.Conv2d(F_g, F_int, kernel_size=1, stride=1, padding=0, bias=True),
            nn.BatchNorm2d(F_int)
        )
        self.W_x = nn.Sequential(
            nn.Conv2d(F_l, F_int, kernel_size=1, stride=1, padding=0, bias=True),
            nn.BatchNorm2d(F_int)
        )
        self.psi = nn.Sequential(
            nn.Conv2d(F_int, 1, kernel_size=1, stride=1, padding=0, bias=True),
            nn.BatchNorm2d(1),
            nn.Sigmoid()
        )
        self.relu = nn.ReLU(inplace=True)

    def forward(self, g, x):
        g1 = self.W_g(g)
        x1 = self.W_x(x)
        psi = self.relu(g1 + x1)
        psi = self.psi(psi)
        return x * psi

class AttentionUNet(nn.Module):
    def __init__(self, n_channels=3, n_classes=1, bilinear=True):
        super(AttentionUNet, self).__init__()
        self.n_channels = n_channels
        self.n_classes = n_classes
        self.bilinear = bilinear
        
        features = [64, 128, 256, 512, 1024]

        self.inc = ConvBlock(n_channels, features[0])
        self.down1 = nn.MaxPool2d(2)
        self.conv1 = ConvBlock(features[0], features[1])
        self.down2 = nn.MaxPool2d(2)
        self.conv2 = ConvBlock(features[1], features[2])
        self.down3 = nn.MaxPool2d(2)
        self.conv3 = ConvBlock(features[2], features[3])
        self.down4 = nn.MaxPool2d(2)
        self.conv4 = ConvBlock(features[3], features[4])
        
        self.up1 = nn.ConvTranspose2d(features[4], features[3], kernel_size=2, stride=2)
        self.att1 = AttentionGate(F_g=features[3], F_l=features[3], F_int=features[2])
        self.up_conv1 = ConvBlock(features[4], features[3])

        self.up2 = nn.ConvTranspose2d(features[3], features[2], kernel_size=2, stride=2)
        self.att2 = AttentionGate(F_g=features[2], F_l=features[2], F_int=features[1])
        self.up_conv2 = ConvBlock(features[3], features[2])

        self.up3 = nn.ConvTranspose2d(features[2], features[1], kernel_size=2, stride=2)
        self.att3 = AttentionGate(F_g=features[1], F_l=features[1], F_int=features[0])
        self.up_conv3 = ConvBlock(features[2], features[1])

        self.up4 = nn.ConvTranspose2d(features[1], features[0], kernel_size=2, stride=2)
        self.att4 = AttentionGate(F_g=features[0], F_l=features[0], F_int=32)
        self.up_conv4 = ConvBlock(features[1], features[0])

        self.outc = nn.Conv2d(features[0], n_classes, kernel_size=1)

    def forward(self, x):
        x1 = self.inc(x)
        d1 = self.down1(x1)
        x2 = self.conv1(d1)
        d2 = self.down2(x2)
        x3 = self.conv2(d2)
        d3 = self.down3(x3)
        x4 = self.conv3(d3)
        d4 = self.down4(x4)
        x5 = self.conv4(d4)

        up_1 = self.up1(x5)
        att_1 = self.att1(g=up_1, x=x4)
        cat_1 = torch.cat([att_1, up_1], dim=1)
        dec_1 = self.up_conv1(cat_1)

        up_2 = self.up2(dec_1)
        att_2 = self.att2(g=up_2, x=x3)
        cat_2 = torch.cat([att_2, up_2], dim=1)
        dec_2 = self.up_conv2(cat_2)

        up_3 = self.up3(dec_2)
        att_3 = self.att3(g=up_3, x=x2)
        cat_3 = torch.cat([att_3, up_3], dim=1)
        dec_3 = self.up_conv3(cat_3)

        up_4 = self.up4(dec_3)
        att_4 = self.att4(g=up_4, x=x1)
        cat_4 = torch.cat([att_4, up_4], dim=1)
        dec_4 = self.up_conv4(cat_4)
        
        logits = self.outc(dec_4)
        return torch.sigmoid(logits)

# Global model variable
model = None
device = None

def load_model():
    global model, device
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = AttentionUNet()
    try:
        model.load_state_dict(torch.load('attention_unet_best.pth', map_location=device))
        model.to(device)
        model.eval()
        print(f"Model loaded successfully on {device}")
        return True
    except FileNotFoundError:
        print("Model file 'attention_unet_best.pth' not found")
        return False

def preprocess_image(image):
    transform = A.Compose([
        A.Resize(256, 256),
        A.Normalize(mean=(0.5, 0.5, 0.5), std=(0.5, 0.5, 0.5)),
        ToTensorV2(),
    ])
    
    image_np = np.array(image)
    transformed = transform(image=image_np)
    return transformed['image'].unsqueeze(0)

def predict_mask(image_tensor):
    global model, device
    with torch.no_grad():
        image_tensor = image_tensor.to(device)
        prediction = model(image_tensor)
        mask = (prediction > 0.5).float()
        return mask.squeeze().cpu().numpy()

def create_overlay(image, mask, alpha=0.3):
    image_np = np.array(image)
    mask_resized = cv2.resize(mask, (image_np.shape[1], image_np.shape[0]))
    
    overlay = image_np.copy()
    overlay[mask_resized > 0.5] = [255, 0, 0]
    
    result = cv2.addWeighted(image_np, 1-alpha, overlay, alpha, 0)
    return result

def numpy_to_base64(array):
    if len(array.shape) == 2:
        array = (array * 255).astype(np.uint8)
        image = Image.fromarray(array, mode='L')
    else:
        array = array.astype(np.uint8)
        image = Image.fromarray(array)
    
    buffer = io.BytesIO()
    image.save(buffer, format='PNG')
    buffer.seek(0)
    return base64.b64encode(buffer.getvalue()).decode()

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "model_loaded": model is not None})

@app.route('/api/predict', methods=['POST'])
def predict():
    if model is None:
        return jsonify({"error": "Model not loaded"}), 500
    
    try:
        file = request.files['image']
        image = Image.open(file.stream).convert('RGB')
        
        # Preprocess and predict
        image_tensor = preprocess_image(image)
        mask = predict_mask(image_tensor)
        
        # Create overlay
        overlay = create_overlay(image, mask)
        
        # Convert to base64
        mask_b64 = numpy_to_base64(mask)
        overlay_b64 = numpy_to_base64(overlay)
        
        return jsonify({
            "success": True,
            "mask": mask_b64,
            "overlay": overlay_b64
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    if load_model():
        app.run(debug=True, host='0.0.0.0', port=5001)
    else:
        print("Failed to load model. Please ensure 'attention_unet_best.pth' is available.")