


# # api/main.py

# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel

# from ocean_service.predict import predict_biodiversity
# from otolith_service.predict import predict_growth
# from edna_service.predict import predict_species

# app = FastAPI(
#     title="Marine AI Services",
#     description="Predict biodiversity, growth, and species richness from marine data",
#     version="1.0"
# )

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # ---------------------- Input Models ----------------------
# class OceanInput(BaseModel):
#     temperature: float
#     salinity: float
#     chlorophyll: float
#     dissolved_oxygen: float

# class OtolithInput(BaseModel):
#     age: float               # fish_age
#     otolith_length: float
#     otolith_width: float
#     otolith_weight: float
#     fish_length: float
#     fish_weight: float

# class EdnaInput(BaseModel):
#     temperature: float
#     pH: float
#     oxygen: float
#     nitrates: float
#     phosphates: float

# # ---------------------- Root ----------------------
# @app.get("/")
# def read_root():
#     return {"message": "Welcome to Marine AI Services 🚀"}

# # ---------------------- Prediction Endpoints ----------------------
# @app.post("/ocean/predict")
# def ocean_predict(data: OceanInput):
#     return {"predicted_biodiversity_index": predict_biodiversity(data.dict())}

# @app.post("/otolith/predict")
# def otolith_predict(data: OtolithInput):
#     return {"predicted_growth_index": predict_growth(data.dict())}

# @app.post("/edna/predict")
# def edna_predict(data: EdnaInput):
#     return {"predicted_species_richness": predict_species(data.dict())}


# api/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from ocean_service.predict import predict_biodiversity
from otolith_service.predict import predict_growth
from edna_service.predict import predict_species

app = FastAPI(
    title="Marine AI Services",
    description="Predict biodiversity, growth, and species richness from marine data",
    version="1.0"
)

# ---------------------- CORS ----------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change to frontend URL in production
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------- Input Models ----------------------
class OceanInput(BaseModel):
    temperature: float
    salinity: float
    chlorophyll: float
    dissolved_oxygen: float

class OtolithInput(BaseModel):
    age: float               # fish_age
    otolith_length: float
    otolith_width: float
    otolith_weight: float
    fish_length: float
    fish_weight: float

class EdnaInput(BaseModel):
    temperature: float
    pH: float
    oxygen: float
    nitrates: float
    phosphates: float

# ---------------------- Root ----------------------
@app.get("/")
def read_root():
    return {"message": "Welcome to Marine AI Services 🚀"}

# ---------------------- Prediction Endpoints ----------------------
@app.post("/ocean/predict")
def ocean_predict(data: OceanInput):
    prediction = predict_biodiversity(data.dict())
    print(f"✅ Ocean prediction: {prediction}")
    return {"prediction": prediction}

@app.post("/otolith/predict")
def otolith_predict(data: OtolithInput):
    prediction = predict_growth(data.dict())
    print(f"✅ Otolith prediction: {prediction}")
    return {"prediction": prediction}

@app.post("/edna/predict")
def edna_predict(data: EdnaInput):
    prediction = predict_species(data.dict())
    print(f"✅ eDNA prediction: {prediction}")
    return {"prediction": prediction}
