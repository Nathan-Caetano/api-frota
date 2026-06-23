# 🚗 API de Veículos

API REST desenvolvida com Node.js, Express, TypeScript, Sequelize e MySQL para gerenciamento de veículos.

## Tecnologias Utilizadas

* Node.js
* TypeScript
* Express
* Sequelize
* MySQL
* Dotenv

---

## Funcionalidades

* Cadastrar veículos
* Listar veículos cadastrados
* Validação de campos obrigatórios
* Verificação de placas duplicadas
* Integração com banco de dados MySQL

---

## Instalação

### Clone o projeto

```bash
git clone <url-do-repositorio>
cd nome-do-projeto
```

### Instale as dependências

```bash
npm install
```

### Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=veiculos
DB_USER=root
DB_PASSWORD=sua_senha
```

### Execute o projeto

Modo desenvolvimento:

```bash
npm run dev
```

Modo produção:

```bash
npm run build
npm start
```

---

## Endpoints

### Verificar API

#### GET /

Retorna uma mensagem indicando que a API está funcionando.

**Resposta**

```json
{
  "message": "API funcionando 🚀"
}
```

---

### Listar Veículos

#### GET /veiculos

Retorna todos os veículos cadastrados.

**Resposta**

```json
[
  {
    "id": 1,
    "placa": "ABC1D23",
    "modelo": "Honda Civic",
    "ano": 2022,
    "cor": "Prata",
    "preco": 125000,
    "linkImagem": "https://exemplo.com/imagem.jpg"
  }
]
```

---

### Cadastrar Veículo

#### POST /veiculos

**Body**

```json
{
  "placa": "ABC1D23",
  "modelo": "Honda Civic",
  "ano": 2022,
  "cor": "Prata",
  "preco": 125000,
  "linkImagem": "https://exemplo.com/imagem.jpg"
}
```

**Resposta de Sucesso**

```json
{
  "mensagem": "Veículo inserido com sucesso",
  "veiculo": {
    "id": 1,
    "placa": "ABC1D23",
    "modelo": "Honda Civic",
    "ano": 2022,
    "cor": "Prata",
    "preco": 125000,
    "linkImagem": "https://exemplo.com/imagem.jpg"
  }
}
```

---

## Tratamento de Erros

### Campos obrigatórios não informados

```json
{
  "mensagem": "Preencha todos os campos obrigatórios"
}
```

### Placa já cadastrada

```json
{
  "mensagem": "Já existe um veículo cadastrado com esta placa"
}
```

### Erro interno

```json
{
  "mensagem": "Erro ao cadastrar veículo"
}
```

---

## Estrutura do Projeto

```text
src/
├── config/
│   └── database/
├── models/
│   └── veiculo.ts
├── app.ts
└── server.ts
```

---

## Autor

Desenvolvido por Nathan Caetano.
