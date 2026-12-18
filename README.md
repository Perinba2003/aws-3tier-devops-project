# AWS 3-Tier DevOps Project

## Project Overview

This project demonstrates an AWS-based web application deployment using DevOps practices, cloud infrastructure, containerization, and CI/CD automation.

The application is developed using FastAPI and uses Amazon DynamoDB as its database.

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

## Deployment Workflow

1. Developer pushes code to GitHub.
2. GitHub Actions triggers the CI/CD pipeline.
3. Docker image is built.
4. Image is pushed to GHCR.
5. Application is deployed on AWS EC2.
6. ALB distributes incoming HTTP traffic to the application.

## Infrastructure Management

Terraform is used to manage and configure AWS infrastructure.

## Author

V Perinbaraj B.Sc. Computer Science Graduate
