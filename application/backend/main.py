from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware
import boto3
import uuid

app = FastAPI(
    title="AWS 3-Tier DevOps Project",
    description="Cloud-Based Task Management Application",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# AWS DynamoDB Connection
dynamodb = boto3.resource(
    "dynamodb",
    region_name="ap-south-1"
)

table = dynamodb.Table("Task")


# Task Model
class Task(BaseModel):
    title: str
    description: Optional[str] = None
    status: str = "Pending"
    priority: str = "Medium"


# Home API
@app.get("/")
def home():
    return FileResponse("frontend/index.html")

@app.get("/script.js")
def get_script():
    return FileResponse(
        "frontend/script.js",
        media_type="application/javascript"
    )

    @app.get("/style.css")
    def get_css():
        return FileResponse(
            "frontend/style.css",
            media_type="text/css"
        )

# Health Check
@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


# About API
@app.get("/about")
def about():
    return {
        "project": "Cloud Task Management Application",
        "technology": [
            "Python",
            "FastAPI",
            "AWS",
            "DynamoDB",
            "Docker",
            "Terraform"
        ]
    }


# CREATE TASK
@app.post("/tasks")
def create_task(task: Task):

    task_id = str(uuid.uuid4())

    new_task = {
        "Task_id": task_id,
        "title": task.title,
        "description": task.description,
        "status": task.status,
        "priority": task.priority
    }

    table.put_item(Item=new_task)

    return {
        "message": "Task created successfully",
        "task": new_task
    }


# GET ALL TASKS
@app.get("/tasks")
def get_tasks():

    response = table.scan()

    return {
        "total_tasks": len(response["Items"]),
        "tasks": response["Items"]
    }


# GET SINGLE TASK
@app.get("/tasks/{task_id}")
def get_task(task_id: str):

    response = table.get_item(
        Key={
            "Task_id": task_id
        }
    )

    if "Item" not in response:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    return response["Item"]


# UPDATE TASK
@app.put("/tasks/{task_id}")
def update_task(task_id: str, updated_task: Task):

    response = table.get_item(
        Key={
            "Task_id": task_id
        }
    )

    if "Item" not in response:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    updated_item = {
        "Task_id": task_id,
        "title": updated_task.title,
        "description": updated_task.description,
        "status": updated_task.status,
        "priority": updated_task.priority
    }

    table.put_item(Item=updated_item)

    return {
        "message": "Task updated successfully",
        "task": updated_item
    }


# DELETE TASK
@app.delete("/tasks/{task_id}")
def delete_task(task_id: str):

    response = table.get_item(
        Key={
            "Task_id": task_id
        }
    )

    if "Item" not in response:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    table.delete_item(
        Key={
            "Task_id": task_id
        }
    )

    return {
        "message": "Task deleted successfully"
    }
