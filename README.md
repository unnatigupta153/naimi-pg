# Naimi PG — MERN Website

A full-stack website for **Naimi PG**, a paying-guest accommodation in Goregaon East, Mumbai.

- **Frontend:** React (Vite) + Tailwind CSS — single-page site with anchor navigation (Home, About, Rooms & Pricing, Facilities, Gallery, Nearby, FAQs, Contact).
- **Backend:** Node.js + Express + MongoDB (Mongoose) — serves room data and stores enquiry-form submissions.

## Folder structure
```
naimi-pg/
├── client/     React + Tailwind frontend
└── server/     Express + MongoDB API
```

## 1. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/naimi_pg
CLIENT_ORIGIN=http://localhost:5173
```

Get a free `MONGODB_URI` from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) if you don't already have one (create a cluster → Database Access user → Network Access → allow your IP → "Connect" → "Drivers" for the connection string).

Seed the four room categories, then start the server:
```bash
npm run seed
npm run dev      # starts on http://localhost:5000
```

## 2. Frontend setup

In a new terminal:
```bash
cd client
npm install
npm run dev       # starts on http://localhost:5173
```

The Vite dev server proxies `/api/*` requests to `http://localhost:5000`, so the enquiry form works out of the box in development.

## 3. What's wired up

- **Rooms & Pricing** — currently pulled from static data in `client/src/data.js` (uses the pricing from your requirements doc: Single ₹25,000, Master ₹18,000, Common ₹17,000, Hall ₹14,000). A `GET /api/rooms` endpoint is also live if you'd rather fetch these from MongoDB — swap the import in `Rooms.jsx` for an `axios.get('/api/rooms')` call once you're ready.
- **Contact form** — posts to `POST /api/inquiries`, saved in MongoDB with name, phone, email, room type, message, and timestamp.
- **Call / WhatsApp** — floating buttons and all "Enquire" links go to `+91 8169802662` (call) and `+91 9987515242` (WhatsApp), pre-filled with a message.

## 4. Before going live

- **Photos:** the Gallery section has labeled placeholder tiles — drop real photos into `client/src/assets/gallery/` and swap them in `Gallery.jsx`.
- **Pricing:** your ad and requirements doc had two different sets of numbers (₹13k/16k/18k vs ₹14k/17k/18k + a ₹25k single). The site currently uses the requirements-doc numbers — double check these are current before publishing.
- **Domain & hosting:** frontend can be deployed to Vercel/Netlify, backend to Render/Railway; point `CLIENT_ORIGIN` and the frontend's API base URL at each other's live URLs.
- **SEO:** meta title/description are set in `client/index.html`; add Google Search Console, Analytics, sitemap.xml and robots.txt once the site has a live domain.
- **Legal pages:** Privacy Policy and Terms & Conditions are linked in the footer but not yet written — add real content before launch.

## 5. Production build

```bash
cd client && npm run build     # outputs client/dist
cd server && npm start         # run with a process manager (pm2) in production
```

## 6. Localhost links

- Frontend: http://localhost:5173
- Backend health check: http://localhost:5000/api/health
- Rooms API: http://localhost:5000/api/rooms

Start both services locally before opening these links:

```bash
# Terminal 1
cd client && npm run dev

# Terminal 2
cd server && npm run dev
```
