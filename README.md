A **multi-tenant SaaS Notes App** built with **Next.js (frontend)**, **Express + Prisma (backend)**, and deployed on **Vercel**.  
It supports role-based access control (Admin, Member), subscription-based limits, and tenant isolation.

---

## 🚀 Features
- Multi-Tenancy: Separate tenants (e.g., Acme, Globex) with strict data isolation
- Authentication & Authorization using **JWT**
  - **Admin**: Invite users, manage subscriptions
  - **Member**: Create, view, edit, delete notes
- Subscription Feature Gating:
  - **Free Plan**: max 3 notes
  - **Pro Plan**: unlimited notes
- CRUD for Notes
- REST API with tenant isolation
- Health check endpoint
- Frontend hosted on **Vercel**

---

## 🏗️ Tech Stack
- **Frontend:** Next.js, React, TailwindCSS
- **Backend:** Node.js, Express, Prisma, JWT
- **Database:** PostgreSQL (can use SQLite for dev)
- **Deployment:** Vercel

---
