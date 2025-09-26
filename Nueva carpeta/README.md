
# Tienda Anónima - Proyecto (skeleton)

Este es un proyecto **Next.js** de ejemplo para una tienda anónima con:
- Registro anónimo (nickname + email)
- Catálogo de productos
- Chatbot básico que puede leerse del catálogo
- Panel de administradores (login + dashboard)
- APIs (register, feedback, products, orders, admin/login)
- Prisma (SQLite por defecto) como ejemplo

## Cómo usar (local)
1. Instala dependencias:
   ```
   npm install
   ```
2. Inicializa Prisma y la DB (SQLite):
   ```
   npx prisma generate
   npx prisma migrate dev --name init
   ```
3. Copia `.env.example` a `.env` y configura variables.
4. Levanta el servidor:
   ```
   npm run dev
   ```
5. Abre http://localhost:3000

## Estructura
- pages/: páginas públicas y admin
- pages/api/: rutas API
- lib/: utilidades (prisma, mailer, auth, chatbot)
- prisma/schema.prisma: modelo de datos

> Nota: Este es un esqueleto pensado para pruebas y despliegue en Vercel. Revisa y ajusta seguridad y cumplimiento legal antes de producción.
