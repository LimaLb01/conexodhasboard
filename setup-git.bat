@echo off
echo Iniciando configuração do Git...

REM Remover repositório Git atual se existir
if exist .git (
    echo Removendo repositório Git atual...
    rmdir /s /q .git
)

REM Inicializar novo repositório
echo Inicializando novo repositório Git...
git init

REM Adicionar .gitignore
echo Adicionando .gitignore...
git add .gitignore

REM Fazer primeiro commit
echo Fazendo primeiro commit...
git commit -m "feat: projeto dashboard Next.js inicial"

REM Adicionar todos os arquivos (exceto node_modules)
echo Adicionando arquivos do projeto...
git add .

REM Fazer commit principal
echo Fazendo commit principal...
git commit -m "feat: implementa dashboard completo com páginas de Comercial e Leads

- Dashboard principal com métricas e filtros
- Página Comercial com gráficos e métricas  
- Página Leads do WhatsApp com layout Kanban
- Filtros avançados por data de entrada
- Componentes reutilizáveis
- Design responsivo e UX otimizada"

echo.
echo ✅ Repositório Git configurado com sucesso!
echo.
echo Próximos passos:
echo 1. Crie um repositório no GitHub
echo 2. Execute: git remote add origin https://github.com/SEU_USUARIO/dashboard.git
echo 3. Execute: git push -u origin main
echo.
pause
