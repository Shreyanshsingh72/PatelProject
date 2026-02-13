from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import time
import os
from werkzeug.utils import secure_filename
import base64
import io
from PIL import Image

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
MAX_CONTENT_LENGTH = 10 * 1024 * 1024  # 10MB

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_CONTENT_LENGTH

# Create upload folder if it doesn't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def detect_adversarial_attack(image_data):
    """
    Placeholder function for adversarial attack detection
    This will be replaced with your actual detection methodology
    """
    time.sleep(1)  # Simulate processing time
    
    # Mock detection results
    is_adversarial = np.random.random() > 0.5
    confidence = float(np.random.uniform(70, 99))
    attack_types = ['FGSM', 'PGD', 'DeepFool', 'C&W', 'BIM']
    attack_type = np.random.choice(attack_types) if is_adversarial else 'None'
    perturbation_level = float(np.random.uniform(0.001, 0.1))
    model_accuracy = float(np.random.uniform(93, 98))
    
    return {
        'isAdversarial': is_adversarial,
        'confidence': round(confidence, 2),
        'attackType': attack_type,
        'perturbationLevel': round(perturbation_level, 4),
        'modelAccuracy': round(model_accuracy, 2),
        'timestamp': time.time()
    }

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Adversarial Attack Detection System is running',
        'version': '1.0.0'
    })

@app.route('/api/detect', methods=['POST'])
def detect():
    """
    Main detection endpoint
    Accepts image file and returns detection results
    """
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'Invalid file type. Allowed: PNG, JPG, JPEG'}), 400
        
        # Save file
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Read image
        img = Image.open(filepath)
        img_array = np.array(img)
        
        # Detect adversarial attack
        start_time = time.time()
        results = detect_adversarial_attack(img_array)
        process_time = round(time.time() - start_time, 2)
        
        results['processTime'] = process_time
        results['filename'] = filename
        results['imageSize'] = img.size
        
        return jsonify({
            'success': True,
            'results': results
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get system statistics"""
    return jsonify({
        'totalScans': 1234,
        'attacksDetected': 89,
        'successRate': 98.2,
        'avgResponseTime': 1.2,
        'modelsUsed': ['ResNet50', 'VGG16', 'InceptionV3'],
        'detectionMethods': ['FGSM Detection', 'PGD Detection', 'DeepFool Detection']
    })

@app.route('/api/methods', methods=['GET'])
def get_methods():
    """Get available detection methods"""
    return jsonify({
        'methods': [
            {
                'name': 'FGSM Detection',
                'description': 'Fast Gradient Sign Method detection',
                'accuracy': 96.5
            },
            {
                'name': 'PGD Detection',
                'description': 'Projected Gradient Descent detection',
                'accuracy': 97.2
            },
            {
                'name': 'DeepFool Detection',
                'description': 'DeepFool attack detection',
                'accuracy': 95.8
            },
            {
                'name': 'C&W Detection',
                'description': 'Carlini & Wagner attack detection',
                'accuracy': 94.3
            }
        ]
    })

if __name__ == '__main__':
    print("=" * 60)
    print("Adversarial Attack Detection System - Backend Server")
    print("=" * 60)
    print("Server starting on http://localhost:5000")
    print("API Endpoints:")
    print("  - GET  /api/health    : Health check")
    print("  - POST /api/detect    : Detect adversarial attacks")
    print("  - GET  /api/stats     : Get system statistics")
    print("  - GET  /api/methods   : Get detection methods")
    print("=" * 60)
    app.run(debug=True, host='0.0.0.0', port=5000)
