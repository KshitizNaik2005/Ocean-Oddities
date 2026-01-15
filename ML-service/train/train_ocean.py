# import pandas as pd
# from sklearn.ensemble import RandomForestRegressor
# from sklearn.model_selection import train_test_split
# from sklearn.metrics import mean_squared_error, r2_score
# import joblib
# import os

# # Load dataset
# df = pd.read_csv(r"C:\Users\oshan\OneDrive\Desktop\Retry\ML-service\data\ocean_data.csv")
# print(df.head())

# # Features and target
# X = df[["temperature", "salinity", "chlorophyll", "dissolved_oxygen"]]
# y = df["biodiversity_index"]

# # Train-test split
# X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# # Train model
# model = RandomForestRegressor(n_estimators=100, random_state=42)
# model.fit(X_train, y_train)

# # Evaluate
# y_pred = model.predict(X_test)
# print("MSE:", mean_squared_error(y_test, y_pred))
# print("R² Score:", r2_score(y_test, y_pred))

# # Ensure directory exists before saving model
# MODEL_DIR = "../ocean_service"
# os.makedirs(MODEL_DIR, exist_ok=True)  # ✅ This line creates the folder if it doesn't exist

# # Save model
# MODEL_PATH = os.path.join(MODEL_DIR, "model.pkl")
# joblib.dump(model, MODEL_PATH)
# print(f"✅ Ocean model trained and saved at {MODEL_PATH}")




import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import joblib
import os

# ---------------- Load dataset ----------------
df = pd.read_csv(r"C:\Users\oshan\OneDrive\Desktop\Retry\ML-service\data\ocean_data.csv")
print("Available columns:", df.columns.tolist())
print(df.head())

# ---------------- Features & Target ----------------
X = df[["temperature", "salinity", "chlorophyll", "dissolved_oxygen"]]
y = df["biodiversity_index"]

# ---------------- Train-test split ----------------
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# ---------------- Train Model ----------------
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# ---------------- Evaluate ----------------
y_pred = model.predict(X_test)
print("\nMSE:", mean_squared_error(y_test, y_pred))
print("R² Score:", r2_score(y_test, y_pred))

# ---------------- Save Model ----------------
# Save relative to this script’s parent directory (ML-service/ocean_service/model.pkl)
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # ML-service
MODEL_DIR = os.path.join(BASE_DIR, "ocean_service")
os.makedirs(MODEL_DIR, exist_ok=True)

MODEL_PATH = os.path.join(MODEL_DIR, "model.pkl")
joblib.dump(model, MODEL_PATH)

print(f"✅ Ocean model trained and saved at: {MODEL_PATH}")
