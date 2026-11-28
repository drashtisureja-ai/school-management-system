# Backend deployment (Render)

1. Create a MongoDB Atlas database and copy its connection string.
2. Create a Render **Web Service** from this repository.
3. Set the service Root Directory to `MERN-School-Management-System/backend`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `MONGO_URL`: your MongoDB Atlas connection string
   - `SECRET_KEY`: a long random secret
   - `FRONTEND_URL`: `https://ds-ds6-bf16.vercel.app` (or your actual Vercel production domain)
7. Deploy and open `/health`. It should return HTTP 200 and `database: connected`.

## Connect the unchanged React frontend

In Vercel Project Settings -> Environment Variables, set:
`REACT_APP_BASE_URL` = your deployed Render service URL (for example `https://your-service.onrender.com`).

Then redeploy the Vercel frontend. This is a deployment environment setting; no frontend source/UI files are changed in this ZIP.

Never commit real `.env` files or database credentials.
