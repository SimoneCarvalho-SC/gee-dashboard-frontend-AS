# GEE Dashboard - Frontend

Este projeto é a interface web do GEE Dashboard. Ele permite a visualização, cadastro, listagem e exclusão de dados de emissões por instalação, se comunicando com a API Flask via JavaScript.

Além das funcionalidades de CRUD integradas ao backend Flask, o frontend também consome uma **API externa (Climate TRACE)** para consulta de emissões por país, possibilitando a comparação com as emissões das instalações e contabilizando o percentual do país que é referente aquela instalação específica que está sendo comparada.

## 🌐 Tecnologias Utilizadas
- HTML5
- CSS3
- JavaScript puro (sem frameworks)
- servido via **Nginx** em container Docker.

## Funcionalidades
### Visualização e listagem de instalações
- Botão que carrega dinamicamente os dados salvos na base.

### Cadastro de novas instalações
- Formulário para inserir dados como Ano, Bacia, Emissões, etc.
- Envio via `fetch()` para API Flask.

### Busca por ID de instalações
### Exclusão por ID de instalações
### Comparação com emissões nacionais
- Utiliza a API [Climate TRACE](https://climatetrace.org/) para obter os dados de emissões totais do país (por padrão, o Brasil - ISO3: BRA).

- Endpoint utilizado:

/v6/country/emissions

Exemplo do botão em ação:

![Comparação  de emissões com Climate TRACE](homehtml/botao_comparar.PNGbotão_comparar.png)

## Esquemático Arquitetura e estratégia de comunicação implementada

![Arquitetura do MVP GEE](homehtml/arq_software.PNG)

## 📦 Como Executar

### Execute localmente:
Abra o arquivo home.html, clicando com o botão direito do mouse e abra no navegador a sua escolha.

Certifique-se de que o backend esteja rodando em http://127.0.0.1:5000 para o frontend se comunicar corretamente com a API.

Atenção: O frontend acessa a API externa `https://api.climatetrace.org/v6/...` diretamente pelo navegador. Portanto, é necessário estar com acesso à internet para que a comparação de emissões funcione corretamente.

---

### Execute através do Docker:

## ▶️ Executar SOMENTE o frontend via Docker

### 1) Na pasta do frontend (meu_app_front) Build da imagem
docker build -t gee_frontend .

### 2) Subir o container (expondo a porta 8080)
docker run --name gee_frontend -p 8080:80 gee_frontend

### 3) Acessar no navegador

http://localhost:8080

# Atenção: O frontend acessa a API externa `https://api.climatetrace.org/v6/...` diretamente pelo navegador. Portanto, é necessário estar com acesso à internet para que a comparação de emissões funcione corretamente.

## ▶️ Executar o sistema COMPLETO (frontend + backend) via Docker Compose

### Importante: conforme orientação da disciplina, o arquivo docker-compose.yml está localizado neste diretório (meu_app_front).

### 1) Na pasta do frontend (meu_app_front) Subir os containers com Docker Compose
docker compose up --build

### 2) Acessar no navegador

#### Frontend:

http://localhost:8080

#### Backend:

http://localhost:5000

#### Swagger (API):

http://localhost:5000/apidocs

# Atenção: O frontend acessa a API externa `https://api.climatetrace.org/v6/...` diretamente pelo navegador. Portanto, é necessário estar com acesso à internet para que a comparação de emissões funcione corretamente.

---

## Estrutura
### home.html: página principal

![Página inicial](homehtml/image.png)

### style.css: estilos visuais

![CSS](homehtml/image-1.png)

### script.js: lógica de interação com a API interna

![JS](homehtml/image-2.png)

### climate.js: lógica de interação com a API externa

![JS](homehtml/climate_js.PNG)

## Pre-Requisitos
Navegador moderno (Chrome, Edge, Firefox)

Backend em Flask rodando localmente

### 1. Clone o repositório
```bash
git clone <URL-do-repositório>
cd meu_app_front

