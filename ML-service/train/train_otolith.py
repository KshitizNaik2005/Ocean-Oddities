# import pandas as pd
# from sklearn.ensemble import RandomForestRegressor
# from sklearn.model_selection import train_test_split
# from sklearn.metrics import mean_squared_error, r2_score
# import joblib
# import os

# # Load dataset
# df = pd.read_csv(r"C:\Users\oshan\OneDrive\Desktop\Retry\ML-service\data\otolith_data.csv")
# print(df.head())

# # Features and target
# X = df[["age", "length", "width", "weight"]]
# y = df["growth_index"]

# # Train-test split
# X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# # Train model
# model = RandomForestRegressor(n_estimators=100, random_state=42)
# model.fit(X_train, y_train)

# # Evaluate
# y_pred = model.predict(X_test)
# print("MSE:", mean_squared_error(y_test, y_pred))
# print("R² Score:", r2_score(y_test, y_pred))

# # Ensure folder exists
# os.makedirs(r"C:\Users\oshan\OneDrive\Desktop\Retry\ML-service\otolith_service", exist_ok=True)

# # Save model
# MODEL_PATH = os.path.join(r"C:\Users\oshan\OneDrive\Desktop\Retry\ML-service\otolith_service", "model.pkl")
# joblib.dump(model, MODEL_PATH)
# print("✅ Otolith model trained and saved at otolith_service/model.pkl")


import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import joblib
import os

# Load dataset
df = pd.read_csv(r"C:\Users\oshan\OneDrive\Desktop\Retry\ML-service\data\otolith_data.csv")
print(df.head())

# Features (based on your dataset)
X = df[["fish_age", "otolith_length", "otolith_width", "otolith_weight", "fish_length", "fish_weight"]]

# Target: if your dataset already has growth_index, use it.
# Otherwise, let's create one (example: fish_weight / fish_age as proxy)
if "growth_index" in df.columns:
    y = df["growth_index"]
else:
    y = df["fish_weight"] / df["fish_age"]  # simple derived growth index

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train model
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)
print("MSE:", mean_squared_error(y_test, y_pred))
print("R² Score:", r2_score(y_test, y_pred))

# Ensure folder exists
os.makedirs(r"C:\Users\oshan\OneDrive\Desktop\Retry\ML-service\otolith_service", exist_ok=True)

# Save model
MODEL_PATH = os.path.join(r"C:\Users\oshan\OneDrive\Desktop\Retry\ML-service\otolith_service", "model.pkl")
joblib.dump(model, MODEL_PATH)
print("✅ Otolith model trained and saved at otolith_service/model.pkl")
