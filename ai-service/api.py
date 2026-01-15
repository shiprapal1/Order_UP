from fastapi import FastAPI
from model import predict_eta

app = FastAPI()

@app.post("/predict-eta")
def predict(data: dict):
    items_count = len(data["items"])
    eta = predict_eta(items_count)
    return {"eta": eta}
