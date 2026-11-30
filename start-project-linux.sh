#!/usr/bin/env bash

set -e

echo "========================================="
echo "HACKATHON SENAC - STARTUP"
echo "========================================="
echo

# ==================================================
# JAVA
# ==================================================

if ! command -v java >/dev/null 2>&1; then
    echo "[MISSING] Java"
    sudo apt update
    sudo apt install -y openjdk-21-jdk
fi

echo "[OK] Java"

# ==================================================
# NODE
# ==================================================

if ! command -v node >/dev/null 2>&1; then
    echo "[MISSING] Node.js"

    curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
    sudo apt install -y nodejs
fi

echo "[OK] Node.js"

# ==================================================
# NPM
# ==================================================

if ! command -v npm >/dev/null 2>&1; then
    echo "[ERRO] npm não encontrado."
    exit 1
fi

echo "[OK] npm"

# ==================================================
# POSTGRESQL
# ==================================================

if ! command -v psql >/dev/null 2>&1; then
    echo "[MISSING] PostgreSQL"

    sudo apt update
    sudo apt install -y postgresql postgresql-contrib
fi

echo "[OK] PostgreSQL"

sudo systemctl enable postgresql
sudo systemctl start postgresql

sleep 5

# ==================================================
# CONFIGURA USUÁRIO POSTGRES
# ==================================================

sudo -u postgres psql <<EOF
ALTER USER postgres WITH PASSWORD 'root';
EOF

echo "[OK] Usuário postgres configurado"

# ==================================================
# OLLAMA
# ==================================================

if ! command -v ollama >/dev/null 2>&1; then
    echo "[MISSING] Ollama"

    curl -fsSL https://ollama.com/install.sh | sh
fi

echo "[OK] Ollama"

# ==================================================
# INICIA OLLAMA
# ==================================================

if ! ss -ltn | grep -q ":11434"; then

    echo "Iniciando Ollama..."

    nohup ollama serve > ollama.log 2>&1 &
    sleep 10

else

    echo "[OK] Ollama já está rodando."

fi

# ==================================================
# MODELO IA
# ==================================================

if ! ollama list | grep -i "qwen2.5vl:3b" >/dev/null; then

    echo "Baixando qwen2.5vl:3b..."
    ollama pull qwen2.5vl:3b

else

    echo "[OK] Modelo qwen2.5vl:3b encontrado"

fi

# ==================================================
# SCHEMA.SQL
# ==================================================

SCHEMA_FILE="data/schema.sql"

if [ -f "$SCHEMA_FILE" ]; then

    echo "Verificando schema..."

    if ! PGPASSWORD=root psql \
        -h localhost \
        -U postgres \
        -d postgres \
        -c "SELECT 1 FROM estabelecimentos LIMIT 1;" \
        >/dev/null 2>&1; then

        echo "Aplicando schema..."

        PGPASSWORD=root psql \
            -h localhost \
            -U postgres \
            -d postgres \
            -f "$SCHEMA_FILE"

    else

        echo "[OK] Schema já existe"

    fi

else

    echo "[AVISO] data/schema.sql não encontrado"

fi

# ==================================================
# SCRIPT EXTRA SQL
# ==================================================

EXTRA_SQL="data/add_establishment_image_url.sql"

if [ -f "$EXTRA_SQL" ]; then

    echo "Aplicando add_establishment_image_url.sql..."

    PGPASSWORD=root psql \
        -h localhost \
        -U postgres \
        -d postgres \
        -f "$EXTRA_SQL"

fi

# ==================================================
# BACKEND
# ==================================================

if [ ! -f "backend/mvnw" ]; then
    echo "[ERRO] backend/mvnw não encontrado"
    exit 1
fi

chmod +x backend/mvnw

echo
echo "Iniciando Backend..."

(
    cd backend

    ./mvnw spring-boot:run

) > backend.log 2>&1 &

sleep 15

# ==================================================
# FRONTEND
# ==================================================

if [ ! -f "frontend/senac-nearby/package.json" ]; then
    echo "[ERRO] frontend/senac-nearby/package.json não encontrado"
    exit 1
fi

echo
echo "Iniciando Frontend..."

(
    cd frontend/senac-nearby

    npm install

    npx expo start --clear

) > frontend.log 2>&1 &

# ==================================================
# FINAL
# ==================================================

echo
echo "========================================="
echo "AMBIENTE INICIADO"
echo "========================================="
echo
echo "Swagger:"
echo "http://localhost:8080/swagger-ui.html"
echo
echo "Ollama:"
echo "http://localhost:11434"
echo
echo "Logs:"
echo "backend.log"
echo "frontend.log"
echo "ollama.log"
echo