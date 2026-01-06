<!-- create Folder ad init package -->

mkdir backend
cd backend
npm init -y

<!-- add modules -->

npm install fastify fastify-swagger fastify-swagger-ui mongoose zod dotenv
npm install -D typescript ts-node-dev @types/node jest supertest @types/jest
npm uninstall fastify-swagger fastify-swagger-ui
npm install zod-to-json-schema
npm uninstall zod
npm install zod@3.22.4
npm install zod-to-json-schema

npx ts-node-dev src/server.ts

http://localhost:4000/docs
