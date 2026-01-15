# # edna_service/predict.py

# import os
# import joblib

# # Get the absolute path of ML-service (parent of this file's folder)
# BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")

# # Load model
# model = joblib.load(MODEL_PATH)

# def predict_species(input_data: dict):
#     X = [
#         [
#             input_data["temperature"],
#             input_data["pH"],
#             input_data["oxygen"],
#             input_data["nitrates"],
#             input_data["phosphates"],
#         ]
#     ]
#     prediction = model.predict(X)
#     return float(prediction[0])



# edna_service/predict.py

import os
import joblib
import pandas as pd

# ✅ Resolve model path relative to this file
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")

# Load model once at startup
if os.path.exists(MODEL_PATH):
    model = joblib.load(MODEL_PATH)
    print(f"✅ eDNA model loaded from {MODEL_PATH}")
else:
    model = None
    print(f"⚠️ Warning: eDNA model not found at {MODEL_PATH}. Please train it first.")

def predict_species(input_data: dict):
    """
    Predict species richness from environmental DNA parameters.
    input_data should be a dict with keys:
    ['temperature', 'pH', 'oxygen', 'nitrates', 'phosphates']
    """
    if model is None:
        raise FileNotFoundError("eDNA model not loaded. Please train the model first.")

    # Build DataFrame with feature names to avoid sklearn warnings
    features = pd.DataFrame([{
        "temperature": input_data["temperature"],
        "pH": input_data["pH"],
        "oxygen": input_data["oxygen"],
        "nitrates": input_data["nitrates"],
        "phosphates": input_data["phosphates"]
    }])

    prediction = model.predict(features)[0]
    return round(float(prediction), 2)
