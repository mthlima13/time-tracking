# Antime - Time Tracking System

![Dashboard Antime](imgs/Captura%20de%20tela%202026-03-30%20160057.png)

Um sistema simples e poderoso para rastrear o tempo gasto em projetos pessoais, ajudando desenvolvedores e freelancers a entenderem sua produtividade e cumprirem seus prazos. Mantenha o foco absoluto nas suas tarefas com uma interface limpa, minimalista e ferramentas precisas de controle de tempo.

## 🚀 Funcionalidades Principais

- **Gestão de Projetos e Estrutura de Tarefas**: Crie projetos com cores customizadas, divida-os em tarefas específicas com estimativas de tempo e defina prioridades.
- **Timer Integrado e Persistente**: Inicie e pause sessões de trabalho diretamente nas tarefas. O "Timer Flutuante" permite navegar pelo app sem perder o rastreamento, persistindo os dados mesmo ao recarregar a página.
- **Dashboard de Produtividade**: Acompanhe o progresso com barras comparativas entre "Tempo Estimado vs Tempo Real", avalie o progresso total e explore relatórios detalhados com insights de produtividade semanais e diários.
- **Sessões e Notas**: Ao finalizar um bloco de tempo, adicione notas rápidas de progresso para documentar exatamente o que foi feito.

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando tecnologias modernas para garantir alta performance e um desenvolvimento ágil.

### Frontend
- **React.js 19**
- **Vite** (Build Tooling)
- **Tailwind CSS v3** (Estilização Modular e Utilitária)
- **Lucide React** (Ícones)
- **Date-Fns** (Manipulação de Datas)
- **Design System Glassmorphism**: Interface translúcida e minimalista em tons `slate` e `primary blue`.

### Backend
- **Java 21**
- **Spring Boot 3.4.x**
- **Spring Web** (API RESTful)
- **Spring Data MongoDB**
- **Lombok** (Redução de boilerplate)
- **Validation**

### Banco de Dados
- **MongoDB** (NoSQL Document Database)

## 📦 Estrutura do Projeto

O repositório está dividido em dois blocos principais:

- `/frontend`: Aplicação Web SPA (Single Page Application) em React Vite.
- `/backend`: Servidor API em Java com Spring Boot.
- `/docs`: Documentação completa de Produto, Ideias e Setup.

## ⚙️ Como Executar

### Pré-requisitos
- Node.js e NPM
- Java 21+ (JDK)
- Maven
- MongoDB rodando local ou remotamente

### Rodando o Backend

1. Navegue para a pasta do backend:
```bash
cd backend
```
2. Instale as dependências:
```bash
./mvnw clean install -DskipTests
```
3. Inicie o servidor:
```bash
./mvnw spring-boot:run
```
A API estará rodando por padrão em `http://localhost:8080`.

### Rodando o Frontend

1. Navegue para a pasta do frontend:
```bash
cd frontend
```
2. Instale as dependências:
```bash
npm install
```
3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```
A aplicação estará acessível na porta padrão do Vite (geralmente `http://localhost:5173` ou `5174`).

---

**Licença**: Uso Livre / Personal Project
