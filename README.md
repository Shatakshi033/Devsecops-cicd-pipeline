# 🚀 DevSecOps CI/CD Pipeline

### Automated CI/CD Pipeline using Jenkins, Docker, SonarQube, Trivy & Kubernetes

A hands-on DevSecOps portfolio project demonstrating an automated CI/CD pipeline for a Node.js application, including code testing, quality analysis, container security scanning, Docker image publishing, and Kubernetes deployment.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| 💻 Programming | Node.js, JavaScript |
| 📂 Version Control | Git, GitHub |
| ⚙️ CI/CD Automation | Jenkins, GitHub Actions |
| 🧪 Testing | Node.js Unit Testing |
| 🔍 Code Quality | SonarQube |
| 🐳 Containerization | Docker |
| 🛡️ Security Scanning | Trivy |
| 📦 Container Registry | Docker Hub |
| ☸️ Container Orchestration | Kubernetes, Minikube |
| 🚀 Deployment | Helm |
| 🖥️ Operating System | Windows |

### 🏷️ Technology Badges

![Jenkins](https://img.shields.io/badge/Jenkins-CI%2FCD-red?logo=jenkins)
![Docker](https://img.shields.io/badge/Docker-Containerization-blue?logo=docker)
![SonarQube](https://img.shields.io/badge/SonarQube-Code%20Quality-orange?logo=sonarqube)
![Trivy](https://img.shields.io/badge/Trivy-Security-blueviolet)
![Kubernetes](https://img.shields.io/badge/Kubernetes-Orchestration-blue?logo=kubernetes)
![Helm](https://img.shields.io/badge/Helm-Deployment-0F1689?logo=helm)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-green?logo=node.js)
![GitHub](https://img.shields.io/badge/GitHub-Source%20Control-black?logo=github)

---

## 📌 Project Overview

This project automates the software delivery lifecycle through Jenkins and integrates DevSecOps practices into the CI/CD pipeline.

### ✨ Key Features

- 📥 Automated source code checkout from GitHub.
- ⚙️ Dependency installation and tool verification.
- 🧪 Automated Node.js unit testing.
- 🔍 Static code analysis using SonarQube.
- ✅ Quality Gate validation.
- 🐳 Docker image creation.
- 🛡️ Container vulnerability scanning using Trivy.
- 📦 Docker image publishing to Docker Hub.
- ☸️ Kubernetes deployment using Helm.
- 🔄 Kubernetes rollout verification.

---

## 🏗️ Project Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B --> C[Jenkins Pipeline]
    C --> D[Install Dependencies]
    D --> E[Unit Testing]
    E --> F[SonarQube Analysis]
    F --> G[Quality Gate]
    G --> H[Docker Build]
    H --> I[Trivy Security Scan]
    I --> J[Docker Hub Push]
    J --> K[Helm Deployment]
    K --> L[Kubernetes Cluster]
    L --> M[Application Running]
```

---

## 📂 Repository Structure

```text
devsecops-cicd-pipeline/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── app/
│   ├── src/
│   │   └── server.js
│   ├── test/
│   │   └── health.test.js
│   ├── Dockerfile
│   ├── package.json
│   └── .dockerignore
│
├── helm/
│   └── devsecops-demo/
│       ├── templates/
│       │   ├── deployment.yaml
│       │   └── service.yaml
│       ├── Chart.yaml
│       └── values.yaml
│
├── Jenkinsfile
├── sonar-project.properties
├── .gitignore
└── README.md
```

---

## 🔄 CI/CD Pipeline Workflow

| Stage | Description |
|---|---|
| 1️⃣ Checkout | Fetch source code from GitHub |
| 2️⃣ Tool Verification | Verify required tools |
| 3️⃣ Dependencies | Install Node.js dependencies |
| 4️⃣ Unit Testing | Execute application tests |
| 5️⃣ SonarQube | Perform static code analysis |
| 6️⃣ Quality Gate | Validate code quality conditions |
| 7️⃣ Docker Build | Build application image |
| 8️⃣ Trivy Scan | Scan image for HIGH and CRITICAL vulnerabilities |
| 9️⃣ Docker Push | Publish image to Docker Hub |
| 🔟 Kubernetes Deploy | Deploy using Helm on the main branch |
| 1️⃣1️⃣ Rollout Check | Verify successful Kubernetes deployment |

---

## 📊 Jenkins Pipeline Execution Results

Both failure and success scenarios were tested.

### ❌ Build #13 — Quality Gate Failure

- SonarQube Quality Gate failed.
- Actual code coverage was 0%, below the configured 100% threshold.
- Subsequent delivery stages were skipped.
- Jenkins marked the build as **FAILURE**.

**Result:** Verified that the Quality Gate blocks further pipeline execution when configured quality conditions are not met.

### ✅ Build #14 — Successful Pipeline

- SonarQube Quality Gate passed.
- Docker image was built successfully.
- Trivy security scan completed.
- Docker image was pushed to Docker Hub.
- Helm deployment completed successfully.
- Kubernetes rollout completed successfully.
- Two application pods were observed in Running state.

**🎉 Final Jenkins Build Status: SUCCESS**

---

## 🐳 Docker Hub Image

**Image Repository:**

`shatakshixcloud/devsecops-demo-app`

**Published Image:**

`shatakshixcloud/devsecops-demo-app:14`

---

## ☸️ Kubernetes Deployment Verification

Commands used to verify the deployment:

```bash
kubectl get pods -n devsecops
kubectl get services -n devsecops
kubectl rollout status deployment/devsecops-demo -n devsecops
```

The application was deployed using Helm and successfully rolled out on the Kubernetes cluster.

---

## 💻 Local Environment

| Component | Configuration |
|---|---|
| Operating System | Windows |
| CI/CD Server | Jenkins |
| Code Quality Server | SonarQube |
| Container Runtime | Docker |
| Kubernetes Cluster | Minikube |
| Deployment Tool | Helm |
| Container Registry | Docker Hub |

---

## 🔐 Security Practices

- 🛡️ Trivy vulnerability scanning for Docker images.
- 🔑 Jenkins-managed credentials for Docker Hub authentication.
- ✅ SonarQube Quality Gate validation.
- 🚫 Avoid committing passwords, API keys, `.env` files, or kubeconfig files to GitHub.
- 🔒 Use least-privilege access and isolated build agents in production.

---

## 🎯 Key Learning Outcomes

Through this project, I gained hands-on experience with:

- Jenkins CI/CD pipeline automation.
- SonarQube integration and Quality Gates.
- Docker image building and publishing.
- Container vulnerability scanning using Trivy.
- Kubernetes deployment using Helm.
- Kubernetes rollout verification.
- Pipeline failure handling and troubleshooting.

---

## 🚀 Future Enhancements

- Kubernetes Ingress and TLS.
- Centralized secrets management.
- Docker image signing.
- SBOM generation.
- Policy enforcement.
- Stronger integration and end-to-end testing.
- Prometheus and Grafana monitoring.

---

## 👩‍💻 Project Information

**Project Name:** DevSecOps CI/CD Pipeline

**Project Category:** DevOps / DevSecOps

**GitHub Repository:** [View Project on GitHub](https://github.com/Shatakshi033/Devsecops-cicd-pipeline)

⭐ If you find this project useful, consider giving the repository a star!
