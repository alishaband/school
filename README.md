# SchoolScout Mumbai

A full-stack school discovery platform for 20 Mumbai schools, including day, boarding and online options.

## Stack

- React 19, TypeScript, Vite, Tailwind CSS
- Node.js, Express 5, TypeScript
- MongoDB and Mongoose
- JWT authentication
- REST APIs
- Python, FastAPI, scikit-learn TF-IDF recommendations
- Razorpay payment gateway
- Docker Compose and Nginx deployment
- Git/GitHub workflow

## Local setup

1. Copy `.env.example` to `.env` and set secure secrets and Razorpay credentials.
2. Install dependencies: `npm.cmd install`
3. Install Python dependencies: `python -m pip install -r ml-service/requirements.txt`
4. Start MongoDB locally or with `docker compose up mongo`.
5. Seed schools: `npm.cmd run seed -w backend`
6. Start all services: `npm.cmd run dev`

The frontend runs at `http://localhost:5173`, API at `http://localhost:5000`, and ML service at `http://localhost:8000`.

## Commands

- `npm.cmd run build` - build frontend and API
- `npm.cmd test` - run API tests
- `npm.cmd run lint` - lint frontend and API
- `npm.cmd run seed -w backend` - seed 20 schools
- `docker compose up --build` - run the complete stack

## Production

Set `JWT_SECRET`, `MONGODB_URI`, `RAZORPAY_KEY_ID`, and `RAZORPAY_KEY_SECRET` in the deployment environment. Use HTTPS and a managed MongoDB instance. The frontend is served by Nginx and proxies `/api` to Express.

## Vercel deployment

The repository includes a Vercel serverless entry point for Express and Vite SPA rewrites. Configure these project environment variables in Vercel:

- `MONGODB_URI`
- `JWT_SECRET`
- `CLIENT_URL` (the deployed Vercel URL)
- `ML_SERVICE_URL` (a separately hosted FastAPI service)
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`

Deploy from the repository root with `npx vercel --prod`.
