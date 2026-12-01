
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    environment {
        APP_NAME = 'devsecops-demo-app'
        IMAGE_NAME = 'shatakshixcloud/devsecops-demo-app'
        IMAGE_TAG = "${BUILD_NUMBER}"
        DOCKER_CREDENTIALS = 'dockerhub-creds'
        SONARQUBE_SERVER = 'sonarqube'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Check Tools') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'docker --version'
                bat 'trivy --version'
                bat 'helm version'
                bat 'kubectl version --client'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('app') {
                    bat 'npm install --ignore-scripts'
                }
            }
        }

        stage('Unit Testing') {
            steps {
                dir('app') {
                    bat 'npm test'
                }
            }
        }

        stage('Static Code Analysis') {
            steps {
                script {
                    def scannerHome = tool 'SonarScanner'

                    withSonarQubeEnv('sonarqube') {
                        bat """
                            "${scannerHome}\\bin\\sonar-scanner.bat" ^
                            -Dsonar.projectKey=devsecops-demo-app ^
                            -Dsonar.sources=app/src ^
                            -Dsonar.tests=app/test ^
                            -Dsonar.test.inclusions=app/test/**/*.test.js ^
                            -Dsonar.qualitygate.wait=true
                        """
                    }
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t %IMAGE_NAME%:%IMAGE_TAG% app'
            }
        }

        stage('Container Security Scan') {
            steps {
                bat '''
                    trivy image --exit-code 1 --severity CRITICAL,HIGH %IMAGE_NAME%:%IMAGE_TAG%
                '''
            }
        }

        stage('Push Docker Image') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: "${DOCKER_CREDENTIALS}",
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )
                ]) {
                    bat '''
                        @echo off
                        echo %DOCKER_PASS%| docker login -u "%DOCKER_USER%" --password-stdin
                        if errorlevel 1 exit /b 1

                        docker push %IMAGE_NAME%:%IMAGE_TAG%
                        set PUSH_RESULT=%ERRORLEVEL%

                        docker logout
                        exit /b %PUSH_RESULT%
                    '''
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                bat '''
                    kubectl cluster-info
                    if errorlevel 1 exit /b 1

                    helm upgrade --install devsecops-demo ./helm/devsecops-demo ^
                    --namespace devsecops ^
                    --create-namespace ^
                    --set image.repository=%IMAGE_NAME% ^
                    --set image.tag=%IMAGE_TAG% ^
                    --wait --timeout 180s

                    if errorlevel 1 exit /b 1

                    kubectl rollout status deployment/devsecops-demo -n devsecops --timeout=180s
                    if errorlevel 1 exit /b 1

                    kubectl get pods -n devsecops
                    kubectl get services -n devsecops
                '''
            }
        }
    }

    post {
        always {
            echo 'Pipeline execution completed.'
        }

        success {
            echo 'DevSecOps Pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Please check the console output.'
        }
    }
}
