pipeline {
  agent any
  options { timestamps(); disableConcurrentBuilds() }
  environment {
    APP_NAME = 'devsecops-demo-app'
    IMAGE_NAME = 'DOCKERHUB_USERNAME/devsecops-demo-app'
    IMAGE_TAG = "${BUILD_NUMBER}"
    DOCKER_CREDENTIALS = 'dockerhub-credentials'
    SONARQUBE_SERVER = 'sonarqube'
  }
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Install & Test') {
      steps {
        dir('app') {
          sh 'node --version'
          sh 'npm install --package-lock-only --ignore-scripts'
          sh 'npm test'
        }
      }
    }
    stage('Static Analysis') {
      steps {
        withSonarQubeEnv("${SONARQUBE_SERVER}") {
          sh 'sonar-scanner -Dsonar.projectKey=devsecops-demo-app -Dsonar.sources=app/src -Dsonar.tests=app/test -Dsonar.test.inclusions=app/test/**/*.test.js'
        }
      }
    }
    stage('Build Image') {
      steps { sh 'docker build -t $IMAGE_NAME:$IMAGE_TAG ./app' }
    }
    stage('Container Security Scan') {
      steps { sh 'trivy image --exit-code 1 --severity CRITICAL,HIGH $IMAGE_NAME:$IMAGE_TAG' }
    }
    stage('Push Image') {
      steps {
        withCredentials([usernamePassword(credentialsId: "${DOCKER_CREDENTIALS}", usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh 'echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin'
          sh 'docker push $IMAGE_NAME:$IMAGE_TAG'
          sh 'docker logout'
        }
      }
    }
    stage('Deploy to Kubernetes') {
      when { branch 'main' }
      steps {
        sh 'helm upgrade --install devsecops-demo ./helm/devsecops-demo --namespace devsecops --create-namespace --set image.repository=$IMAGE_NAME --set image.tag=$IMAGE_TAG --wait --timeout 180s'
      }
    }
  }
  post {
    always { sh 'docker image prune -f || true' }
    success { echo 'Pipeline completed successfully.' }
    failure { echo 'Pipeline failed. Review the stage logs before retrying.' }
  }
}