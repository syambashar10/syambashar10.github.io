import json
from pathlib import Path
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from train import predict
app=FastAPI(title='Handover Risk Intelligence')
model=json.loads((Path(__file__).parent/'model.json').read_text())
class Request(BaseModel):
    features:list[float]
@app.get('/health')
def health(): return {'status':'ok','model':'logistic','data':'synthetic'}
@app.post('/predict')
def score(request:Request):
    try: return predict(model,request.features)
    except ValueError as e: raise HTTPException(422,str(e)) from e
