from flask import Flask, request, jsonify
import joblib
import pandas as pd

app = Flask(__name__)

model = joblib.load("phishing_model.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    features = data.get("features")
    
    df = pd.DataFrame([features])
    prediction = model.predict(df)[0]
    result = "Phishing" if prediction == 1 else "Legitimate"
    
    confidence = None
    if hasattr(model, "predict_proba"):
        try:
            proba = model.predict_proba(df)[0]
            confidence = float(max(proba) * 100)
        except Exception:
            confidence = None
    
    return jsonify({"prediction": result, "confidence": confidence})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
