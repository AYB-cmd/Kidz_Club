from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from routes import child

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Kids Club API",
    description="API for managing children, stays, and attendance in a Kids Club",
    version="1.0.0",
)

origins = ["http://localhost:5173", "http://localhost:3000", "*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(child.router)

@app.get("/")
def root():
    return {"message": "Welcome to the Kids Club API"}
