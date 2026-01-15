

# # ocean_service/predict.py

# import os
# import joblib
# import numpy as np

# # ✅ Always resolve model path relative to this file
# BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")

# # Load model once at startup
# if os.path.exists(MODEL_PATH):
#     model = joblib.load(MODEL_PATH)
#     print(f"✅ Ocean model loaded from {MODEL_PATH}")
# else:
#     model = None
#     print(f"⚠️ Warning: Ocean model not found at {MODEL_PATH}. Please train it first.")

# def predict_biodiversity(input_data: dict):
#     """
#     Predict biodiversity index from ocean parameters.
#     input_data should be a dict with keys: 
#     ['temperature', 'salinity', 'chlorophyll', 'dissolved_oxygen']
#     """
#     if model is None:
#         raise FileNotFoundError("Ocean model not loaded. Please train the model first.")

#     features = np.array([
#         input_data["temperature"],
#         input_data["salinity"],
#         input_data["chlorophyll"],
#         input_data["dissolved_oxygen"]
#     ]).reshape(1, -1)

#     prediction = model.predict(features)[0]
#     return round(float(prediction), 2)



# ocean_service/predict.py

import os
import joblib
import pandas as pd

# ✅ Always resolve model path relative to this file
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")

# Load model once at startup
if os.path.exists(MODEL_PATH):
    model = joblib.load(MODEL_PATH)
    print(f"✅ Ocean model loaded from {MODEL_PATH}")
else:
    model = None
    print(f"⚠️ Warning: Ocean model not found at {MODEL_PATH}. Please train it first.")

def predict_biodiversity(input_data: dict):
    """
    Predict biodiversity index from ocean parameters.
    input_data should be a dict with keys: 
    ['temperature', 'salinity', 'chlorophyll', 'dissolved_oxygen']
    """
    if model is None:
        raise FileNotFoundError("Ocean model not loaded. Please train the model first.")

    # Build DataFrame with feature names to avoid warnings
    features = pd.DataFrame([{
        "temperature": input_data["temperature"],
        "salinity": input_data["salinity"],
        "chlorophyll": input_data["chlorophyll"],
        "dissolved_oxygen": input_data["dissolved_oxygen"]
    }])

    prediction = model.predict(features)[0]
    return round(float(prediction), 2)
