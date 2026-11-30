# Na Esquina

**English** · [Português (Brasil)](README.pt-BR.md)

Fill in this README and keep it up to date. It is part of the delivery and must remain at the **root** of the repository, together with `DECISIONS.md` and `AI_LOG.md` (and their Portuguese versions: `README.pt-BR.md`, `DECISIONS.pt-BR.md` and `AI_LOG.pt-BR.md`).

Project documentation must be written in **English** (this file is the main version), with a **Portuguese version** alongside. Keep both versions in sync.

Create, inside the repository, the **folders for each part of the project** you will develop (for example, `/backend`, `/frontend`, `/docs`). How you organize them is the team's choice — describe it in [Folder structure](#folder-structure).

On the first day, add the instructor as a repository collaborator, using the email **adrianoanschau@gmail.com**.

## Team

- **Class:** TDS — mixed groups 6570, 6756, and 6863
- **Tech Lead: Bruno**
- **Presentation lead: Richard**
- **Members:**
  - Bruno — GitHub
  - Richard — GitHub
  - Felipe (6863) — GitHub

## Theme / area

Local commerce and community, promoting small businesses and connecting the Senac Canoas community with neighborhood stores.

## Problem

Small neighborhood businesses often struggle to reach new customers and make their products and services known. At the same time, residents may have difficulty finding nearby stores and accessing reliable information about their products, prices, and services.

## Solution

Na Esquina is a mobile application designed to connect local businesses with nearby customers. It allows users to discover neighborhood stores, explore products, view business information, and find establishments in their area.

The platform also provides business management features, allowing store owners to register and manage their establishments and products. Additionally, artificial intelligence helps generate product descriptions, making it easier for businesses to present their products to potential customers.

## Stack

### Front-end
- React Native
- Expo
- TypeScript

### Back-end
- Java 21
- Spring Boot
- Maven

### Database
- PostgreSQL

### Artificial Intelligence
- Ollama
- Qwen 2.5 VL 3B

### API Documentation
- Swagger / OpenAPI

### Development Tools
- Git and GitHub
- DBeaver
- Visual Studio Code

## Folder structure

Describe how the repository is organized. Adjust the example below to the team's choice.

```text
/
├── README.md
├── README.pt-BR.md
├── DECISIONS.md
├── DECISIONS.pt-BR.md
├── AI_LOG.md
├── AI_LOG.pt-BR.md
├── backend/
├── frontend/
└── docs/
```

## How to run

### Prerequisites

Before running the application, make sure you have installed:

- Java Development Kit (JDK) 21
- Node.js and npm
- PostgreSQL
- Ollama
- Git

### Database

1. Open DBeaver and connect to the PostgreSQL server.
2. Create a new database for the project.
3. Configure the connection credentials in the backend's `application.properties` file.
4. Run the SQL script located in `data/schema` to create the database structure.

### Artificial Intelligence Setup

1. Install [Ollama](https://ollama.com/) on the computer.

2. Download the model used by the project:

```bash
ollama pull qwen2.5vl:3b
```

3. Start the Ollama service:

```bash
ollama serve
```

Ollama must remain running while the product description generation feature is being used.

### Back-end

Navigate to the backend directory:

```bash
cd backend
```

Start the application on Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

On Linux or macOS:

```bash
./mvnw spring-boot:run
```

The backend is configured to connect to PostgreSQL using the existing `application.properties` file.

### Front-end

Navigate to the frontend directory:

```powershell
cd frontend/senac-nearby
```
Install the dependencies:

```powershell
npm.cmd install
```
Start the Expo development server:
```powershell
npx.cmd expo start
```

### User configuration and image management

Access the **Manage** tab to create or edit businesses and products. Images can be selected directly from the device or added using a URL. Selected images are stored in the database as data URLs.

If the owner's ID is different from `1`, configure the `EXPO_PUBLIC_USER_ID` variable with the ID of an existing owner. This filter is used only in the demo interface and does not provide authentication or authorization for the API.

## CI/CD

CI/CD automation with GitHub Actions is outside the scope of this project and is not included in this delivery.

## Deploy

The application has not yet been published to a production environment. Automatic deployment has also not been configured, and the project is currently run locally.

## Links

- **Repositório:** https://github.com/BrunoCapellari/hackathonsenac
- **Deploy:** Não disponível.
- **Quadro / GitHub Project:** https://trello.com/invite/b/6af4e9f1e4ce56020898f063/ATTI64c93e059195b795895006ad792faa80D1553239/meu-quadro-do-trello
