from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import yfinance as yf
import pandas as pd
import numpy as np
from datetime import datetime, timedelta

app = FastAPI(title="TradeAI Prediction Microservice")

# Allow CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to localhost:3000
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "AI Microservice is running"}

@app.get("/predict/{symbol}")
def predict_stock(symbol: str, days_ahead: int = 7):
    """
    Returns a simple moving-average/momentum based prediction.
    MVP stand-in for complex LSTM models.
    """
    try:
        stock = yf.Ticker(symbol)
        hist = stock.history(period="1mo")
        
        if hist.empty:
            raise HTTPException(status_code=404, detail="No data found for symbol")
            
        prices = hist['Close'].values
        current_price = prices[-1]
        
        # Calculate brief momentum based on last 7 days vs previous 7 days
        if len(prices) >= 14:
            recent_avg = np.mean(prices[-7:])
            prev_avg = np.mean(prices[-14:-7])
            momentum = (recent_avg - prev_avg) / prev_avg
        else:
            momentum = 0.01 # default slight uptrend
            
        # Extrapolate
        daily_change = momentum / 7.0
        
        last_date = hist.index[-1]
        results = []
        simulated_price = current_price
        
        for i in range(days_ahead):
            # Add some random noise to the momentum 
            noise = np.random.normal(0, current_price * 0.005) 
            simulated_price = simulated_price * (1 + daily_change) + noise
            
            target_date = last_date + timedelta(days=i+1)
            results.append({
                "date": target_date.strftime("%Y-%m-%d"),
                "predicted_price": round(float(simulated_price), 2)
            })
            
        return {
            "symbol": symbol,
            "current_price": round(float(current_price), 2),
            "predictions": results,
            "trend": "up" if results[-1]["predicted_price"] > current_price else "down"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
