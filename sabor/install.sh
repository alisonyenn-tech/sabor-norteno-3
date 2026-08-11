#!/usr/bin/env bash
set -e
GREEN='\033[0;32m'; AMBER='\033[0;33m'; NC='\033[0m'
echo ""
echo -e "${AMBER}╔══════════════════════════════════════════╗${NC}"
echo -e "${AMBER}║  🍽  El Sabor NORTEÑO v2 — Instalador   ║${NC}"
echo -e "${AMBER}╚══════════════════════════════════════════╝${NC}"
echo ""
if ! command -v node &>/dev/null; then echo "❌ Instala Node.js 18+ desde https://nodejs.org"; exit 1; fi
echo -e "${GREEN}✔  Node.js $(node -v) detectado${NC}"
echo ""
echo -e "${AMBER}▶  Instalando backend...${NC}"
cd backend && npm install && cd ..
echo -e "${GREEN}✔  Backend listo${NC}"
echo ""
echo -e "${AMBER}▶  Instalando frontend...${NC}"
cd frontend && npm install && cd ..
echo -e "${GREEN}✔  Frontend listo (Bootstrap + React instalados)${NC}"
echo ""
echo -e "${GREEN}╔══════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║  ✅  ¡Instalación completa!                      ║${NC}"
echo -e "${GREEN}╚══════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "  1. Ejecuta ${GREEN}backend/config/database.sql${NC} en MySQL Workbench"
echo -e "  2. Edita ${GREEN}backend/.env${NC} con tu contraseña de MySQL"
echo -e "  3. Terminal 1: ${GREEN}cd backend && npm run dev${NC}"
echo -e "  4. Terminal 2: ${GREEN}cd frontend && npm start${NC}"
echo ""
echo -e "  App en: ${GREEN}http://localhost:3000${NC}"
echo ""
