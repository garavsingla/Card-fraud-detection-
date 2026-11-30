from pathlib import Path
import joblib
import pandas as pd
from flask import Flask, jsonify, request, send_from_directory

ROOT = Path(__file__).resolve().parent.parent
MODEL_PATH = Path(__file__).resolve().parent / "fraud_model.pkl"
FEATURES = ["Time"] + [f"V{i}" for i in range(1, 29)] + ["Amount"]

app = Flask(__name__, static_folder=str(ROOT / "frontend"), static_url_path="/static")
model = joblib.load(MODEL_PATH) if MODEL_PATH.exists() else None

@app.get("/")
def home():
    return send_from_directory(ROOT / "frontend", "index.html")

@app.get("/health")
def health():
    return jsonify({"status": "ok", "model_loaded": model is not None, "feature_count": len(FEATURES)})

@app.post("/predict")
def predict():
    if model is None:
        return jsonify({"error": "Model file not found. Place fraud_model.pkl in the backend folder; see README.md."}), 503
    payload = request.get_json(silent=True) or {}
    values = payload.get("features")
    if not isinstance(values, dict):
        return jsonify({"error": "Send JSON with a 'features' object containing Time, V1-V28, and Amount."}), 400
    try:
        row = {name: float(values[name]) for name in FEATURES}
    except (KeyError, TypeError, ValueError):
        return jsonify({"error": "All 30 features must be supplied as numeric values."}), 400
    frame = pd.DataFrame([row], columns=FEATURES)
    prediction = int(model.predict(frame)[0])
    probability = float(model.predict_proba(frame)[0][1]) if hasattr(model, "predict_proba") else None
    return jsonify({
        "prediction": prediction,
        "result": "Fraudulent transaction" if prediction == 1 else "Legitimate transaction",
        "fraud_probability": probability
    })

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
