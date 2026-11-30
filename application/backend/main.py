from fastapi import FastAPI

app = FastAPI(
    title="AWS 3-Tier DevOps Project",
    description="Cloud-Based Task Management Application",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "AWS 3-Tier DevOps Project",
        "status": "Application Running Successfully"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.get("/about")
def about():
    return {
        "project": "Cloud Task Management Application",
        "technology": [
            "Python",
            "FastAPI",
            "AWS",
            "Docker",
            "Terraform"
        ]
    }