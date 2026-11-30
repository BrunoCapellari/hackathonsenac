# Registro de uso de IA (AI_LOG)

[English](AI_LOG.md) · **Português (Brasil)**

Registrem aqui como o time usou inteligência artificial no projeto. O uso de IA é liberado e incentivado, desde que documentado: este arquivo é entregável obrigatório e serve de roteiro para o bloco “IA na prática” da apresentação.

A documentação do projeto deve ser escrita **em inglês** (a versão principal é o [`AI_LOG.md`](AI_LOG.md)), com uma **versão em português** ao lado. Mantenham as duas versões alinhadas.

Mantenham este arquivo na **raiz** do repositório. Incluam as ferramentas utilizadas e, para cada uso relevante, o prompt principal, o que a IA gerou, o que o time aproveitou e o que foi corrigido ou rejeitado — e por quê.

Nunca commitem chaves de API, senhas ou outros segredos. Esses valores vão em `.env` (fora do repositório) e em GitHub Secrets.

Copiem o modelo abaixo sempre que precisarem de uma entrada nova.

## Ferramentas

- (ex.: ChatGPT, GitHub Copilot, Cursor, outro)

## Modelo de registro

```markdown
### [data] — [tarefa ou trecho]
- **Prompt principal:**
- **O que a IA gerou:**
- **O que o time aproveitou:**
- **O que o time corrigiu ou rejeitou, e por quê:**
```

## Registro

  ### 24/11/2026 — Conceito do Front End com a IA do Figma
- **Prompt principal:** "Faça o layout de um aplicativo que apresenta negócios locais perto de uma instituição especifica. O aplicativo usa IA como sua ferramenta principal para apresentar todos os negócios locais e seus produtos/serviços.
- **O que a IA gerou:** O menu principal do nosso aplicativo, com exemplos de categorias Comidas & Bebidas, Recursos Escolares, Itens do Dia-a-Dia, Presentes & mais.
- **O que o time aproveitou:** O layout, menos o formato (já que deve ser webview, não um app de desktop).
- **O que o time corrigiu ou rejeitou, e por quê:** Como dito antes, o formato. A IA fez um aplicativo de desktop ao invés de um aplicativo mobile webview, que é o que nos queremos fazer, mesmo que seja apenas um esboço, eu (Felipe) que cometi o erro por não ter especificado o formato.

### 24/11/2026 — Corrigindo o formato do Front End
- **Prompt principal:** "Tem que ser um app mobile webview."
- **O que a IA gerou:** Apenas ajustou o layout do aplicativo para ser um webview.
- **O que o time aproveitou:** O layout, basicamente tudo.
- **O que o time corrigiu ou rejeitou, e por quê:** Nada, já que o erro já foi corrigido.

### 25/11/2026 — Integração Java com PostgreSQL e cadastro de usuários
- **Prompt principal:** "Quero fazer um código de teste para conectar o Java ao PostgreSQL e realizar o cadastro de usuários."
- **O que a IA gerou:** Um exemplo de aplicação Java utilizando Maven e JDBC, com a biblioteca PostgreSQL, conexão por meio de DriverManager e inserção de usuários utilizando PreparedStatement.
- **O que o time aproveitou:** A estrutura de conexão entre Java e PostgreSQL, a configuração da dependência JDBC no pom.xml e o processo de cadastro de usuários na tabela usuarios. O teste confirmou que a aplicação Java consegue inserir registros no banco de dados.
- **O que o time corrigiu ou rejeitou, e por quê:** O primeiro exemplo armazenava a senha diretamente no banco, sem hash. Essa abordagem não será utilizada na versão definitiva. O backend deverá utilizar BCrypt para proteger as senhas e variáveis de ambiente para armazenar as credenciais de conexão.

### 24/11/2026 — Teste de integração de IA com Java

- **Prompt principal:** Testar a possibilidade de integrar uma inteligência artificial a uma aplicação Java, permitindo enviar perguntas e receber respostas por meio de código Java.
- **O que a IA gerou:** Exemplos de código Java utilizando requisições HTTP para conectar a aplicação a modelos de inteligência artificial, inicialmente pelo Google Gemini e posteriormente pelo Ollama.
- **O que o time aproveitou:** O conhecimento adquirido sobre integração de APIs, requisições HTTP, utilização do HttpClient do Java 21 e execução de modelos locais com Ollama e Qwen 2.5 3B.
- **O que o time corrigiu ou rejeitou, e por quê:** A integração com o Google Gemini foi abandonada devido a problemas de disponibilidade e instabilidade durante os testes. A alternativa com Ollama foi utilizada para concluir o experimento e comprovar que é possível conectar uma IA local a uma aplicação Java.

### 24/11/2026 — Autenticação JWT (exemplo)

- **Prompt principal:** "Gere um middleware de autenticação JWT em Node.js/Express, com tratamento de token expirado e uma rota protegida de exemplo."
- **O que a IA gerou:** um middleware e um exemplo de rota, com uma dependência desatualizada e sem validação de variáveis de ambiente.
- **O que o time aproveitou:** a estrutura do middleware e o fluxo de verificação do token.
- **O que o time corrigiu ou rejeitou, e por quê:** atualizamos a biblioteca, movemos o segredo para variável de ambiente e incluímos testes. O exemplo de rota foi reescrito para se adequar ao nosso modelo de usuário.

### 23/11/2026 — Correção de Branch/ repositório

- **Prompt principal:** "GitHub: como faço para pegar o conteúdo de uma branch e inseri-lo em outra?"
- **O que a IA gerou:** Guia passo a passo e orientações sobre como transferir o conteúdo de uma branch para outra.

### 25/11/2026 — Arquitetura Inicial do Frontend em React + Expo e Adaptação para o Senac Canoas

- **Prompt inicial:** Criar um aplicativo *webview* de *frontend* em React + Expo com base na imagem de referência da interface, localizado no Senac Canoas (R. Mathias Velho, 255 - Centro, Canoas - RS) em vez do local do protótipo, usando IA para exibir os produtos vendidos por comércios locais próximos e alinhado ao *backend* em Spring Boot enviado (`backend.zip`).
- **O que a IA gerou:** Gerou um *frontend* modular em React Native + Expo TypeScript (`colors.ts`, `api.ts`, `HeaderBar.tsx`, `AISearchBanner.tsx`, `CategoryPills.tsx`, `BusinessCard.tsx`, `BottomNavBar.tsx`, `MapWebViewModal.tsx` e `App.tsx`) com *banner* de busca por IA em verde-escuro, dados de contingência de comércios e produtos do Senac Canoas, integração com a API REST em Spring Boot e um modal com *WebView* interativo do OpenStreetMap.
- **O que o time aproveitou:** Tudo, exceto a maior parte das lojas e a precisão do mapa.
- **O que o time corrigiu ou rejeitou, e por quê:** As lojas e a precisão do mapa, que serão atualizadas em breve porque 2 dos estabelecimentos são fictícios.

### 25/11/2026 — Conexão com o Backend em Spring Boot e Localização de Arquivos

- **Prompt inicial:** Perguntou como conectar o *frontend* ao *backend* ("how do i do this") e onde ficavam os arquivos de *backend* mencionados ("where are these").
- **O que a IA gerou:** Explicou como habilitar CORS (`@CrossOrigin`), alinhar os DTOs e *endpoints* REST (`/api/businesses`, `/api/products`, `/api/ai/search`), configurar `EXPO_PUBLIC_API_URL` e identificou os caminhos exatos dentro de `src/main/java/br/com/senac/backend/` (`dto/`, `controller/` e `service/`).

### 25/11/2026 — Configuração de Pastas do Projeto e Consolidação em Arquivo Único `App.tsx`

- **Prompt inicial:** Observou que o projeto padrão do Expo não correspondia à estrutura de várias pastas ("its not looking like this") e perguntou como colocar tudo dentro de `App.tsx` ("how do i do this inside app.tsx" / "so i just replace everything inside of app.tsx with this?").
- **O que a IA gerou:** Explicou como criar as subpastas de `src/` manualmente e, em seguida, forneceu um arquivo `App.tsx` consolidado em peça única contendo constantes de tema, interfaces de DTO, serviços de API/contingência, componentes de interface e o modal de mapa em *WebView*.
- **O que o time corrigiu ou rejeitou, e por quê:** O código dentro de `app.tsx`, pois não estava carregando a *webview* corretamente.

### 25/11/2026 — Integração com Java e PostgreSQL e Cadastro de Usuários

- **Prompt inicial:** "I want to create a test program to connect Java to PostgreSQL and register users."
- **O que a IA gerou:** Uma aplicação de exemplo em Java usando Maven e JDBC, com o driver do PostgreSQL, conexão estabelecida via `DriverManager` e inserção de usuários usando `PreparedStatement`.
- **O que o time aproveitou:** A estrutura de conexão entre Java e PostgreSQL, a configuração da dependência JDBC no `pom.xml` e o processo de cadastro de usuários na tabela `usuarios`. O teste confirmou que a aplicação Java consegue inserir registros no banco de dados com sucesso.
- **O que o time corrigiu ou rejeitou, e por quê:** O exemplo inicial armazenava senhas diretamente no banco de dados sem *hash*. Essa abordagem não será usada na implementação final. O *backend* usará BCrypt para proteger as senhas e variáveis de ambiente para armazenar as credenciais de conexão com o banco de dados.

### 26/11/2026 — Correção do `<StatusBar>` no TypeScript e Resolução de Problemas na Execução do Expo

- **Prompt inicial:** Compartilhou um erro de sobrecarga do TypeScript em `<StatusBar backgroundColor="{...}"/>`, perguntou como executar o projeto novamente ("how do i execute this again") e enviou uma captura de tela do `ConfigError` mostrando `npx expo start --web` falhando devido à ausência de `package.json` na pasta raiz `hackathonsenac`.
- **O que a IA gerou:** Orientou remover a propriedade obsoleta `backgroundColor` de `<StatusBar>` em `App.tsx` e navegar para o subdiretório `frontend/senac-nearby` (`cd frontend/senac-nearby`) antes de executar `npx expo start --web`.
- **O que o time corrigiu ou rejeitou, e por quê:** Corrigiu o problema de a *webview* não rodar devido à ausência de um `package.json` na pasta raiz `hackathonsenac`.

### 28/11/2026 — Detalhes de lojas e login/cadastro no frontend

- **Prompt principal:** "Adicionar uma página de detalhes ao selecionar uma loja existente e opções somente de frontend para criar uma conta ou entrar."
- **O que a IA gerou:** Atualizou os cartões das lojas para abrir a visualização de detalhes em tela cheia ao selecionar uma loja e adicionou formulários de login e criação de conta na aba Perfil.
- **O que o time aproveitou:** O fluxo de visualização dos detalhes da loja e as telas de login e cadastro solicitadas para o frontend.
- **O que o time corrigiu ou rejeitou, e por quê:** Não foi adicionada autenticação no backend nem tratamento ou envio de credenciais, conforme solicitado. A interface informa que o login e o cadastro ainda não estão conectados ao backend.

- **Prompt Inicial:** Estou planejando um aplicativo parecido como o ifood para estabelecimentos ao redor de uma instituição de ensino. O backend sera feito em java, como posso começar a desenvolver para esta aplicação mobile? SEM dar o código completo, me ajude a chegar ao resultado final somente
- **O que a IA gerou:** Sugestões de ferramentas para usar para o MVP
- **O que o time aproveitou:** Utilizaremos o Java + Spring Boot para o backend, PostgreSQL para o banco de dados e o React Native + Expo para a interface/aplicativo

### 28/11/2026 — Descrições de produtos geradas por IA e com auxílio de imagens

- **Prompt principal:** "Faça com que no webview, na descrição dos itens, a IA integrada vai gerar uma descrição para o produto baseado no seu nome, preço e (ou) ingredients do produto, que pode ser editato a qualquer momento. Integre o Ollama com o front end e o back end se isso ainda não foi feito." Complemento: "Faça com que a IA possa fazer uma descrição baseada na imagem disponível do produto e remova o tempo e distância do caminho até a loja, como mostrado na captura de tela."
- **O que a IA gerou:** Adicionou um campo separado e editável para a descrição do produto no formulário de edição e conectou o botão de geração ao endpoint existente do backend, que utiliza Ollama. O frontend envia o nome do produto, o preço opcional, ingredientes/detalhes opcionais e, quando uma imagem do dispositivo foi carregada, seus dados em base64. As descrições são salvas separadamente dos ingredientes/detalhes e exibidas nos detalhes da loja. Também removeu dos cartões de estabelecimentos o texto com o tempo de caminhada.
- **O que o time aproveitou:** A possibilidade de editar manualmente e salvar as descrições geradas, o uso opcional de uma imagem do produto como referência visual e a remoção da distância exibida nos cartões. O campo existente para URL de imagem foi mantido.
- **O que o time corrigiu ou rejeitou, e por quê:** O frontend não envia uma URL de imagem como referência visual; somente os dados de uma imagem carregada são enviados para análise visual. O Ollama continua sendo acessado por meio da API do backend, e não diretamente pelo frontend. O valor do tempo de caminhada não foi removido do modelo de dados; somente sua exibição nos cartões foi removida.

- ### 28/11/2026 - Estrutura inicial do backend e API de Produtos

- *Main prompt:* "como podemos começar a fazer a estrutura do backend"
- *What the AI generated:* Arquitetura Spring Boot baseada em camadas (controller, service, repository, model e dto).
- *What the team implemented:*
  - Estruturação do projeto backend.
  - Criação do modelo Product.
  - Criação do ProductRepository.
  - Criação do ProductService.
  - Criação do ProductController.
  - Implementação do endpoint GET /api/products.
- *What the team kept:* Estrutura em camadas para facilitar futuras integrações.
- *What the team corrected or rejected, and why:* PostgreSQL e IA foram adiados para estabilizar primeiro os contratos da API.

---

### 28/11/2026 - Cadastro e consulta de produtos

- *Main prompt:* "vamos continuar o passo a passo para preparar o backend"
- *What the AI generated:*
  - Endpoint POST /api/products
  - Endpoint GET /api/products/{id}
  - Métodos save() e findById()
- *What the team implemented:*
  - Cadastro de produtos.
  - Consulta individual de produtos.
  - Persistência temporária em memória.
- *What the team kept:* Contrato REST independente da implementação futura do banco.
- *What the team corrected or rejected, and why:* Persistência real foi mantida fora do escopo para permitir avanço rápido da API.

---

### 29/11/2026 - Introdução da camada DTO

- *Main prompt:* "trabalhamos nos dto?"
- *What the AI generated:*
  - ProductRequestDTO
  - ProductResponseDTO
  - BusinessRequestDTO
  - BusinessResponseDTO
- *What the team implemented:* Separação entre modelos internos e contratos expostos pela API.
- *What the team kept:* Estrutura já existente de Products.
- *What the team corrected or rejected, and why:* Utilização direta das entidades nos endpoints foi substituída por DTOs para evitar acoplamento com frontend e banco.

---

### 29/11/2026 - Documentação da API com Swagger

- *Main prompt:* "adicionei os códigos e o swagger"
- *What the AI generated:* Processo de validação e testes da API utilizando Swagger/OpenAPI.
- *What the team implemented:*
  - Integração do Swagger.
  - Exposição da documentação dos endpoints.
  - Testes manuais através da interface Swagger.
- *What the team kept:* Contratos REST já existentes.
- *What the team corrected or rejected, and why:* Testes manuais por URL passaram a ser centralizados na documentação da API.

---

### 29/11/2026 - Implementação do módulo Business

- *Main prompt:* "vamos seguir fazendo o backend necessario"
- *What the AI generated:*
  - Business.java
  - BusinessRepository.java
  - BusinessService.java
  - BusinessController.java
- *What the team implemented:*
  - Cadastro de estabelecimentos.
  - Consulta de estabelecimentos.
  - Consulta de produtos por estabelecimento.
- *What the team kept:* Mesmo padrão arquitetural utilizado em Products.
- *What the team corrected or rejected, and why:* A lógica foi mantida desacoplada da persistência definitiva.

---

### 29/11/2026 - Definição do contrato de IA

- *Main prompt:* "a ia usada sera o ollama"
- *What the AI generated:*
  - AIRequestDTO
  - AIResponseDTO
  - Estrutura do AIController
  - Endpoint POST /api/ai/generate-description
- *What the team implemented:*
  - Contrato da API para geração de descrição.
  - Endpoint mock para desenvolvimento paralelo.
- *What the team kept:* Endpoint definitivo que será utilizado pelo Ollama futuramente.
- *What the team corrected or rejected, and why:* A integração real com Ollama foi adiada para permitir desenvolvimento independente da equipe de IA.

---

### 29/11/2026 - Revisão final dos contratos para integração

- *Main prompt:* "como posso fazer com que você verifique que o código esta pronto para isso"
- *What the AI generated:* Revisão completa da arquitetura, contratos e preparação para integração.
- *What the team implemented:*
  - Validação dos endpoints.
  - Validação dos DTOs.
  - Validação da documentação Swagger.
  - Padronização dos contratos REST.
- *What the team kept:* Arquitetura preparada para trabalho paralelo.
- *What the team corrected or rejected, and why:*
  - PostgreSQL ficou sob responsabilidade de outro integrante.
  - Ollama ficou sob responsabilidade de outro integrante.
  - O backend foi mantido focado em contratos estáveis e desacoplados.

---

### 29/11/2026 - Backend pronto para integração da equipe

- *Main prompt:* "o postgre, ollama e o front end ficarão com duas outras pessoas"
- *What the AI generated:* Checklist técnico de readiness para integração.
- *What the team implemented:*
  - Endpoints de Products.
  - Endpoints de Businesses.
  - Endpoint de IA.
  - DTOs.
  - Swagger.
- *What the team kept:* Contratos que permanecerão estáveis para frontend, PostgreSQL e Ollama.
- *What the team corrected or rejected, and why:* Modificações de infraestrutura foram separadas para evitar bloqueios entre os integrantes.

- *Current project status:*
  Backend pronto para consumo pelo frontend e preparado para futura integração com PostgreSQL e Ollama sem necessidade de alterações nos contratos da API.

  #### 29/11/2026 - Back-End addition: PostgreSQL integration, Product CRUD and Business CRUD.

- *Main prompt:* "Integrar o PostgreSQL ao backend existente, validar persistência dos dados, completar o CRUD de Produtos e Empresas, proteger exclusões que violem integridade relacional e preparar a base para integração com o Ollama."

- *What the AI generated:* Configurou a conexão Spring Boot ↔️ PostgreSQL, validou o schema existente, corrigiu erros de compilação e inicialização do backend, implementou Product CRUD completo (Create, Read, Update e Delete), implementou Business CRUD completo (Create, Read, Update e Delete), adicionou proteção contra exclusão de estabelecimentos com produtos vinculados, identificou problemas de autenticação e integridade referencial e preparou a arquitetura para futura integração do AIService com o Ollama.

- *What the team kept:* A arquitetura Spring Boot baseada em DTOs, Controllers, Services e Repositories, o schema SQL original (usuarios, estabelecimentos, produtos), a utilização de Swagger para testes e a separação entre camadas de persistência e negócio previamente implementada.

- *What the team corrected or rejected, and why:* Corrigida a configuração de autenticação do PostgreSQL após falha de conexão causada por senha incorreta; corrigidos testes quebrados após alterações na entidade Product; corrigida a tentativa de cadastrar produtos utilizando estabelecimentos inexistentes; corrigida a implementação do BusinessService após conflitos causados por duplicação de classes e construtores; rejeitada a exclusão direta de estabelecimentos contendo produtos vinculados para preservar integr

### 29/11/2026 — Busca no frontend, demonstrações de conta e exclusão de lojas/produtos

- **Prompt principal:** "Adicione buscas por produtos e tipos de comércios locais usando palavras-chave e localização, mantenha a criação de conta e o login como demonstrações no frontend, exiba o e-mail informado e um restaurante fictício após o login e permita excluir lojas e produtos criados."
- **O que a IA gerou:** Adicionou busca por palavras-chave nos nomes, categorias e produtos dos estabelecimentos, campo de localização enviado ao endpoint de busca por IA e comparado com os endereços salvos, além de sugestões rápidas com sinônimos de tipos de comércio comuns. Implementou a transição da demonstração de login para o perfil, exibindo o e-mail informado e um restaurante predefinido, e adicionou confirmações e ações para excluir lojas e produtos.
- **O que o time aproveitou:** Termos de busca para padarias, restaurantes, farmácias, mercados, cafés, livrarias/gráficas, pet shops, academias, barbearias, lojas de roupas, açougues e lojas de conveniência; os fluxos visuais de criação de conta e login; e a exclusão pelos endpoints já existentes no backend, que só permite excluir uma loja depois de excluir seus produtos vinculados.
