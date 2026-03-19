# Desafio TEC

Script en TypeScript que consulta una API de periodos, genera el rango mensual completo entre dos fechas y muestra:

- Fechas recibidas por la API
- Fechas completas (incluyendo meses que faltaban)

## Para que sirve

Este proyecto sirve para:

- Consumir una API REST con Axios
- Trabajar fechas mensuales en UTC para evitar desfases por zona horaria
- Detectar visualmente periodos faltantes al comparar una serie incompleta con una serie completa

## Tecnologias

- Node.js
- TypeScript
- Axios
- dotenv
- ts-node (Esm loader)

## Requisitos

- Node.js 18 o superior (recomendado)
- npm

## Instalacion

1. Instala dependencias:

```bash
npm install
```

2. Crea el archivo `.env` en la raiz del proyecto con la URL de la API:

```env
API_URL=https://example.com
```

## Uso

Ejecutar en modo desarrollo:

```bash
npm run dev
```

## Notas

- El proyecto usa `type: module` en `package.json`.
- Las fechas se procesan en UTC para mantener consistencia al iterar mes a mes.
- Si no existe `API_URL` en `.env`, la ejecucion fallara al intentar consultar la API.
