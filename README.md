# 🌐 Azure Full Stack Developer Portfolio (Micro Frontend with Vite)

A modern, cloud-powered portfolio web application built with **Micro Frontend architecture** using **Vite** for lightning-fast builds and modular development. The project demonstrates full-stack skills, cloud deployment strategies, and integration with Azure resources.

## 🚀 Features

- **Micro Frontend Architecture**:  
  - Each feature (About, Projects, Contact) is an independent Vite-powered app.  
  - Apps communicate via shared contracts and are composed into a unified shell.  
  - Enables independent deployment and scaling of frontend modules.  

- **Frontend Composition**:  
  - Vite for fast dev server and optimized builds.  
  - Module Federation / Single-SPA for orchestration.  
  - TailwindCSS for consistent styling across micro apps.   

- **CI/CD Pipeline**: GitHub Actions integrated with Azure DevOps for automated deployments of each micro app.  

## 🛠️ Tech Stack

| Layer        | Technology |
|--------------|------------|
| Frontend     | Vite, React, TailwindCSS, Module Federation / Single-SPA |
| Backend      | Node.js |
| Cloud Hosting| Vercel |
| CI/CD        | GitHub Actions|


## 📂 Project Structure

```
azure-portfolio/
│── shell/             # Root container app (Vite)
│── apps/
│   ├── external-content/     # static files for micro frontend
│   ├── host/          # host micro frontend
│   └── remote/       # Contact micro frontend
│── .github/           # GitHub Actions workflows
│── README.md
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (>= 18.x)
- GitHub account
- A vercel account

### Steps
1. **Clone the repo**
   ```bash
   git clone https://github.com/sudiptaC01/SudiptaPortfolioVercel.git
   cd portfolio-mfe
   ```

2. **Install dependencies for each micro app**
   ```bash
   cd shell && npm install
   cd ../apps/host && npm install
   cd ../apps/remote && npm install
   ```

3. **Run locally**
   ```bash
   # Start shell
   cd shell && npm run dev
   # Start a micro frontend
   cd ../apps/portfolio && npm run dev
   ```

4. **Deploy to Azure**
   ```bash
   az webapp up --name your-portfolio-shell --resource-group portfolio-rg
   ```

## 📸 Screenshots


## 🧪 Testing

- **Frontend Micro Apps**: Jest + React Testing Library  
- **Backend**: Mocha/Chai for API tests  

Run tests:
```bash
npm test
```

## 📈 Deployment Pipeline

- Each micro app has its own GitHub Actions workflow.  
- Push to `main` → triggers build for that app.  
- Github handles deployment to vercel.  

## 👨‍💻 Author

**Sudipto**  
Resilient and resourceful full-stack developer specializing in **Azure cloud solutions** and **modular micro frontend architectures**. Passionate about building scalable, cloud-native applications.

---

## 📜 License

This project is licensed under the MIT License.
