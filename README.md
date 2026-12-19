<img width="1896" height="875" alt="Capture" src="https://github.com/user-attachments/assets/edebf873-695b-4d7d-8410-977bccdcaf79" />
# DevOps Control Center

A DevOps portfolio project demonstrating automated testing, Docker containerization, CI/CD pipelines, and GitHub Pages deployment.

## Live Dashboard

[View DevOps Control Center](https://akhilapm55.github.io/github-actions-docker-cicd/)

## Project Overview

DevOps Control Center is a Python Flask application with a dashboard for displaying application information, system metrics, and CI/CD workflow activity.

The project uses GitHub Actions to automate testing, Docker image building, and publishing to Docker Hub.

A separate static dashboard is hosted using GitHub Pages and retrieves real workflow information through the GitHub REST API.

## Architecture

Developer → GitHub → GitHub Actions → Automated Tests → Docker Build → Docker Hub

GitHub Repository → GitHub Pages → Dashboard

## Technologies Used

- Python
- Flask
- Pytest
- Docker
- GitHub Actions
- Docker Hub
- HTML
- CSS
- JavaScript
- Chart.js
- GitHub REST API

## CI/CD Pipeline

The GitHub Actions workflow performs the following steps:

1. Checks out the source code.
2. Sets up Python.
3. Installs project dependencies.
4. Runs automated tests using Pytest.
5. Builds a Docker image.
6. Pushes the image to Docker Hub.

The Docker build and push job runs only after the test job succeeds.

## GitHub Pages Deployment

A separate GitHub Actions workflow deploys the static dashboard.

- Triggered by changes to the `docs/` directory.
- Packages static HTML, CSS, and JavaScript files.
- Deploys the dashboard to GitHub Pages.

## Docker Image

Docker Hub:

[akhilapm55/devops-control-center](https://hub.docker.com/r/akhilapm55/devops-control-center)

Available tag:

- `latest`

## Running Locally

Clone the repository:

```bash
git clone https://github.com/akhilapm55/github-actions-docker-cicd.git
cd github-actions-docker-cicd
