# 🩺 CarotidAI - Medical Image Segmentation

<div align="center">

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)

**AI-powered carotid artery segmentation using Attention U-Net architecture**

*Real-time medical image analysis for healthcare professionals*

</div>

## 🎯 What is CarotidAI?

CarotidAI is an intelligent medical imaging application that automatically identifies and segments carotid arteries in medical images. Built with cutting-edge deep learning technology, it provides fast and accurate results to assist medical professionals in their diagnostic workflow.

### ✨ Key Features

- 🔬 **Attention U-Net Model** - Advanced deep learning architecture for precise segmentation
- ⚡ **Real-time Processing** - Get results in under 2 seconds
- 🌐 **Web-based Interface** - Easy-to-use React frontend with drag-and-drop functionality
- 🏥 **Medical Grade** - Designed specifically for healthcare applications
- 📱 **Responsive Design** - Works seamlessly across all devices

## 🛠️ Tech Stack

**Backend:** Python • Flask • PyTorch • OpenCV • NumPy  
**Frontend:** React • Tailwind CSS • Axios  
**ML/AI:** Attention U-Net • Albumentations • PIL

## 🚀 Quick Start

### Prerequisites
- Python 3.7+ 
- Node.js 14+ 
- npm 6+

### ⚡ Easy Setup (Recommended)

1. **Clone and setup**
```bash
git clone <your-repository-url>
cd carotid-artery-segmentation
```

2. **Backend setup**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
cd backend
pip install -r requirements.txt
```

3. **Frontend setup**
```bash
cd ../frontend
npm install
```

4. **Run the application**
```bash
# Terminal 1 - Start backend
chmod +x run-backend.sh
./run-backend.sh

# Terminal 2 - Start frontend  
chmod +x run-frontend.sh
./run-frontend.sh
```

5. **Access the app**
- 🌐 Frontend: http://localhost:3000
- 🔧 Backend API: http://localhost:5000

### 🔄 Manual Setup

If you prefer manual control:

```bash
# Backend (Terminal 1)
cd backend
source venv/bin/activate
python app.py

# Frontend (Terminal 2)
cd frontend
npm start
```

## 🏗️ Project Structure

```
📦 CarotidAI
├── 🔧 run-backend.sh         # Quick start script for backend
├── 🔧 run-frontend.sh        # Quick start script for frontend
├── 🐍 backend/              # Flask API & ML model
│   ├── app.py               # Main Flask application
│   ├── attention_unet_best.pth  # Pre-trained model weights
│   └── requirements.txt     # Python dependencies
├── ⚛️ frontend/             # React web application
│   ├── package.json         # Node.js dependencies
│   ├── src/
│   │   ├── App.js          # Main React component
│   │   ├── components/     # UI components
│   │   └── pages/          # Application pages
│   └── public/             # Static files
└── 📓 notebooks/           # Research & development
    └── cartoid-artery-image-segmentation.ipynb
```

## 🧠 How It Works

```mermaid
graph TD
    A[Web Browser] -->|HTTP Requests| B[React Frontend]
    B -->|API Calls| C[Flask Backend]
    C -->|Image Processing| D[OpenCV/PIL]
    C -->|Model Inference| E[Attention U-Net Model]
    E -->|PyTorch| F[Pre-trained Weights]
    C -->|Segmentation Results| B
    B -->|Display Results| A
    
    G[Jupyter Notebook] -->|Training/Research| E
    H[Medical Images] -->|Input| C
    C -->|Segmented Output| I[Medical Professionals]
```

1. **Upload** - User uploads medical image via web interface
2. **Process** - Image is preprocessed and sent to Attention U-Net model
3. **Analyze** - AI model performs segmentation using attention mechanisms
4. **Results** - Segmented output is displayed with highlighted carotid arteries

## 🔬 Model Architecture

**Attention U-Net** combines the power of U-Net architecture with attention mechanisms:

- **Encoder-Decoder Structure** - Captures both local and global features
- **Attention Gates** - Focuses on relevant image regions
- **Skip Connections** - Preserves fine-grained details
- **Batch Normalization** - Ensures stable training

```
Input → Preprocessing → Attention U-Net → Post-processing → Segmentation Result
```

## 📡 API Reference

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check |
| `POST` | `/predict` | Image segmentation |

### Example Usage

```javascript
const formData = new FormData();
formData.append('image', imageFile);

fetch('http://localhost:5000/predict', {
  method: 'POST',
  body: formData
})
.then(response => response.json())
.then(result => console.log(result));
```

## 🎓 Development & Research

The project includes a Jupyter notebook for:
- Model training and experimentation
- Data analysis and visualization  
- Performance evaluation

```bash
cd notebooks
jupyter notebook cartoid-artery-image-segmentation.ipynb
```

## 🧪 Testing

```bash
# Backend tests
cd backend && python -m pytest

# Frontend tests  
cd frontend && npm test

# Manual testing
# 1. Start both servers
# 2. Visit http://localhost:3000
# 3. Upload a medical image
# 4. Verify segmentation results
```

## 📈 Performance

- **⚡ Speed:** < 2 seconds per image
- **💾 Model Size:** ~50MB
- **🖥️ Memory:** ~2GB during inference
- **📸 Formats:** JPEG, PNG, TIFF

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file

---

<div align="center">

**Built with ❤️ for advancing medical imaging**

*CarotidAI - Making medical image analysis faster and more accessible*

</div>