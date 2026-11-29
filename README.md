# DevSecOps CI/CD Pipeline with Jenkins, Docker & Kubernetes

A portfolio project demonstrating an automated build, test, code-analysis, container-security and Kubernetes deployment workflow for a small Node.js HTTP service.

## Architecture

1. Developer pushes code to GitHub.
2. Jenkins checks out the repository.
3. Jenkins runs Node.js tests.
4. SonarQube performs static code analysis.
5. Docker builds a non-root application image.
6. Trivy scans the image for HIGH and CRITICAL vulnerabilities.
7. Jenkins pushes the image to Docker Hub.
8. On the `main` branch, Helm deploys the image to Kubernetes.
9. Kubernetes readiness/liveness probes monitor the app.

## Repository layout

- `app/` - Node.js app, test and Dockerfile
- `Jenkinsfile` - CI/CD pipeline
- `helm/devsecops-demo/` - Kubernetes Helm chart
- `.github/workflows/ci.yml` - basic GitHub Actions test workflow
- `sonar-project.properties` - SonarQube project settings

## Prerequisites

A Linux Jenkins agent (recommended) with:
- Git, Node.js 20+, Docker Engine
- Jenkins Pipeline, Git, Credentials Binding and SonarQube Scanner plugins
- `sonar-scanner`, Trivy, Helm and `kubectl`
- Access to a Kubernetes cluster
- Docker Hub account

Do not run Jenkins builds with an unrestricted privileged agent in production. Use a dedicated, isolated build agent and least-privilege credentials.

## Configure Jenkins

1. Create a Jenkins Pipeline job and connect this GitHub repository.
2. Configure GitHub webhook to `https://YOUR-JENKINS-URL/github-webhook/` if using the GitHub plugin.
3. Configure a SonarQube server in **Manage Jenkins → System** with name `sonarqube`.
4. Install/configure SonarQube Scanner in **Manage Jenkins → Tools** (tool name may vary by installation).
5. Add a Jenkins username/password credential with ID `dockerhub-credentials` for Docker Hub.
6. Replace `DOCKERHUB_USERNAME` in the Jenkinsfile with your Docker Hub username.
7. Configure the Jenkins agent's kubeconfig securely so `kubectl` and Helm can access the target cluster. Never commit kubeconfig files or tokens.
8. Ensure the agent has permission to run Docker and access the cluster.

## Run locally

```bash
cd app
npm test
docker build -t devsecops-demo-app:local .
docker run --rm -p 3000:3000 devsecops-demo-app:local
curl http://localhost:3000/
curl http://localhost:3000/health
```

## Deploy manually

```bash
helm upgrade --install devsecops-demo ./helm/devsecops-demo \
  --namespace devsecops --create-namespace \
  --set image.repository=YOUR_DOCKERHUB_USERNAME/devsecops-demo-app \
  --set image.tag=latest
kubectl -n devsecops get pods,svc
kubectl -n devsecops port-forward svc/devsecops-demo 8080:80
```

Then open `http://localhost:8080/health`.

## Important implementation notes

- The Jenkinsfile uses `sh`, so run it on a Linux Jenkins agent. For Windows agents, use `bat` steps or a Linux agent.
- Trivy fails the pipeline if it finds HIGH or CRITICAL vulnerabilities. A failed scan should be investigated; do not blindly suppress findings.
- The SonarQube stage requires a configured server and scanner. If you have not configured these yet, temporarily disable that stage while learning, then enable it before claiming it works.
- The deployment stage runs only for the `main` branch.
- This is a learning/portfolio baseline, not a complete production platform. Add TLS/Ingress, secret management, image signing, SBOM generation, policy enforcement and stronger integration tests as future enhancements.
- Never upload AWS keys, Docker passwords, Jenkins secrets, kubeconfig files or `.env` files to GitHub.

## Resume guidance

Only list tools and capabilities you have actually configured and tested. Add screenshots, pipeline build logs, a short architecture diagram, and exact deployment evidence to the repository README.
