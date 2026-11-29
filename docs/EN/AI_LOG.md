# AI usage log (AI_LOG)

**English** · [Português (Brasil)](AI_LOG.pt-BR.md)

Record how the team used artificial intelligence in the project. The use of AI is allowed and encouraged, as long as it is documented: this file is a required deliverable and a script for the “AI in practice” segment of the presentation.

Project documentation must be written in **English** (this file is the main version), with a **Portuguese version** alongside (`AI_LOG.pt-BR.md`). Keep both versions in sync.

Keep this file at the **root** of the repository. Include the tools used and, for every relevant use, the main prompt, what the AI generated, what the team kept and what was corrected or rejected — and why.

Never commit API keys, passwords or other secrets. Those values go in a `.env` file (outside the repository) and in GitHub Secrets.

Copy the template below whenever you need a new entry.

## Tools

- (e.g. ChatGPT, GitHub Copilot, Cursor, other)

## Entry template

```markdown
### [date] — [task or section]
- **Main prompt:**
- **What the AI generated:**
- **What the team kept:**
- **What the team corrected or rejected, and why:**
```

## Log

### 25/11/2026 — Java and PostgreSQL Integration and User Registration

- **Main prompt:** "I want to create a test program to connect Java to PostgreSQL and register users."
- **What the AI generated:** An example Java application using Maven and JDBC, with the PostgreSQL driver, a connection established through `DriverManager`, and user insertion using `PreparedStatement`.
- **What the team used:** The Java and PostgreSQL connection structure, the JDBC dependency configuration in `pom.xml`, and the process of registering users in the `usuarios` table. The test confirmed that the Java application can successfully insert records into the database.
- **What the team corrected or rejected, and why:** The initial example stored passwords directly in the database without hashing. This approach will not be used in the final implementation. The backend will use BCrypt to protect passwords and environment variables to store database connection credentials.

### 24/11/2026 — AI Integration Test with Java

- **Main Prompt:** Test the possibility of integrating artificial intelligence into a Java application, allowing users to send questions and receive responses through Java code.
- **What the AI Generated:** Java code examples using HTTP requests to connect the application to AI models, initially through Google Gemini and later through Ollama.
- **What the Team Used:** The knowledge gained about API integration, HTTP requests, the Java 21 HttpClient, and running local AI models using Ollama and Qwen 2.5 3B.
- **What the Team Corrected or Rejected, and Why:** The Google Gemini integration was abandoned due to availability issues and instability during testing. The Ollama alternative was used to complete the experiment and demonstrate that it is possible to connect a local AI model to a Java application.

### 24/11/2026 — JWT authentication (example)

- **Main prompt:** "Generate a JWT authentication middleware in Node.js/Express, with expired-token handling and a sample protected route."
- **What the AI generated:** a middleware and a sample route, with an outdated dependency and no validation of environment variables.
- **What the team kept:** the middleware structure and the token verification flow.
- **What the team corrected or rejected, and why:** we updated the library, moved the secret to an environment variable and added tests. The sample route was rewritten to fit our user model.

### 23/11/2026 — Branch/Repository fix

- **Main prompt:** "Github how do I take one branch's content and insert it into another."
- **What the AI generated:** Step-by-step guide and help on transferring branch content.

### 23/11/2026 — Help with developing the app

- **Main prompt:** "I'm planning an app that's similar to Ifood for business around an education institute. The BackEnd will be made with Java, how can I start developing this application for mobile? WITHOUT giving me the full code, only help me with reaching the end goal." 
- **What the AI generated:** Suggestions of tools to use for the MVP.
- **What the team kept:** We will use Java + Spring Boot for BackEnd, PostgreSQL for the database and React Native + Expo for the interface/app.

### 24/11/2026 — Front end concept with Figma's AI
- **Main prompt:** "Make the layout of an app that lists off local businesses near a specific school. The app uses AI as its main tool to list the businesses' products."
- **What the AI generated:** The main menu of our app, with examples of categories (Food & Drinks, School Supplies, Everyday Essentials, Gifts & More).
**What the team kept:** Everything, except for the format.
**What the team corrected or rejected, and why:**  As said previously, the format. The AI made it a desktop application instead of a webview mobile app which is what we were going for, although this is just a concept, it's on me (Felipe) for not have stated that beforehand.

### 24/11/2026 — Correcting front end's format
- **Main prompt:** "It has to be a webview mobile app."
- **What the AI generated:** Just adjusted the last app it created to make it a webview mobile app.
- **What the team kept:** The layout, pretty much everything.
- **What the team corrected or rejected, and why:** Nothing as we fixed the issue from before.

### 24/11/2026 — AI Integration Test with Java

- **Main Prompt:** Test the possibility of integrating artificial intelligence into a Java application, allowing users to send questions and receive responses through Java code.
- **What the AI Generated:** Java code examples using HTTP requests to connect the application to AI models, initially through Google Gemini and later through Ollama.
- **What the Team Used:** The knowledge gained about API integration, HTTP requests, the Java 21 HttpClient, and running local AI models using Ollama and Qwen 2.5 3B.
- **What the Team Corrected or Rejected, and Why:** The Google Gemini integration was abandoned due to availability issues and instability during testing. The Ollama alternative was used to complete the experiment and demonstrate that it is possible to connect a local AI model to a Java application.

### 25/11/2026 — Initial React + Expo Frontend Architecture & Senac Canoas Adaptation

- **Main prompt:** Create a React + Expo frontend webview app based on the UI reference image, localized to Senac Canoas (R. Mathias Velho, 255 - Centro, Canoas - RS) instead of the mockup's location, using AI to display products sold by nearby local businesses and aligned with the uploaded Spring Boot backend (`backend.zip`)[cite: 1, 2, 3].
- **What the AI generated:** Generated a modular React Native + Expo TypeScript frontend (`colors.ts`, `api.ts`, `HeaderBar.tsx`, `AISearchBanner.tsx`, `CategoryPills.tsx`, `BusinessCard.tsx`, `BottomNavBar.tsx`, `MapWebViewModal.tsx`, and `App.tsx`) featuring a forest-green AI search banner, local Senac Canoas business/product fallback data, Spring Boot REST API integration, and an interactive OpenStreetMap WebView modal.
- **What the team kept:** Everything except most stores and map accuracy.
- **What the team corrected or rejected, and why:** The stores and map accuracy, which will be updated soon as 2 of the businesses are made up.

### 25/11/2026 — Spring Boot Backend Connection & File Location

- **Main prompt:** Asked how to connect the frontend to the backend ("how do i do this") and where the referenced backend files were located ("where are these").
- **What the AI generated:** Explained how to enable CORS (`@CrossOrigin`), align the DTOs and REST endpoints (`/api/businesses`, `/api/products`, `/api/ai/search`), configure `EXPO_PUBLIC_API_URL`, and identified the exact paths inside `src/main/java/br/com/senac/backend/` (`dto/`, `controller/`, and `service/`)[cite: 3].

### 25/11/2026 — Project Folder Setup & Single-File `App.tsx` Consolidation

- **Main prompt:** Noted that the default Expo project did not match the multi-folder layout ("its not looking like this") and asked how to put everything inside `App.tsx` ("how do i do this inside app.tsx" / "so i just replace everything inside of app.tsx with this?").
- **What the AI generated:** Explained how to create the `src/` subfolders manually and subsequently provided a consolidated, single-file `App.tsx` containing all theme constants, DTO interfaces, API/fallback services, UI components, and the WebView map modal.
- **What the team corrected or rejected, and why:** The code inside `app.tsx` as it wasn't loading the webview properly.

### 25/11/2026 — Java and PostgreSQL Integration and User Registration

- **Main prompt:** "I want to create a test program to connect Java to PostgreSQL and register users."
- **What the AI generated:** An example Java application using Maven and JDBC, with the PostgreSQL driver, a connection established through `DriverManager`, and user insertion using `PreparedStatement`.
- **What the team used:** The Java and PostgreSQL connection structure, the JDBC dependency configuration in `pom.xml`, and the process of registering users in the `usuarios` table. The test confirmed that the Java application can successfully insert records into the database.
- **What the team corrected or rejected, and why:** The initial example stored passwords directly in the database without hashing. This approach will not be used in the final implementation. The backend will use BCrypt to protect passwords and environment variables to store database connection credentials.

### 26/11/2026 — TypeScript `<StatusBar>` Fix & Expo Execution Troubleshooting

- **Main prompt:** Shared a TypeScript overload error on `<StatusBar backgroundColor="{...}"/>`, asked how to run the project again ("how do i execute this again"), and shared a `ConfigError` screenshot showing `npx expo start --web` failing due to a missing `package.json` in the root `hackathonsenac` directory[cite: 4, 5, 6].
- **What the AI generated:** Instructed removing the deprecated `backgroundColor` prop from `<StatusBar>` in `App.tsx`[cite: 4] and navigating into the `frontend/senac-nearby` subdirectory (`cd frontend/senac-nearby`) before running `npx expo start --web`[cite: 5, 6].
- **What the team corrected or rejected, and why:** Fixed the webview not running due to a missing `package.json` in the root `hackathonsenac`.

### 28/11/2026— Front-End addition: Login, sign in and shop viewing.

- **Main prompt:** "Add a page where selecting an existing shop shows its details, and add front-end-only options to create an account or log in."
- **What the AI generated:** Updated the shop cards so selecting a shop opens its full-screen details view, and added login and account-creation forms to the Profile tab.
- **What the team kept:** The shop details flow and the requested front-end login and registration screens.
- **What the team corrected or rejected, and why:** No backend authentication or credential handling was added, as requested. The interface explains that login and registration are not connected to the backend.

### 28/11/2026 — AI-generated and image-assisted product descriptions

- **Main prompt:** "Make it so that in the webview, in the items description, the integrated AI will create the item description based off of the product's name, price and (or) ingredients from said product which can be edited whenever. Integrate Ollama with the front end if it isnt integrated already." Follow-up: "Make it so that the ai can make descriptions based off of uploaded images from said product and remove the travel distance show in the screenshot."
- **What the AI generated:** Added a separate editable product-description field to the product editor and connected its generation button to the existing backend endpoint that uses Ollama. The frontend submits the product name, optional price, optional ingredients/details, and—when a device image has been uploaded—its base64 image data. Product descriptions are saved separately from ingredients/details and displayed in store details. Removed the walking-time label from business cards.
- **What the team kept:** The manual editing and saving of generated descriptions, optional visual input from an uploaded product image, and removal of the distance text from the cards. The existing image URL field remains available.
- **What the team corrected or rejected, and why:** The frontend does not send an image URL as visual input; only an uploaded image's data is sent for image analysis. Ollama remains behind the backend API rather than being called directly by the frontend. The walk-time value itself was not removed from the data model; only its display on the cards was removed.

### 28/11/2026 - Initial backend structure and Product API

- **Main prompt:** "como podemos começar a fazer a estrutura do backend"
- **What the AI generated:** Spring Boot layered architecture using controller, service, repository, model and dto layers.
- **What the team implemented:**
  - Backend project structure.
  - Product model.
  - ProductRepository.
  - ProductService.
  - ProductController.
  - GET `/api/products` endpoint.
- **What the team kept:** Layered architecture to support future integrations.
- **What the team corrected or rejected, and why:** PostgreSQL and AI integrations were postponed until API contracts were stabilized.

---

### 28/11/2026 - Product creation and retrieval

- **Main prompt:** "vamos continuar o passo a passo para preparar o backend"
- **What the AI generated:**
  - POST `/api/products`
  - GET `/api/products/{id}`
  - save() and findById()
- **What the team implemented:**
  - Product creation.
  - Product retrieval.
  - Temporary in-memory persistence.
- **What the team kept:** REST contracts independent from future database implementation.
- **What the team corrected or rejected, and why:** Real persistence was intentionally deferred to accelerate API development.

---

### 29/11/2026 - DTO layer introduction

- **Main prompt:** "trabalhamos nos dto?"
- **What the AI generated:**
  - ProductRequestDTO
  - ProductResponseDTO
  - BusinessRequestDTO
  - BusinessResponseDTO
- **What the team implemented:** Separation between internal models and API contracts.
- **What the team kept:** Existing Product architecture.
- **What the team corrected or rejected, and why:** Direct entity exposure was replaced by DTOs to avoid coupling frontend and persistence layers.

---

### 29/11/2026 - Swagger API documentation

- **Main prompt:** "adicionei os códigos e o swagger"
- **What the AI generated:** API validation and testing workflow using Swagger/OpenAPI.
- **What the team implemented:**
  - Swagger integration.
  - Endpoint documentation.
  - Manual testing through Swagger UI.
- **What the team kept:** Existing REST contracts.
- **What the team corrected or rejected, and why:** Endpoint validation became centralized through API documentation.

---

### 29/11/2026 - Business module implementation

- **Main prompt:** "vamos seguir fazendo o backend necessario"
- **What the AI generated:**
  - Business.java
  - BusinessRepository.java
  - BusinessService.java
  - BusinessController.java
- **What the team implemented:**
  - Business registration.
  - Business retrieval.
  - Product listing by business.
- **What the team kept:** Same architectural pattern used by Products.
- **What the team corrected or rejected, and why:** Application logic remained independent from permanent persistence.

---

### 29/11/2026 - AI contract definition

- **Main prompt:** "a ia usada sera o ollama"
- **What the AI generated:**
  - AIRequestDTO
  - AIResponseDTO
  - AIController structure
  - POST `/api/ai/generate-description`
- **What the team implemented:**
  - Description generation API contract.
  - Mock endpoint for parallel development.
- **What the team kept:** Final endpoint that will later be powered by Ollama.
- **What the team corrected or rejected, and why:** Real Ollama integration was postponed to allow independent AI development.

---

### 29/11/2026 - Final API contract review

- **Main prompt:** "como posso fazer com que você verifique que o código esta pronto para isso"
- **What the AI generated:** Complete architecture and integration readiness review.
- **What the team implemented:**
  - Endpoint validation.
  - DTO validation.
  - Swagger validation.
  - REST contract standardization.
- **What the team kept:** Architecture prepared for parallel teamwork.
- **What the team corrected or rejected, and why:**
  - PostgreSQL assigned to another team member.
  - Ollama assigned to another team member.
  - Backend focused on stable and decoupled API contracts.

---

### 29/11/2026 - Backend ready for team integration

- **Main prompt:** "o postgre, ollama e o front end ficarão com duas outras pessoas"
- **What the AI generated:** Technical readiness checklist for team integration.
- **What the team implemented:**
  - Product endpoints.
  - Business endpoints.
  - AI endpoint.
  - DTO layer.
  - Swagger documentation.
- **What the team kept:** Stable API contracts for frontend, PostgreSQL and Ollama integration.
- **What the team corrected or rejected, and why:** Infrastructure-related changes were separated to avoid development bottlenecks.

- **Current project status:**
  Backend ready for frontend consumption and prepared for future PostgreSQL and Ollama integration without requiring API contract changes.

  #### 28/11/2026 - Back-End addition: PostgreSQL integration, Product CRUD and Business CRUD.

- *Main prompt:* "Integrar o PostgreSQL ao backend existente, validar persistência dos dados, completar o CRUD de Produtos e Empresas, proteger exclusões que violem integridade relacional e preparar a base para integração com o Ollama."

- *What the AI generated:* Configured the Spring Boot ↔️ PostgreSQL connection, validated the existing database schema, fixed backend startup and compilation issues, implemented Product CRUD operations (Create, Read, Update and Delete), implemented Business CRUD operations (Create, Read, Update and Delete), added protection to prevent deletion of businesses with linked products, diagnosed Maven, Hibernate and foreign-key issues, and prepared the architecture for future Ollama integration.

- *What the team kept:* The existing DTO, Controller, Service and Repository structure, the original SQL schema (usuarios, estabelecimentos, produtos), the Spring Boot + PostgreSQL + Swagger architecture, and the previously implemented create and read endpoints.

- *What the team corrected or rejected, and why:* Fixed PostgreSQL authentication settings after startup failures caused by invalid credentials; fixed broken tests after changes to the Product entity; corrected product creation attempts referencing non-existent businesses; fixed BusinessService implementation issues caused by duplicated constructors and class definitions; rejected direct deletion of businesses containing linked products in order to preserve database referential integrity; identified that the AI service was unavailable because Ollama had not yet been installed in the local environment.

### 29/11/2026 — Frontend search, account demos, and store/product deletion

- **Main prompt:** "Add searches for products and local business types using keywords and location, keep account creation and login as frontend demos, show the entered email and a sample owned restaurant after login, and allow created stores and products to be deleted."
- **What the AI generated:** Added keyword search across business names, categories and products, location input passed to the AI search endpoint and matched against stored addresses, and quick-search suggestions with common business-type synonyms. Added the login-to-profile demo displaying the entered email and a predefined restaurant, plus confirmation dialogs and delete actions for stores and products.
- **What the team kept:** Search terms for bakeries, restaurants, pharmacies, markets, cafés, bookstores/copy shops, pet shops, gyms, barbershops, clothing stores, butcher shops and convenience stores; the visual account-creation and login flows; and deletion through existing backend endpoints, with stores deletable only after their linked products are deleted.
