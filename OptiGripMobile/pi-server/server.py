from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
import os

app = FastAPI(title="OptiGrip Raspberry Pi Service")

class Settings(BaseModel):
    hapticIntensity: int = 55
    rgbwBrightness: int = 70
    apiBaseUrl: str = ""

@app.get("/api/status")
def status():
    return {"battery": 78, "hubCamera": "ready", "penCamera": "ready", "imu": "calibrated", "servo": "ready", "audio": "ready"}

@app.post("/api/settings")
def settings(payload: Settings):
    # Replace with GPIO/I2C/BLE device writes on the Pi.
    return {"ok": True, "settings": payload.model_dump()}

@app.post("/api/writing/strokes")
def writing(payload: dict):
    # Connect this endpoint to the pen-camera/IMU handwriting pipeline.
    return {"ok": True}

@app.post("/api/reading/ocr")
async def ocr(image: UploadFile = File(...)):
    data = await image.read()
    os.makedirs("captures", exist_ok=True)
    path = os.path.join("captures", image.filename or "document.jpg")
    open(path,"wb").write(data)
    # Connect your selected local OCR model here; do not claim OCR until installed.
    return {"ok": True, "text": "", "capture": path}
