pipeline {
    agent any

    stages {

        stage('Clone Repository') {
            steps {
                echo 'Source code is checked out automatically by Jenkins.'
            }
        }

        stage('Verify Workspace') {
            steps {
                sh 'pwd'
                sh 'ls -la'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t voice-billing-ui:v1 .'
            }
        }
    }

    post {
        success {
            echo 'Docker image built successfully.'
        }

        failure {
            echo 'Build failed.'
        }
    }
}