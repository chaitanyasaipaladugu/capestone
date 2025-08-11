import requests
import json

# Test the ML service directly
def test_ml_service():
    url = "http://localhost:5000/predict"
    
    # Test phishing URL features
    phishing_features = {
        "features": {
            "has_ip": 1,
            "has_at_symbol": 0,
            "url_length": 120
        }
    }
    
    # Test safe URL features  
    safe_features = {
        "features": {
            "has_ip": 0,
            "has_at_symbol": 0,
            "url_length": 20
        }
    }
    
    try:
        print("Testing ML Service...")
        
        # Test phishing case
        response = requests.post(url, json=phishing_features)
        print(f"Phishing test: {response.json()}")
        
        # Test safe case
        response = requests.post(url, json=safe_features)
        print(f"Safe test: {response.json()}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_ml_service()