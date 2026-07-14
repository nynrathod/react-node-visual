from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.pipelines import router as pipelines_router

app = FastAPI(title="VectorShift Pipeline API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(pipelines_router)


@app.get("/")
def root():
    return {"ping": "pong"}
