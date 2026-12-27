# JanSahayak AI

AI-assisted citizen complaint reporting and resolution web application.
Final Year Project, Itahari International College (London Metropolitan University).

**Student:** Rijan Dahal  |  **Supervisors:** Binaya Koirala (internal), Chattraman Shrestha (external)

## What it does
Citizens report local problems (roads, water, garbage, drainage, street lights) with a photo and location.
AI suggests a category and priority, an administrator verifies, staff resolve, and the citizen tracks progress.
AI only suggests; authorised staff always make the final decision.

## Tech stack
| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router, Axios |
| Backend | ASP.NET Core Web API (C#), Entity Framework Core, JWT |
| Database | Microsoft SQL Server Express |
| AI service (later sprints) | Python, scikit-learn, FastAPI |

## Repository structure
```
backend/JanSahayak.Api   ASP.NET Core Web API
frontend                 React application
database                 Useful SQL queries
```

## Sprint progress
| Sprint | Scope | Status |
|---|---|---|
| 1 | Setup, database, JWT login, roles, departments and staff | In progress |
| 2 | Citizen complaint submission | Planned |
| 3 | Admin and staff portal | Planned |
| 4 | Tracking and feedback | Planned |
| 5 | Category and priority suggestion (AI) | Planned |
| 6 | Duplicates, hotspot map, time estimate | Planned |
| 7 | Integration and dashboard | Planned |
| 8 | UI polish and testing | Planned |
| 9 | User testing and deployment | Planned |

## Run locally
Quick version:
```
# 1) Backend  (http://localhost:5000/swagger)
cd backend/JanSahayak.Api
dotnet ef database update
dotnet run

# 2) Frontend (http://localhost:5173)
cd frontend
npm install
npm run dev
```

## Development accounts (local only)
| Role | Email | Password |
|---|---|---|


Citizens create their own accounts from the Register tab. Change these demo passwords before any real deployment.

## First-time setup after cloning
Needs .NET 10 SDK, Node.js (LTS) and SQL Server Express.

1. In backend/JanSahayak.Api/appsettings.json, change the server name Rijan\\SQLEXPRESS to your own.
2. In backend/JanSahayak.Api, set your own secrets and run:

       dotnet user-secrets set "Jwt:Key" "<random text, at least 32 characters>"
       dotnet user-secrets set "Seed:AdminPassword" "<admin password>"
       dotnet user-secrets set "Seed:StaffPassword" "<staff password>"
       dotnet user-secrets set "Email:User" "<sender Gmail>"
       dotnet user-secrets set "Email:AppPassword" "<Gmail App Password>"
       dotnet run

3. In frontend, run npm install and npm run dev, then open http://localhost:5173

Admin: admin@jansahayak.local, Staff: staff@jansahayak.local (passwords from step 2).
Email settings are needed only for Forgot password.
