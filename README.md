# 📄 Text Summarizer API

API RESTful para sumarização de textos com inteligência artificial, construída com **Node.js**, **Express**, **Zod** e **Gemini 2.5 Flash**.

---

## 🛠️ Tecnologias

| Tecnologia | Finalidade |
|---|---|
| Node.js | Runtime JavaScript |
| Express | Servidor HTTP |
| Zod | Validação de entrada |
| Dotenv | Variáveis de ambiente |
| Gemini 2.5 Flash | Modelo de IA para sumarização |

---

## 📁 Estrutura do projeto

```
text-summarizer-api/
├── src/
│   ├── controllers/
│   │   └── summarize.controller.js   # Lógica da requisição
│   ├── middlewares/
│   │   └── errorHandler.js           # Tratamento global de erros
│   ├── routes/
│   │   └── summarize.routes.js       # Definição de rotas
│   ├── schemas/
│   │   └── summarize.schema.js       # Validação com Zod
│   ├── services/
│   │   └── gemini.service.js         # Integração com Gemini API
│   ├── app.js                        # Configuração do Express
│   └── server.js                     # Entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Instalação

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- Chave de API do [Google AI Studio](https://aistudio.google.com/app/apikey)

### Passo a passo

**1. Clone o repositório**
```bash
git clone https://github.com/seu-usuario/text-summarizer-api.git
cd text-summarizer-api
```

**2. Instale as dependências**
```bash
npm install
```

**3. Configure as variáveis de ambiente**
```bash
cp .env.example .env
```

Abra o arquivo `.env` e preencha com sua chave:
```env
PORT=3000
GEMINI_API_KEY=sua_chave_aqui
```

> 💡 Obtenha sua chave gratuitamente em [aistudio.google.com](https://aistudio.google.com/app/apikey)

---

## ▶️ Execução

**Modo desenvolvimento** (reinicia automaticamente ao salvar):
```bash
npm run dev
```

**Modo produção:**
```bash
npm start
```

O servidor estará disponível em `http://localhost:3000`.

---

## 📡 Endpoints

### `POST /api/summarize`

Sumariza um texto usando Gemini AI.

**Request Body:**
```json
{
  "text": "Texto longo que será resumido...",
  "maxSentences": 3
}
```

**Regras de validação:**

| Campo | Tipo | Obrigatório | Regras |
|---|---|---|---|
| `text` | string | ✅ Sim | Mínimo de 50 caracteres |
| `maxSentences` | number | ❌ Não | Inteiro entre 1 e 5. Padrão: `3` |

**Response `200 OK`:**
```json
{
  "summary": "Resumo gerado pela IA.",
  "meta": {
    "maxSentences": 3,
    "model": "gemini",
    "characters": 1200
  }
}
```

**Response `422 Unprocessable Entity`** (validação):
```json
{
  "error": "Dados de entrada inválidos.",
  "details": [
    {
      "field": "text",
      "message": "O campo 'text' deve ter no mínimo 50 caracteres."
    }
  ]
}
```

**Response `500 Internal Server Error`:**
```json
{
  "error": "Erro interno do servidor.",
  "message": "Descrição do erro."
}
```

---

### `GET /health`

Verifica se o servidor está no ar.

**Response `200 OK`:**
```json
{
  "status": "ok",
  "timestamp": "2026-03-30T00:00:00.000Z"
}
```

---

## 🧪 Como testar

### Opção 1 — Postman

1. Abra o Postman e clique em **New → HTTP Request**
2. Selecione o método **POST**
3. Digite a URL: `http://localhost:3000/api/summarize`
4. Vá na aba **Body → raw → JSON**
5. Cole o JSON abaixo e clique em **Send**

```json
{
  "text": "A inteligência artificial está transformando diversas áreas da sociedade moderna, desde a medicina até a educação. Sistemas baseados em aprendizado de máquina são capazes de diagnosticar doenças, traduzir idiomas e até criar obras de arte. Com o avanço dos modelos de linguagem, cada vez mais tarefas cognitivas podem ser automatizadas, gerando debates sobre o futuro do trabalho humano.",
  "maxSentences": 2
}
```

---

### Opção 2 — Thunder Client (VS Code)

1. Instale a extensão **Thunder Client** no VS Code
2. Clique no ícone de raio na barra lateral
3. Clique em **New Request**
4. Configure igual ao Postman acima

---

### Opção 3 — curl (terminal)

**Windows PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/summarize" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"text": "A inteligência artificial está transformando diversas áreas da sociedade moderna, desde a medicina até a educação. Sistemas baseados em aprendizado de máquina são capazes de diagnosticar doenças, traduzir idiomas e até criar obras de arte. Com o avanço dos modelos de linguagem, cada vez mais tarefas cognitivas podem ser automatizadas.", "maxSentences": 2}'
```

**Linux / macOS:**
```bash
curl -X POST http://localhost:3000/api/summarize \
  -H "Content-Type: application/json" \
  -d '{"text": "A inteligência artificial está transformando diversas áreas da sociedade moderna, desde a medicina até a educação. Sistemas baseados em aprendizado de máquina são capazes de diagnosticar doenças, traduzir idiomas e até criar obras de arte. Com o avanço dos modelos de linguagem, cada vez mais tarefas cognitivas podem ser automatizadas.", "maxSentences": 2}'
```

---

### Testando erros de validação

**Texto muito curto** → Retorna `422`:
```json
{
  "text": "Texto curto.",
  "maxSentences": 2
}
```

**`maxSentences` fora do range** → Retorna `422`:
```json
{
  "text": "A inteligência artificial está transformando diversas áreas da sociedade moderna...",
  "maxSentences": 10
}
```

**Sem o campo `text`** → Retorna `422`:
```json
{
  "maxSentences": 2
}
```

---

## 🔒 Segurança

- O arquivo `.env` está listado no `.gitignore` e **nunca deve ser commitado**
- Use o `.env.example` como referência para outros desenvolvedores
- Nunca exponha sua `GEMINI_API_KEY` em repositórios públicos

---

## 📝 Licença

ISC