# RajMatrix.Tech - Complete Folder Structure

```
rajmatrix-tech/
├── .env.example                     # Template for environment variables
├── .env.local                       # ⚠️ NEVER COMMIT (contains real keys)
├── .gitignore
├── SETUP_CHECKLIST.md               # Full production checklist
├── PROJECT_STRUCTURE.md             # This file
├── README.md                        # Comprehensive docs + setup
├── next.config.ts
├── package.json
├── tsconfig.json
├── tailwind.config.ts (auto)
├── postcss.config.mjs
├── eslint.config.mjs

├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx                   # Root layout (shared)
│   ├── page.tsx                     # Landing page (PUBLIC)
│   │
│   ├── (public)/                    # Public marketing pages (no auth)
│   │   ├── layout.tsx
│   │   ├── courses/
│   │   │   ├── page.tsx             # Browse all courses
│   │   │   └── [slug]/page.tsx      # Public course detail
│   │   ├── store/
│   │   │   ├── page.tsx             # PDF Store
│   │   │   └── [slug]/page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   └── login/
│   │       └── page.tsx             # Public login + register
│   │
│   ├── (user)/                      # Authenticated user routes
│   │   ├── layout.tsx               # User layout with dashboard nav
│   │   └── dashboard/
│   │       ├── page.tsx             # Main dashboard
│   │       ├── courses/
│   │       │   └── page.tsx         # My Enrolled Courses
│   │       ├── pdfs/
│   │       │   └── page.tsx         # My PDFs
│   │       ├── progress/
│   │       │   └── page.tsx
│   │       ├── orders/
│   │       │   └── page.tsx         # Order History
│   │       └── profile/
│   │           └── page.tsx
│   │
│   ├── (admin)/                     # Admin-only route group
│   │   ├── layout.tsx
│   │   └── admin/
│   │       ├── page.tsx             # Admin Dashboard
│   │       ├── courses/
│   │       │   └── page.tsx         # Manage Courses + Upload
│   │       ├── pdfs/
│   │       │   └── page.tsx         # Manage PDFs + Upload
│   │       ├── users/
│   │       │   └── page.tsx         # User Management
│   │       ├── orders/
│   │       │   └── page.tsx         # Payment Verification
│   │       └── analytics/
│   │           └── page.tsx
│   │
│   └── api/                         # API Routes (protected)
│       ├── auth/
│       │   ├── register/route.ts
│       │   ├── login/route.ts
│       │   └── logout/route.ts
│       ├── courses/
│       │   ├── route.ts             # GET all / POST (admin)
│       │   └── [id]/
│       │       └── route.ts
│       ├── pdfs/
│       │   └── route.ts
│       ├── payments/
│       │   ├── create-order/route.ts
│       │   └── verify/route.ts
│       ├── progress/
│       │   └── route.ts
│       └── admin/
│           ├── courses/
│           │   └── route.ts
│           ├── pdfs/
│           │   └── route.ts
│           ├── users/
│           │   └── route.ts
│           └── orders/
│               └── route.ts
│
├── components/
│   ├── ui/                          # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── ProgressBar.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── UserNavbar.tsx
│   │   └── AdminSidebar.tsx
│   ├── course/
│   │   ├── CourseCard.tsx
│   │   ├── VideoPlayer.tsx
│   │   └── LessonList.tsx
│   ├── pdf/
│   │   └── PDFCard.tsx
│   └── admin/
│       ├── CourseUploadForm.tsx
│       ├── PDFUploadForm.tsx
│       └── AnalyticsChart.tsx
│
├── lib/
│   ├── db.ts                        # MongoDB connection
│   ├── auth.ts                      # JWT helpers + password hashing
│   ├── razorpay.ts                  # Razorpay client + utils
│   ├── cloudinary.ts                # Cloudinary upload + delete
│   ├── email.ts                     # Nodemailer setup
│   └── utils.ts                     # Helpers + validation
│
├── models/
│   ├── User.ts
│   ├── Course.ts
│   ├── PDF.ts
│   ├── Order.ts
│   └── Progress.ts
│
├── types/
│   └── index.ts                     # Shared TypeScript interfaces
│
├── middleware.ts                    # Auth + route protection middleware
│
├── scripts/
│   └── seed-admin.ts                # One-time admin seeder
│
├── public/
│   ├── images/                      # Static assets
│   └── ...
│
└── README.md
```

## Route Groups Explanation
- `(public)` — Marketing pages, no auth
- `(user)` — Protected user dashboard
- `(admin)` — Hidden admin panel (no public link)

## Key Files (To be implemented after credentials)
- `lib/db.ts` — Mongoose connection
- `middleware.ts` — JWT verification + role checks
- All models use Mongoose
- All payments go through real Razorpay
- All files stored in Cloudinary

**Status**: Project skeleton + structure created. Backend services pending credentials.
