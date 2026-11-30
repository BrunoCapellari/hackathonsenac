# Na Esquina

[English](README.md) · **Português (Brasil)**

Preencham este README e mantenham-no atualizado. Ele faz parte da entrega e deve permanecer na **raiz** do repositório, junto com `DECISIONS.md` e `AI_LOG.md` (e as versões em português: `README.pt-BR.md`, `DECISIONS.pt-BR.md` e `AI_LOG.pt-BR.md`).

A documentação do projeto deve ser escrita **em inglês** (a versão principal é o [`README.md`](README.md)), com uma **versão em português** ao lado. Mantenham as duas versões alinhadas.

Criem, dentro do repositório, as **pastas de cada parte do projeto** que forem desenvolver (por exemplo, `/backend`, `/frontend`, `/docs`). A organização é escolha do time — descrevam-na na seção [Estrutura de pastas](#estrutura-de-pastas).

No primeiro dia, adicionem o professor como colaborador do repositório, com o e-mail **adrianoanschau@gmail.com**.

## Equipe

- **Turma:** TDS — turmas mistas 6570, 6756 e 6863
- **Tech Lead: Bruno**
- **Responsável pela apresentação: Richard**
- **Integrantes:**
  - Bruno — GitHub
  - Richard — GitHub
  - Felipe — GitHub

## Tema / área

Comércio local e comunidade, promovendo pequenos negócios e conectando a comunidade do Senac Canoas aos estabelecimentos do bairro.

## Problema

Pequenos comércios de bairro frequentemente enfrentam dificuldades para alcançar novos clientes e divulgar seus produtos e serviços. Ao mesmo tempo, os moradores podem ter dificuldade para encontrar estabelecimentos próximos e acessar informações sobre seus produtos, preços e serviços.

## Solução

O Na Esquina é um aplicativo mobile desenvolvido para conectar negócios locais a clientes próximos. Ele permite que os usuários descubram lojas do bairro, explorem produtos, visualizem informações comerciais e encontrem estabelecimentos na região.

A plataforma também oferece recursos de gerenciamento, permitindo que os proprietários cadastrem e administrem seus estabelecimentos e produtos. Além disso, a inteligência artificial auxilia na geração de descrições de produtos, facilitando sua apresentação aos potenciais clientes.

## Stack

### Front-end
- React Native
- Expo
- TypeScript

### Back-end
- Java 21
- Spring Boot
- Maven

### Banco de Dados
- PostgreSQL

### Inteligência Artificial
- Ollama
- Qwen 2.5 VL 3B

### Documentação da API
- Swagger / OpenAPI

### Ferramentas
- Git and GitHub
- DBeaver
- Visual Studio Code

## Estrutura de pastas

Descrevam a organização do repositório. Ajustem o exemplo abaixo à escolha do time.

```text
/
├── README.md
├── README.pt-BR.md
├── backend/
├── frontend/
├── data/
└── docs/
  ├── DECISIONS.md
  ├── DECISIONS.pt-BR.md
  ├── AI_LOG.md
  ├── AI_LOG.pt-BR.md
```

## Como rodar

### Pré-requisitos

Antes de executar a aplicação, certifique-se de ter instalado:
- Java Development Kit (JDK) 21.
- Node.js e npm.
- PostgreSQL.
- Ollama.
- Git.

### Banco de dados

1. Abra o DBeaver e conecte-se ao servidor PostgreSQL.
2. Crie um novo banco de dados para o projeto.
3. Configure as credenciais de conexão no arquivo `application.properties` do backend.
4. Execute o script SQL localizado em `data/schema.sql` para criar a estrutura do banco de dados.

### Configuração da Inteligência Artificial

1. Instale o [Ollama](https://ollama.com/) no computador.

2. Baixe o modelo utilizado pelo projeto:

```bash
ollama pull qwen2.5vl:3b
```

3. Inicie o serviço do Ollama:

```bash
ollama serve
```

O Ollama deve permanecer em execução enquanto a funcionalidade de geração de descrições estiver sendo utilizada.


### Back-end

Navegue até o diretório do backend:

```bash
cd backend
```

Inicie a aplicação no Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

No Linux ou macOS:

```bash
./mvnw spring-boot:run
```

O backend já está configurado para se conectar ao PostgreSQL utilizando o arquivo `application.properties` existente.


### Front-end

Navegue até o diretório do frontend:

```powershell
cd frontend/senac-nearby
```

Instale as dependências:

```powershell
npm.cmd install
```

Inicie o servidor de desenvolvimento do Expo:

```powershell
npx.cmd expo start
```

### Configuração do usuário e gerenciamento de imagens

Acesse a aba **Gerenciar** para cadastrar ou editar estabelecimentos e produtos. As imagens podem ser selecionadas diretamente do dispositivo ou adicionadas por meio de uma URL. As imagens selecionadas são armazenadas no banco de dados como data URLs.

Caso o ID do proprietário seja diferente de `1`, configure a variável `EXPO_PUBLIC_USER_ID` com o ID de um proprietário existente. Esse filtro é utilizado apenas na interface de demonstração e não representa um mecanismo de autenticação ou autorização da API.


## CI/CD

A automação de CI/CD com GitHub Actions está fora do escopo deste projeto e não será incluída nesta entrega.

## Deploy

A aplicação ainda não foi publicada em um ambiente de produção. O deploy automático também não foi configurado, e a execução do projeto é realizada localmente.

## Links

- **Repositório:** https://github.com/BrunoCapellari/hackathonsenac
- **Deploy:** Não disponível.
- **Board / projeto no GitHub (se houver):** https://trello.com/invite/b/6af4e9f1e4ce56020898f063/ATTI64c93e059195b795895006ad792faa80D1553239/meu-quadro-do-trello
