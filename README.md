# GEE Dashboard - Frontend

Este projeto é a interface web do GEE Dashboard. Ele permite a visualização, cadastro, listagem e exclusão de dados de emissões por instalação, se comunicando com a API Flask via JavaScript.

## 🌐 Tecnologias Utilizadas
- HTML5
- CSS3
- JavaScript puro (sem frameworks)
- Integração com API externa (Climate TRACE)

## Funcionalidades
### Visualização e listagem de instalações
- Botão que carrega dinamicamente os dados salvos na base.

### Cadastro de novas instalações
- Formulário para inserir dados como Ano, Bacia, Emissões, etc.
- Envio via `fetch()` para API Flask.

### Busca por ID de instalações
### Exclusão por ID de instalações
### Comparação com emissões nacionais (NOVO)
- Utiliza a API [Climate TRACE](https://climatetrace.org/) para obter os dados de emissões totais do país (por padrão, o Brasil - ISO3: BRA).

Exemplo do botão em ação:

![Comparação  de emissões com Climate TRACE](botão_comparar.png)


## 📦 Como Executar

### Execute localmente:
Abra o arquivo home.html, clicando com o botão direito do mouse e abra no navegador a sua escolha.

Certifique-se de que o backend esteja rodando em http://127.0.0.1:5000 para o frontend se comunicar corretamente com a API.

Atenção: O frontend acessa a API externa `https://api.climatetrace.org/v6/...` diretamente pelo navegador. Portanto, é necessário estar com acesso à internet para que a comparação de emissões funcione corretamente.

## Estrutura
### home.html: página principal

![Página inicial](image.png)

### style.css: estilos visuais

![CSS](image-1.png)

### script.js: lógica de interação com a API interna

![JS](image-2.png)

### climate.js: lógica de interação com a API externa

![JS](climate_js.PNG)

## Pre-Requisitos
Navegador moderno (Chrome, Edge, Firefox)

Backend em Flask rodando localmente

### 1. Clone o repositório
```bash
git clone <URL-do-repositório>
cd meu_app_front
