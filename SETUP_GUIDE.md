# Adversarial Attack Detection System

## 🚀 Quick Start Guide

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Create virtual environment (optional but recommended):
```bash
python -m venv venv
```

3. Activate virtual environment:
- Windows: `venv\Scripts\activate`
- Linux/Mac: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Start backend server:
```bash
python app.py
```

Backend will run on: http://localhost:5000

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on: http://localhost:5173 (or next available port)

## 📋 API Endpoints

### GET /api/health
Health check endpoint

### POST /api/detect
Upload and analyze image for adversarial attacks
- Method: POST
- Body: FormData with 'file' field
- Supported formats: PNG, JPG, JPEG
- Max size: 10MB

### GET /api/stats
Get system statistics

### GET /api/methods
Get available detection methods

## 🔧 Adding Your Detection Methodology

Edit the `detect_adversarial_attack()` function in `backend/app.py`:

```python
def detect_adversarial_attack(image_data):
    # Replace this with your actual detection algorithm
    # image_data: numpy array of the image
    
    # Your implementation here
    # Return dictionary with:
    # - isAdversarial: boolean
    # - confidence: float (0-100)
    # - attackType: string
    # - perturbationLevel: float
    # - modelAccuracy: float
    
    return {
        'isAdversarial': True/False,
        'confidence': 95.5,
        'attackType': 'FGSM',
        'perturbationLevel': 0.05,
        'modelAccuracy': 96.2
    }
```

## 🎨 Features

- ✅ Modern, responsive UI with dark theme
- ✅ Real-time image upload and preview
- ✅ Adversarial attack detection
- ✅ Confidence score visualization
- ✅ Multiple attack type detection (FGSM, PGD, DeepFool, C&W)
- ✅ System statistics dashboard
- ✅ Processing time tracking
- ✅ RESTful API backend

## 📁 Project Structure

```
.
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main React component
│   │   ├── index.css        # Global styles
│   │   └── services/
│   │       └── api.js       # API service
│   ├── package.json
│   └── vite.config.js
│
└── backend/
    ├── app.py               # Flask application
    ├── requirements.txt     # Python dependencies
    └── uploads/             # Uploaded images folder
```

Good luck with your project review! 🎓
