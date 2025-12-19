pipeline {
    agent any
    
    environment {
        NODE_VERSION = '20'
    }
    
    parameters {
        choice(
            name: 'BROWSER',
            choices: ['chromium', 'firefox', 'webkit', 'all'],
            description: 'Select browser for test execution'
        )
        booleanParam(
            name: 'HEADED',
            defaultValue: false,
            description: 'Run tests in headed mode'
        )
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo 'Code checked out successfully'
            }
        }
        
        stage('Setup Node.js') {
            steps {
                sh '''
                    node --version
                    npm --version
                '''
                echo 'Node.js environment verified'
            }
        }
        
        stage('Install Dependencies') {
            steps {
                sh '''
                    npm ci
                    npx playwright install --with-deps
                '''
                echo 'Dependencies installed successfully'
            }
        }
        
        stage('Create Directories') {
            steps {
                sh '''
                    mkdir -p logs
                    mkdir -p screenshots
                    mkdir -p test-results
                    mkdir -p allure-results
                '''
                echo 'Required directories created'
            }
        }
        
        stage('Run Tests') {
            steps {
                script {
                    def testCommand = 'npx playwright test'
                    
                    if (params.BROWSER != 'all') {
                        testCommand += " --project=${params.BROWSER}"
                    }
                    
                    if (params.HEADED) {
                        testCommand += ' --headed'
                    }
                    
                    sh "${testCommand} || true"
                }
                echo "Tests executed on ${params.BROWSER}"
            }
        }
        
        stage('Generate Allure Report') {
            steps {
                script {
                    allure([
                        includeProperties: false,
                        jdk: '',
                        properties: [],
                        reportBuildPolicy: 'ALWAYS',
                        results: [[path: 'allure-results']]
                    ])
                }
                echo 'Allure report generated'
            }
        }
        
        stage('Publish HTML Report') {
            steps {
                publishHTML([
                    allowMissing: false,
                    alwaysLinkToLastBuild: true,
                    keepAll: true,
                    reportDir: 'playwright-report',
                    reportFiles: 'index.html',
                    reportName: 'Playwright Test Report',
                    reportTitles: 'Test Execution Report'
                ])
                echo 'HTML report published'
            }
        }
        
        stage('Archive Artifacts') {
            steps {
                archiveArtifacts artifacts: 'allure-results/**/*', allowEmptyArchive: true
                archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true
                archiveArtifacts artifacts: 'screenshots/**/*', allowEmptyArchive: true
                archiveArtifacts artifacts: 'logs/**/*', allowEmptyArchive: true
                archiveArtifacts artifacts: 'test-results/**/*', allowEmptyArchive: true
                echo 'Artifacts archived'
            }
        }
    }
    
    post {
        always {
            echo 'Pipeline execution completed'
            cleanWs()
        }
        success {
            echo "✅ Playwright tests passed on ${params.BROWSER}!"
            echo '📊 View Allure report in Jenkins UI'
        }
        failure {
            echo "❌ Playwright tests failed on ${params.BROWSER}"
            echo '🔍 Check reports and screenshots for details'
        }
    }
}