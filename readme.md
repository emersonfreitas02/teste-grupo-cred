# API - Teste Técnico

## Pré-requisitos

Antes de executar o projeto, certifique-se de que os seguintes itens estão instalados na máquina:

- Node.js
- MySQL

Para verificar se o Node.js está instalado, execute:

```bash
node -v

Instalação das dependências

Após clonar o projeto, acesse a pasta raiz e execute:

npm install

Esse comando irá instalar todas as dependências necessárias para executar a aplicação.

Configuração do banco de dados
Certifique-se de que o MySQL esteja em execução.
Crie o banco de dados.
Execute os scripts SQL localizados na pasta:
script_tables

Esses scripts irão criar as tabelas utilizadas pela aplicação.

Configuração do arquivo .env

Crie um arquivo .env na raiz do projeto contendo as informações do banco de dados e a chave JWT.

Exemplo:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=teste_tecnico_grupo_cred
DB_PORT=3306

JWT_SECRET=sua_chave_secreta
Executando o projeto

Após concluir as etapas anteriores, execute um dos comandos abaixo:

Ambiente de desenvolvimento
npm run dev
Ambiente padrão
npm start
Documentação da API

Com o servidor em execução, acesse a documentação Swagger através do link:

http://localhost:3000/api-docs
Tecnologias utilizadas
Node.js
Express
MySQL
Knex.js
JWT Authentication
Swagger
bcrypt
Observações
Verifique se as configurações do banco de dados no arquivo .env estão corretas antes de iniciar a aplicação.
Para acessar rotas protegidas, utilize o endpoint de login para gerar um token JWT e clique em Authorize no Swagger.