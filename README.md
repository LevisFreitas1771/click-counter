# Contador de Cliques - React Native + Expo + JSON Server

Este é um projeto simples de **contador de cliques** feito com **React Native (Expo)** e **JSON Server**.  
Ele registra cada clique com **data/hora**, exibe os registros em uma tabela e permite **limpar o histórico**.

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) instalado  
- [Expo CLI](https://docs.expo.dev/) (via `npx expo`)  
- Dependências do projeto já instaladas (`npm install`)

---

## Configuração

No arquivo [`constants/server.ts`](constants/server.ts), altere a variável `SERVER_URL` para o **IP da sua máquina**.  

```ts
// constants/server.ts
export const SERVER_URL = "http://192.168.X.XXX:3001";
