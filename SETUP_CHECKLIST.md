# RajMatrix.Tech - Complete Production Setup Checklist

## Project Overview
[RajMatrix.Tech](https://RajMatrix.Tech) - Full-stack Educational Platform
Built with Next.js 15+ (16), TypeScript, Tailwind CSS, MongoDB Atlas, Razorpay, Cloudinary, JWT

**CRITICAL RULE**: Do NOT implement any payment, database, email, cloud storage, or authentication services until ALL required credentials are provided by the user.

---

## PHASE 1: INITIAL SETUP (COMPLETE BEFORE CREDENTIALS)

### 1. Project Initialization
- [x] Next.js 16+ project created
- [x] TypeScript configured
- [x] Tailwind CSS 4 configured
- [x] ESLint configured
- [x] Project renamed to RajMatrix.Tech

### 2. Environment & Configuration Files
- [ ] `.env.example` created (see below)
- [ ] `.env.local` created (from .env.example - DO NOT COMMIT)
- [ ] `next.config.ts` updated for production
- [ ] `tsconfig.json` verified

### 3. Dependencies Installation (Post-Credentials)
Install these **ONLY AFTER** all credentials are provided:

#### Core
- next@16
- react@19
- react-dom@19
- typescript
- tailwindcss@4

#### Database & Auth
- mongoose
- bcryptjs
- jsonwebtoken
- @types/jsonwebtoken
- @types/bcryptjs

#### Payment
- razorpay (server + client SDK)

#### File Storage
- cloudinary

#### Email
- nodemailer
- @types/nodemailer

#### UI & UX
- lucide-react (icons)
- framer-motion (subtle animations)
- react-hot-toast (notifications)
- date-fns (dates)
- recharts (analytics charts - admin only)

#### Forms & Validation
- react-hook-form
- zod
- @hookform/resolvers

#### Security & Utils
- zod (validation)
- crypto (Node built-in)

#### Admin / Dashboard
- (No external heavy libs - keep light)

---

## PHASE 2: CREDENTIAL COLLECTION (DO NOT PROCEED WITHOUT THESE)

### Required Credentials (List them exactly as requested):

1. **MongoDB Atlas**
   - `MONGODB_URI` (Full connection string with username/password)

2. **Razorpay**
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`

3. **Cloudinary**
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

4. **JWT**
   - `JWT_SECRET` (Strong random 32+ char string)

5. **Email Service (SMTP)**
   - `SMTP_HOST`
   - `SMTP_PORT` (usually 587 or 465)
   - `SMTP_USER`
   - `SMTP_PASS`
   - `EMAIL_FROM`

6. **Admin Account**
   - `ADMIN_NAME`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD` (will be hashed)

---

## PHASE 3: POST-CREDENTIAL IMPLEMENTATION PLAN (DO NOT START YET)

### 3.1 Project Structure (To be created later)
```
app/
├── (public)/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── courses/
│   ├── store/
│   ├── about/
│   ├── blog/
│   ├── contact/
│   └── login/
├── (user)/
│   └── dashboard/
├── (admin)/
│   └── admin/
├── api/
│   ├── auth/
│   ├── courses/
│   ├── pdfs/
│   ├── payments/
│   ├── progress/
│   └── admin/
├── lib/
│   ├── db.ts
│   ├── auth.ts
│   ├── razorpay.ts
│   ├── cloudinary.ts
│   └── email.ts
├── models/
│   ├── User.ts
│   ├── Course.ts
│   ├── PDF.ts
│   ├── Order.ts
│   └── Progress.ts
├── components/
│   ├── ui/
│   ├── layout/
│   ├── course/
│   └── admin/
└── types/
```

### 3.2 Core Features To Implement (After Credentials)
- Public site: Landing, Courses, PDF Store, Blog, Contact
- Auth: Register/Login with JWT (httpOnly cookies)
- Dashboard: User purchases, progress, orders
- Admin panel: /admin/login (hidden)
- Razorpay integration (real orders + verification)
- Cloudinary for videos, thumbnails, PDFs
- Progress tracking with MongoDB
- Secure content delivery (signed URLs where possible)
- Email notifications (purchase confirmations, announcements)
- Production security: Rate limiting, validation, etc.

### 3.3 Production Readiness Checklist (Later)
- [ ] Input sanitization + Zod schemas everywhere
- [ ] JWT + password hashing (bcrypt)
- [ ] Rate limiting (middleware)
- [ ] CSRF protection (Next.js built-in + tokens)
- [ ] XSS prevention (React escapes)
- [ ] Secure headers (next.config)
- [ ] HTTPS only
- [ ] Proper error handling + logging
- [ ] Environment variable validation at startup
- [ ] Admin route protection middleware
- [ ] Content access control (enrollment checks)

---

## PHASE 4: DEPLOYMENT & TESTING (LATER)

### Deployment Steps (Vercel)
1. Connect GitHub repo to Vercel
2. Add ALL env vars from `.env.example` (filled)
3. Deploy
4. Configure MongoDB Atlas IP whitelist (Vercel IPs)
5. Configure Razorpay webhooks (optional for now, but production)
6. Configure Cloudinary CORS if needed
7. Set up custom domain: rajmatrix.tech

### Testing Requirements
- Test full purchase flow (Razorpay test mode)
- Test course enrollment + video access
- Test PDF download permissions
- Test progress sync
- Test admin-only routes
- Test email delivery
- Mobile responsiveness audit
- Payment failure handling

---

## IMPORTANT NOTES

- **NEVER** commit `.env.local` or real secrets
- All credentials will be asked **once** before any DB, payment or auth code is written
- The platform must use **real services only** - no mocks
- Admin panel must be hidden: `/admin/login` with special route protection
- All data must persist in MongoDB Atlas
- Content must be served securely from Cloudinary

---

**NEXT STEP**: Provide ALL the required credentials listed in PHASE 2 above.

Once you provide them, I will:
- Update .env.local
- Begin building the full production platform
- Create all models, API routes, pages, etc.

Ready when you are.