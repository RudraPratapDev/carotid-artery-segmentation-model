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

## 📋 Table of Contents

- [🏥 CarotidAI - Carotid Artery Image Segmentation](#-carotidai---carotid-artery-image-segmentation)
  - [📋 Table of Contents](#-table-of-contents)
  - [🎯 Project Overview](#-project-overview)
  - [🏗️ Architecture](#️-architecture)
  - [🌟 Features](#-features)
  - [🛠️ Technology Stack](#️-technology-stack)
  - [📁 Project Structure](#-project-structure)
  - [⚙️ Prerequisites](#️-prerequisites)
  - [🚀 Installation \& Setup](#-installation--setup)
    - [Backend Setup](#backend-setup)
    - [Frontend Setup](#frontend-setup)
  - [🏃‍♂️ Running the Application](#️-running-the-application)
    - [Option 1: Using Shell Scripts (Recommended)](#option-1-using-shell-scripts-recommended)
    - [Option 2: Manual Setup](#option-2-manual-setup)
  - [🔬 Model Architecture](#-model-architecture)
  - [📊 API Endpoints](#-api-endpoints)
  - [🎓 Research \& Development](#-research--development)
  - [🧪 Testing](#-testing)
  - [📈 Performance](#-performance)
  - [🤝 Contributing](#-contributing)
  - [📄 License](#-license)
  - [👥 Team](#-team)

## 🎯 Project Overview

CarotidAI is a state-of-the-art medical imaging application that leverages deep learning to perform automated segmentation of carotid arteries in medical images. The project implements an **Attention U-Net** architecture, which enhances the standard U-Net model with attention mechanisms to improve segmentation accuracy in medical imaging tasks.

### Key Objectives:
- 🎯 **Accurate Segmentation**: Precise identification and segmentation of carotid arteries
- ⚡ **Real-time Processing**: Fast inference for clinical workflow integration
- 🔬 **Medical Grade**: Designed with medical imaging standards in mind
- 🌐 **User-Friendly Interface**: Intuitive web application for medical professionals

## 🏗️ Architecture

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

## 🌟 Features

### 🖥️ Frontend Features
- **📱 Responsive Design**: Mobile-friendly interface built with Tailwind CSS
- **🖼️ Image Upload**: Drag-and-drop image upload functionality
- **👁️ Real-time Preview**: Instant visualization of uploaded images
- **📊 Results Display**: Interactive display of segmentation results
- **🧭 Navigation**: Multi-page application with routing
- **👥 Team Information**: Dedicated team page

### 🔧 Backend Features
- **🤖 AI Model Integration**: Attention U-Net model for segmentation
- **🔄 Image Processing**: Advanced preprocessing with Albumentations
- **⚡ Fast Inference**: Optimized model serving with PyTorch
- **🌐 CORS Support**: Cross-origin resource sharing enabled
- **📡 RESTful API**: Clean API design for frontend integration

### 🧠 Model Features
- **🎯 Attention Mechanism**: Enhanced U-Net with attention gates
- **📊 Batch Normalization**: Improved training stability
- **🔥 ReLU Activation**: Standard activation for neural networks
- **🎛️ Configurable Architecture**: Flexible model parameters

## 🛠️ Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| ![Python](https://img.shields.io/badge/-Python-3776AB?style=flat&logo=python&logoColor=white) | 3.7+ | Core backend language |
| ![Flask](https://img.shields.io/badge/-Flask-000000?style=flat&logo=flask&logoColor=white) | 2.0+ | Web framework |
| ![PyTorch](https://img.shields.io/badge/-PyTorch-EE4C2C?style=flat&logo=pytorch&logoColor=white) | Latest | Deep learning framework |
| ![OpenCV](https://img.shields.io/badge/-OpenCV-5C3EE8?style=flat&logo=opencv&logoColor=white) | Latest | Computer vision library |
| ![NumPy](https://img.shields.io/badge/-NumPy-013243?style=flat&logo=numpy&logoColor=white) | Latest | Numerical computing |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| ![React](https://img.shields.io/badge/-React-61DAFB?style=flat&logo=react&logoColor=black) | 18.2+ | Frontend framework |
| ![Tailwind CSS](https://img.shields.io/badge/-Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white) | 3.3+ | Styling framework |
| ![Axios](https://img.shields.io/badge/-Axios-5A29E4?style=flat&logo=axios&logoColor=white) | 1.3+ | HTTP client |
| ![React Router](https://img.shields.io/badge/-React_Router-CA4245?style=flat&logo=react-router&logoColor=white) | 6.8+ | Client-side routing |

### Development Tools
- **Jupyter Notebook**: Research and model development
- **Albumentations**: Image augmentation pipeline
- **PIL (Pillow)**: Image processing
- **Flask-CORS**: Cross-origin resource sharing

## 📁 Project Structure

```
carotid-artery-segmentation/
├── 📄 README.md                     # Project documentation
├── 📄 .gitignore                    # Git ignore rules
├── 🔧 run-backend.sh                # Backend startup script
├── 🔧 run-frontend.sh               # Frontend startup script
│
├── 🔬 backend/                      # Flask backend application
│   ├── 🐍 app.py                    # Main Flask application
│   ├── 🧠 attention_unet_best.pth   # Pre-trained model weights
│   └── 📋 requirements.txt          # Python dependencies
│
├── 🌐 frontend/                     # React frontend application
│   ├── 📦 package.json              # Node.js dependencies
│   ├── ⚙️ postcss.config.js         # PostCSS configuration
│   ├── 🎨 tailwind.config.js        # Tailwind CSS configuration
│   ├── 📁 public/
│   │   └── 🌐 index.html            # HTML template
│   └── 📁 src/
│       ├── ⚛️ App.js                # Main React component
│       ├── 🎨 index.css             # Global styles
│       ├── 🚀 index.js              # React entry point
│       ├── 📁 components/
│       │   ├── 🧭 Navbar.js         # Navigation component
│       │   └── 🦶 Footer.js         # Footer component
│       └── 📁 pages/
│           ├── 🏠 Home.js           # Home page
│           ├── 🔬 Segmentation.js   # Segmentation tool
│           └── 👥 Team.js           # Team information
│
└── 📚 notebooks/                    # Research and development
    └── 📓 cartoid-artery-image-segmentation.ipynb
```

## ⚙️ Prerequisites

Before running this application, ensure you have the following installed:

### System Requirements
- **Python**: 3.7 or higher
- **Node.js**: 14.0 or higher
- **npm**: 6.0 or higher
- **Git**: For version control

### Hardware Requirements
- **RAM**: Minimum 8GB (16GB recommended for model training)
- **Storage**: At least 2GB free space
- **GPU**: Optional but recommended for faster inference (CUDA-compatible)

### Operating System
- ✅ **macOS**: 10.14+
- ✅ **Linux**: Ubuntu 18.04+, CentOS 7+
- ✅ **Windows**: 10 (with WSL recommended)

## 🚀 Installation & Setup

### Backend Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd carotid-artery-segmentation
```

2. **Create and activate Python virtual environment**
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate
```

3. **Install Python dependencies**
```bash
cd backend
pip install -r requirements.txt
```

4. **Install PyTorch (if not included in requirements)**
```bash
# For CPU only:
pip install torch torchvision

# For GPU (CUDA 11.8):
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu118
```

5. **Verify model weights**
```bash
# Ensure the model file exists
ls -la attention_unet_best.pth
```

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd ../frontend
```

2. **Install Node.js dependencies**
```bash
npm install
```

3. **Verify installation**
```bash
npm list --depth=0
```

## 🏃‍♂️ Running the Application

### Option 1: Using Shell Scripts (Recommended)

The project includes convenient shell scripts for easy startup:

1. **Start the Backend**
```bash
# From project root directory
chmod +x run-backend.sh
./run-backend.sh
```

2. **Start the Frontend** (in a new terminal)
```bash
# From project root directory
chmod +x run-frontend.sh
./run-frontend.sh
```

### Option 2: Manual Setup

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # If using virtual environment
python app.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### 🌐 Access the Application

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000](http://localhost:5000)

## 🔬 Model Architecture

### Attention U-Net Implementation

The project implements a sophisticated **Attention U-Net** architecture specifically designed for medical image segmentation:

#### Key Components:

1. **Convolutional Blocks (`ConvBlock`)**
   - Double convolution layers with 3x3 kernels
   - Batch normalization for training stability
   - ReLU activation functions
   - No bias in convolution (handled by BatchNorm)

2. **Attention Gates (`AttentionGate`)**
   - Feature-wise attention mechanism
   - Gating signal (g) and feature maps (x) integration
   - Sigmoid activation for attention coefficients
   - Improved focus on relevant image regions

3. **Model Features:**
   - **Input**: RGB medical images
   - **Output**: Binary segmentation masks
   - **Architecture**: Encoder-Decoder with skip connections
   - **Attention**: Spatial attention at multiple scales

#### Model Pipeline:
```
Input Image → Preprocessing → Attention U-Net → Post-processing → Segmentation Mask
```

## 📊 API Endpoints

### Backend API Documentation

| Method | Endpoint | Description | Parameters |
|--------|----------|-------------|------------|
| `GET` | `/` | Health check | None |
| `POST` | `/predict` | Image segmentation | `image`: Base64 encoded image |

#### Example API Usage:

```javascript
// Frontend API call example
const formData = new FormData();
formData.append('image', imageFile);

const response = await axios.post(
  'http://localhost:5000/predict',
  formData,
  {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }
);
```

## 🎓 Research & Development

### Jupyter Notebook

The project includes a comprehensive Jupyter notebook (`cartoid-artery-image-segmentation.ipynb`) for:

- 📊 **Data Exploration**: Medical image dataset analysis
- 🧠 **Model Development**: Architecture experimentation
- 📈 **Training Pipeline**: Model training and validation
- 📊 **Evaluation Metrics**: Performance assessment
- 🔬 **Visualization**: Results and model interpretation

### Running the Notebook:

```bash
cd notebooks
jupyter notebook cartoid-artery-image-segmentation.ipynb
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
python -m pytest tests/  # If tests exist
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Manual Testing
1. Start both backend and frontend
2. Navigate to [http://localhost:3000](http://localhost:3000)
3. Upload a medical image
4. Verify segmentation results

## 📈 Performance

### Expected Performance Metrics:
- **Inference Time**: < 2 seconds per image
- **Model Size**: ~50MB (attention_unet_best.pth)
- **Memory Usage**: ~2GB during inference
- **Supported Formats**: JPEG, PNG, TIFF

### Optimization Features:
- ⚡ Efficient preprocessing pipeline
- 🔄 Batch normalization for stability
- 🎯 Attention mechanisms for accuracy
- 📦 Model quantization support

## 🤝 Contributing

We welcome contributions to improve CarotidAI! Here's how you can help:

### Getting Started:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines:
- Follow PEP 8 for Python code
- Use ESLint for JavaScript code
- Add tests for new features
- Update documentation as needed





<div align="center">

**🏥 CarotidAI - Advancing Medical Imaging with AI**




</div>
