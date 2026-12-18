# AWS 3-Tier DevOps Project

## Project Overview

This project demonstrates an AWS-based web application deployment using DevOps practices, cloud infrastructure, containerization, and CI/CD automation.

The application is developed using FastAPI and uses Amazon DynamoDB as its database. Docker is used to containerize the application, while GitHub Actions automates the build and deployment process.

## Architecture Diagram

```mermaid
flowchart TD
    A[User / Browser] --> B[Application Load Balancer]
    B --> C[EC2 Instance]
    C --> D[Docker Container]
    D --> E[FastAPI Backend]
    E --> F[Amazon DynamoDB]

    G[Developer] --> H[GitHub Repository]
    H --> I[GitHub Actions]
    I --> J[Build Docker Image]
    J --> K[GitHub Container Registry]
    K --> C

    C --> L[Amazon CloudWatch]
```

## Architecture

- AWS EC2
- Application Load Balancer (ALB)
- Amazon DynamoDB
- Docker
- GitHub Actions
- GitHub Container Registry (GHCR)
- Terraform
- Amazon CloudWatch

## Technologies Used

| Category | Technologies |
|---|---|
| Cloud | AWS |
| Backend | Python, FastAPI |
| Database | Amazon DynamoDB |
| Containerization | Docker |
| CI/CD | GitHub Actions |
| Container Registry | GHCR |
| Infrastructure as Code | Terraform |
| Monitoring | Amazon CloudWatch |
| Version Control | Git, GitHub |

## AWS Services

- EC2
- IAM
- VPC
- Subnets
- Security Groups
- Application Load Balancer
- Target Groups
- DynamoDB
- CloudWatch

## Application Features

- Create tasks
- View tasks
- Update tasks
- Delete tasks
- REST API integration
- Load balancing through ALB

## Project Screenshots

### 1. EC2 Instance
![EC2 Instance](ec2-instance.png)

### 2. Application Load Balancer
![Application Load Balancer](application-load-balancer.png)

### 3. CloudWatch Dashboard
![CloudWatch Dashboard](cloudwatch-dashboard.png)

### 4. GitHub Actions CI/CD Pipeline
![GitHub Actions](github-actions.png)

### 5. Web Application
![Web Application](application-website.png)

### 6. DynamoDB Table
![DynamoDB Table](dynamodb-table.png)

## Deployment Workflow

1. Developer pushes code to GitHub.
2. GitHub Actions triggers the CI/CD pipeline.
3. Docker image is built.
4. Image is pushed to GHCR.
5. Application is deployed on AWS EC2.
6. ALB distributes incoming HTTP traffic to the application.

## Infrastructure Management

Terraform is used to manage and configure AWS infrastructure.

The project uses Terraform to configure:

- Application Load Balancer
- Target Group
- ALB Listener
- Security Groups
- Existing AWS infrastructure references

## Monitoring

Amazon CloudWatch is used to monitor EC2 instance performance.

Monitoring includes:

- CPU Utilization
- CloudWatch Dashboard
- CPU Utilization Alarm
- SNS Email Notifications

## Project Repository

GitHub Repository:

https://github.com/Perinba2003/aws-3tier-devops-project

## Author

V Perinbaraj  
B.Sc. Computer Science Graduate
