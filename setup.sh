#!/bin/bash

echo "🎹 Victoria Scioli Academy - Setup Script"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Backend setup
echo -e "${YELLOW}📦 Configurando Backend...${NC}"
cd backend

if [ ! -f .env ]; then
    cp .env.example .env
    echo -e "${GREEN}✓ Archivo .env creado${NC}"
    echo -e "${YELLOW}⚠️  Por favor, edita backend/.env con tus credenciales de base de datos${NC}"
else
    echo -e "${YELLOW}⚠️  .env ya existe, omitiendo...${NC}"
fi

echo -e "${YELLOW}📦 Instalando dependencias del backend...${NC}"
npm install

echo -e "${YELLOW}🔧 Generando cliente de Prisma...${NC}"
npx prisma generate

echo ""
echo -e "${GREEN}✓ Backend configurado${NC}"
echo ""

# Frontend setup
echo -e "${YELLOW}📦 Configurando Frontend...${NC}"
cd ../frontend

if [ ! -f .env.local ]; then
    cp .env.example .env.local
    echo -e "${GREEN}✓ Archivo .env.local creado${NC}"
    echo -e "${YELLOW}⚠️  Por favor, edita frontend/.env.local si es necesario${NC}"
else
    echo -e "${YELLOW}⚠️  .env.local ya existe, omitiendo...${NC}"
fi

echo -e "${YELLOW}📦 Instalando dependencias del frontend...${NC}"
npm install

echo ""
echo -e "${GREEN}✓ Frontend configurado${NC}"
echo ""

# Final instructions
echo "=========================================="
echo -e "${GREEN}✅ Setup completado!${NC}"
echo ""
echo "Próximos pasos:"
echo ""
echo "1. Edita backend/.env con tus credenciales de PostgreSQL"
echo "2. Ejecuta las migraciones de base de datos:"
echo -e "   ${YELLOW}cd backend && npm run prisma:migrate${NC}"
echo ""
echo "3. Inicia el backend:"
echo -e "   ${YELLOW}cd backend && npm run start:dev${NC}"
echo ""
echo "4. En otra terminal, inicia el frontend:"
echo -e "   ${YELLOW}cd frontend && npm run dev${NC}"
echo ""
echo "5. Abre http://localhost:3000 en tu navegador"
echo ""
echo "🎹 ¡Disfruta construyendo Victoria Scioli Academy!"
