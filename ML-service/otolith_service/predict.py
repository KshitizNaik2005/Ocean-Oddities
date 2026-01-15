

# # otolith_service/predict.py

# import joblib
# import os

# MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")
# model = joblib.load(MODEL_PATH)
# def predict_growth(data):
#     X = [[
#         data["age"],
#         data["otolith_length"],
#         data["otolith_width"],
#         data["otolith_weight"],
#         data["fish_length"],
#         data["fish_weight"]
#     ]]
#     return model.predict(X)[0]




# otolith_service/predict.py
import joblib
import os
import pandas as pd   # <-- add this

MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")
model = joblib.load(MODEL_PATH)

def predict_growth(data):
    # Build DataFrame with proper feature names
    X = pd.DataFrame([{
        "fish_age": data["age"],
        "otolith_length": data["otolith_length"],
        "otolith_width": data["otolith_width"],
        "otolith_weight": data["otolith_weight"],
        "fish_length": data["fish_length"],
        "fish_weight": data["fish_weight"]
    }])
    return model.predict(X)[0]
