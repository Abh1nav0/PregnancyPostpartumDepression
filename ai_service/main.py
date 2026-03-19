from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional
from sentiment_model import analyze_sentiment
from prediction_model import risk_from_inputs

app = FastAPI(title='Postpartum AI Service')

class SentimentRequest(BaseModel):
    text: str

class PredictRequest(BaseModel):
    mood_history: Optional[List[float]] = None
    journal_sentiments: Optional[List[float]] = None
    sleep_hours: Optional[float] = 7

@app.post('/sentiment')
def sentiment(req: SentimentRequest):
    result = analyze_sentiment(req.text)
    return { 'ok': True, 'result': result }

@app.post('/predict')
def predict(req: PredictRequest):
    mh = req.mood_history or []
    js = req.journal_sentiments or []
    sleep = req.sleep_hours or 7
    r = risk_from_inputs(mh, js, sleep)
    return { 'ok': True, 'prediction': r }

@app.get('/')
def root():
    return { 'ok': True, 'service': 'ai_service' }
