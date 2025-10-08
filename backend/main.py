from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import json
import os
from dotenv import load_dotenv
import httpx

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

with open('data.json', 'r') as f:
    experts_data = json.load(f)

class Expert(BaseModel):
    id: int
    name: str
    category: str
    bio: str
    rating: float
    location: str
    insight: Optional[str] = None

class ExpertResponse(BaseModel):
    experts: List[Expert]

class TopicQuery(BaseModel):
    topic: str

async def generate_insight(expert: dict, topic: str) -> str:
    groq_api_key = os.getenv("GROQ_API_KEY")
    
    if not groq_api_key:
        return f"Expert in {expert['category']} relevant to {topic}."
    
    prompt = f"""Why would {expert['name']}, who specializes in {expert['category']}, be helpful for {topic}? 
    
    Bio: {expert['bio']}
    
    Keep it under 15 words."""
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                "https://api.groq.com/openai/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {groq_api_key}",
                    "Content-Type": "application/json"
                },
                json={
                    "model": "llama-3.3-70b-versatile",
                    "messages": [
                        {"role": "system", "content": "You generate brief, helpful insights."},
                        {"role": "user", "content": prompt}
                    ],
                    "temperature": 0.7,
                    "max_tokens": 50
                },
                timeout=15.0
            )
            
            if response.status_code == 200:
                result = response.json()
                insight = result['choices'][0]['message']['content'].strip().strip('"\'')
                return insight if insight else f"Expert in {expert['category']}."
            
            return f"Expert in {expert['category']}."
                
    except Exception:
        return f"Expert in {expert['category']}."

@app.get("/")
async def root():
    return {"message": "Sujeet Kumar:Expert Discovery API"}

@app.post("/experts", response_model=ExpertResponse)
async def get_experts(query: TopicQuery):
    if not query.topic or len(query.topic.strip()) < 2:
        raise HTTPException(status_code=400, detail="Topic must be at least 2 characters")
    
    topic = query.topic.lower()
    
    
    matched = [
        expert for expert in experts_data 
        if topic in expert['category'].lower() or 
           topic in expert['bio'].lower() or
           topic in expert['name'].lower()
    ]
    
    # if didn't match then return top3 experts from json file
    if not matched:
        matched = experts_data[:3]
    
    matched = matched[:5]
    
    # Add insights
    results = []
    for expert in matched:
        insight = await generate_insight(expert, query.topic)
        expert_data = expert.copy()
        expert_data['insight'] = insight
        results.append(expert_data)
    
    return {"experts": results}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)