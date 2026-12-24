# SELF-PORTFOLIO-PAGE
Professional Cloud and DevOps Engineer Portfolio
# Nithees Kumar Mathavan | Cloud & DevOps Engineer

<p align="center">
  <strong>Cloud Infrastructure | DevOps Automation | CI/CD | Containerization</strong>
</p>

<p align="center">
  <a href="https://github.com/Nithees28">GitHub</a> •
  <a href="https://www.linkedin.com/in/nithees-kumar-891b62214/">LinkedIn</a> •
  <a href="mailto:nitheeshsvg28@gmail.com">Email</a>
</p>

---

## About the Project

This repository contains my personal professional portfolio website, developed to showcase my technical skills, professional experience, certifications, and projects in Cloud Computing and DevOps Engineering.

The portfolio is built using React and Vite, with a responsive interface designed to provide recruiters, technical interviewers, and engineering professionals with an overview of my background and practical experience.

The project is also being developed as a hands-on DevOps learning and implementation project, with plans to introduce containerization, automated testing, CI/CD pipelines, infrastructure as code, Kubernetes orchestration, and AWS deployment.

## Portfolio Sections

- **Home:** Professional introduction and career focus.
- **About Me:** Educational background and professional summary.
- **Experience:** Professional experience and technical responsibilities.
- **Technical Skills:** Cloud platforms, DevOps tools, Linux, networking, and cybersecurity.
- **Projects:** Practical projects and technical implementations.
- **Education & Certifications:** Academic qualifications and professional certifications.
- **Contact:** Email, phone, LinkedIn, and GitHub details.

## Technology Stack

### Frontend Development

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Lucide React Icons

### Cloud Platforms

- Amazon Web Services (AWS)
- Microsoft Azure
- Google Cloud Platform (GCP)

### DevOps & Automation

- Git and GitHub
- GitHub Actions
- Jenkins
- Docker
- Kubernetes
- Terraform
- Linux / Ubuntu

### Monitoring & API Testing

- Grafana
- Swagger
- Postman

## Local Development Setup

### Prerequisites

Install the following tools:

- Node.js
- npm
- Git
- Visual Studio Code (optional)

### 1. Clone the repository

```bash
git clone https://github.com/Nithees28/nithees-personal-portfolio.git
```

### 2. Navigate to the project directory

```bash
cd nithees-personal-portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local development URL displayed in your terminal, usually:

`http://localhost:5173`

### 5. Create a production build

```bash
npm run build
```

The optimized production files will be generated inside the `dist/` directory.

## Project Structure

```text
nithees-personal-portfolio/
│
├── public/
│   └── profile.webp
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## DevOps Implementation Roadmap

The following capabilities are planned as part of the project's DevOps implementation.

### 1. Version Control – Git & GitHub

- Maintain application source code in GitHub.
- Use branches for development and feature changes.
- Track changes through commits and pull requests.

### 2. Continuous Integration – GitHub Actions

Planned automated workflow:

- Trigger pipeline on code pushes and pull requests.
- Install project dependencies.
- Run automated tests.
- Validate the production build.
- Build and validate the Docker image.

### 3. Automated Testing

- Add automated application and build checks.
- Implement HTTP health-check endpoint testing.
- Integrate Postman/Newman for automated API test execution where applicable.
- Publish test results as CI pipeline reports.

### 4. Containerization – Docker

- Create a Dockerfile for the React application.
- Build a production-ready container image.
- Run and test the container locally.
- Publish the image to Amazon Elastic Container Registry (ECR).

### 5. CI/CD Automation – Jenkins

- Configure Jenkins integration with GitHub.
- Create a Jenkins pipeline using a Jenkinsfile.
- Automate build, test, Docker image creation, and deployment stages.

### 6. Infrastructure as Code – Terraform

- Define AWS infrastructure using Terraform.
- Configure required networking and IAM resources.
- Provision container registry and deployment infrastructure.
- Maintain reusable and version-controlled infrastructure configuration.

### 7. Container Orchestration – Kubernetes

- Create Kubernetes Deployment and Service manifests.
- Deploy the portfolio container.
- Configure replicas and health probes.
- Manage application rollouts and deployment status.

### 8. Cloud Deployment – AWS

Target deployment architecture:

- Amazon ECR – Container image storage.
- Amazon EKS – Managed Kubernetes orchestration, if selected.
- AWS IAM – Access and permission management.
- AWS networking – Infrastructure connectivity.

*AWS resources will be selected according to budget and availability. EKS and associated infrastructure can incur charges.*

## Current Project Status

| Component | Status |
|---|---|
| React portfolio | Implemented |
| Local development | Verified |
| Production build | Verified |
| GitHub repository | To be published |
| GitHub Actions | Planned |
| Automated testing | Planned |
| Docker | Planned |
| Jenkins | Planned |
| Terraform | Planned |
| Kubernetes | Planned |
| AWS deployment | Planned |

## Security Practices

- Never commit AWS access keys, passwords, or API tokens.
- Keep environment variables and `.env` files out of Git.
- Use IAM roles and least-privilege permissions for AWS deployments.
- Avoid publishing confidential company information or infrastructure configurations.
- Review dependencies and security alerts regularly.

## Professional Links

- **GitHub:** https://github.com/Nithees28
- **LinkedIn:** https://www.linkedin.com/in/nithees-kumar-891b62214/
- **Email:** nitheeshsvg28@gmail.com

## Author

**Nithees Kumar Mathavan**

Cloud & DevOps Engineer  
Chennai, Tamil Nadu, India

---

*This portfolio is continuously evolving as I implement and document practical Cloud and DevOps engineering workflows.*
