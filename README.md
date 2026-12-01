# End-to-End DevSecOps CI Pipeline Using GitHub Actions

An automated DevSecOps CI pipeline for a Node.js REST API that integrates automated testing, code quality analysis, dependency security scanning, container vulnerability scanning, Docker image publishing, and Slack notifications.

## Project Overview

This project demonstrates how DevSecOps practices can be integrated into a Continuous Integration (CI) pipeline using GitHub Actions.

Whenever code is pushed to the `main` branch or a pull request is created, the pipeline automatically installs dependencies, runs tests, performs security checks, builds a Docker image, and scans the image for vulnerabilities.

For successful pushes to `main`, the verified Docker image is published to Docker Hub and a Slack notification is sent.

## Architecture

```text
          Developer
              |
              v
         GitHub Push
              |
              v
       GitHub Actions CI
              |
              v
      Install Dependencies
              |
              v
       Automated Testing
              |
              v
        npm Audit Scan
              |
              v
     SonarQube Cloud Analysis
       (Separate Workflow)
              |
              v
       Snyk Security Scan
       (Separate Workflow)
              |
              v
        Docker Image Build
              |
              v
        Trivy Image Scan
              |
              v
       Docker Hub Publishing
              |
              v
       Slack Notification
```

## Technology Stack

| Category | Tools |
|---|---|
| Application | Node.js, Express.js |
| Programming Language | JavaScript |
| Version Control | Git, GitHub |
| CI/CD Automation | GitHub Actions |
| Automated Testing | Node.js Test Runner, Supertest |
| Code Quality Analysis | SonarQube Cloud |
| Dependency Security | npm Audit, Snyk |
| Containerization | Docker |
| Container Security | Trivy |
| Image Registry | Docker Hub |
| Notifications | Slack Incoming Webhooks |

## Project Structure

```text
DevSecOps-CI-Pipeline/
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── snyk.yml
│
├── src/
│   ├── app.js
│   └── server.js
│
├── test/
│   └── app.test.js
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

## Application Features

The project contains a Node.js and Express REST API with three endpoints:

| Endpoint | Description |
|---|---|
| `GET /` | Returns the API welcome message |
| `GET /health` | Checks API health status |
| `GET /api/tasks` | Returns a list of sample tasks |

Four automated tests verify the API responses and ensure that the Express `X-Powered-By` header is disabled.

## DevSecOps Pipeline Stages

### 1. Source Code Management
Git and GitHub are used to manage source code and track changes.

### 2. Automated CI Pipeline
GitHub Actions automatically triggers the CI workflow on pushes and pull requests targeting `main`.

### 3. Automated Testing
Node.js built-in test runner and Supertest execute API tests to validate application functionality.

### 4. Dependency Security Scanning
- **npm Audit:** Checks project dependencies for known vulnerabilities.
- **Snyk:** Performs automated dependency vulnerability scanning.

### 5. Code Quality and Security Analysis
SonarQube Cloud analyzes the source code for code quality and security issues.

### 6. Docker Image Build
A multi-stage Dockerfile creates a minimal production image. The runtime uses a non-root user and excludes unnecessary development tooling.

### 7. Container Vulnerability Scanning
Trivy scans the Docker image for known vulnerabilities. The CI workflow is configured to fail on detected High and Critical vulnerabilities.

### 8. Docker Hub Publishing
After the configured tests and security checks pass, GitHub Actions authenticates with Docker Hub and publishes two image tags:

- `latest`
- Git commit SHA

Docker Hub Repository: [moresoham/devsecops-api](https://hub.docker.com/r/moresoham/devsecops-api)

### 9. Slack Notifications
Slack Incoming Webhooks send automated notifications for successful and failed CI runs on pushes to `main`.

Notifications include repository, branch, commit SHA, and GitHub Actions run link.

## Run the Application Locally

### Prerequisites

- Node.js
- npm
- Git
- Docker Desktop

### Clone the Repository

```bash
git clone https://github.com/sohamdi2301-37/End-to-End-DevSecOps-CI-Pipeline-using-Github-Actions.git
```

```bash
cd End-to-End-DevSecOps-CI-Pipeline-using-Github-Actions
```

### Install Dependencies

```bash
npm ci
```

### Run Automated Tests

```bash
npm test
```

### Run Dependency Audit

```bash
npm audit --audit-level=high
```

### Start the Application

```bash
node src/server.js
```

The application runs at:

`http://localhost:3000`

### Build the Docker Image

```bash
docker build -t devsecops-api:local .
```

### Run the Docker Container

```bash
docker run -d --name devsecops-api -p 3000:3000 devsecops-api:local
```

### Stop and Remove the Container

```bash
docker stop devsecops-api
docker rm devsecops-api
```

## GitHub Repository Secrets

The following repository secrets are required for the relevant integrations:

| Secret | Purpose |
|---|---|
| `SNYK_TOKEN` | Snyk authentication |
| `DOCKERHUB_USERNAME` | Docker Hub username |
| `DOCKERHUB_TOKEN` | Docker Hub access token |
| `SLACK_WEBHOOK_URL` | Slack Incoming Webhook |

SonarQube Cloud integration is configured separately.

**Security:** Never store access tokens, passwords, or webhook URLs directly in source code or commit them to GitHub. Use GitHub Actions secrets.

## Key DevSecOps Practices

- Automated CI using GitHub Actions.
- Automated application testing.
- Dependency vulnerability scanning.
- Static code quality and security analysis.
- Multi-stage Docker builds.
- Minimal production container image.
- Non-root container execution.
- Container vulnerability scanning.
- Secure credential management using GitHub Secrets.
- Automated Docker image publishing.
- Slack-based pipeline notifications.

## Project Outcome

Successfully implemented an end-to-end DevSecOps CI pipeline that integrates application testing, code quality analysis, dependency security scanning, Docker image creation, container vulnerability scanning, automated image publishing, and Slack notifications.

The project demonstrates practical experience with CI automation, container security, vulnerability management, and DevSecOps practices.

## Author

**Soham**

GitHub: [sohamdi2301-37](https://github.com/sohamdi2301-37)
