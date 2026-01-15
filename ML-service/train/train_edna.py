

# import pandas as pd
# import numpy as np
# from sklearn.ensemble import RandomForestRegressor
# from sklearn.model_selection import train_test_split
# from sklearn.metrics import mean_squared_error, r2_score
# import joblib
# import os

# # Load dataset
# df = pd.read_csv(r"C:\Users\oshan\OneDrive\Desktop\Retry\ML-service\data\edna_data.csv")
# print("Available columns:", df.columns.tolist())
# print(df.head())

# # ✅ Generate synthetic target if not already present
# if "species_richness" not in df.columns:
#     np.random.seed(42)
#     df["species_richness"] = (
#         20
#         + df["oxygen"] * 5
#         + df["phosphates"] * 10
#         + df["nitrates"] * 2
#         - (df["temperature"] - 15) * 1.5
#         + np.random.normal(0, 2, len(df))
#     ).astype(int)

# print("\nSample with generated species_richness:")
# print(df.head())

# # Features & target
# X = df[["temperature", "pH", "oxygen", "nitrates", "phosphates"]]
# y = df["species_richness"]

# # Train-test split
# X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# # Train model
# model = RandomForestRegressor(n_estimators=100, random_state=42)
# model.fit(X_train, y_train)

# # Evaluate
# y_pred = model.predict(X_test)
# print("\nMSE:", mean_squared_error(y_test, y_pred))
# print("R² Score:", r2_score(y_test, y_pred))

# # Save model inside edna_service
# MODEL_PATH = os.path.join("../edna_service", "model.pkl")
# os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
# joblib.dump(model, MODEL_PATH)
# print("✅ eDNA model trained and saved at edna_service/model.pkl")




import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import joblib
import os

# Load dataset
df = pd.read_csv(r"C:\Users\oshan\OneDrive\Desktop\Retry\ML-service\data\edna_data.csv")
print("Available columns:", df.columns.tolist())
print(df.head())

# ✅ Generate synthetic target if not already present
if "species_richness" not in df.columns:
    np.random.seed(42)
    df["species_richness"] = (
        20
        + df["oxygen"] * 5
        + df["phosphates"] * 10
        + df["nitrates"] * 2
        - (df["temperature"] - 15) * 1.5
        + np.random.normal(0, 2, len(df))
    ).astype(int)

print("\nSample with generated species_richness:")
print(df.head())

# Features & target
X = df[["temperature", "pH", "oxygen", "nitrates", "phosphates"]]
y = df["species_richness"]

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train model
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)
print("\nMSE:", mean_squared_error(y_test, y_pred))
print("R² Score:", r2_score(y_test, y_pred))

# ✅ Save model inside ML-service/edna_service/model.pkl
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # -> ML-service
MODEL_PATH = os.path.join(PROJECT_ROOT, "edna_service", "model.pkl")

os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
joblib.dump(model, MODEL_PATH)

print(f"✅ eDNA model trained and saved at: {MODEL_PATH}")
