# 1. define imagem de origem base (pega img crua e cria nova img)
FROM node:24-alpine

# 2. define o diretório de trabalho interno do container (pasta dentro do Linux)
WORKDIR /app

# 3. executa instalação do pnpm globalmente para gerenciar dependências
RUN npm install -g pnpm@11.20

# 4. desativa restrição específica do pnpm versão 11.20 que trava sub-dependências desatualizadas
RUN echo "strictDepBuilds: false" > pnpm-workspace.yaml

# 5. copia apenas o manifesto de dependências (package.json) para a raiz
COPY package.json ./

# 6. instala as dependências do projeto
RUN pnpm install 

# 7. copia todo o restante do código (da raiz do repositório para a raiz do container)
COPY . .

# 8. expõe a porta do node (permite visualizar no Windows)
EXPOSE 3000

# 9. comando que inicializa a aplicação
CMD ["pnpm", "dev"]