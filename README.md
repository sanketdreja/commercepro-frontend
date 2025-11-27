# 🛒 CommercePro — React + Tailwind + daisyUI E-Commerce Platform

CommercePro is a **production-style e-commerce frontend** built with:

- **React 18**
- **React Router v6**
- **Tailwind CSS + daisyUI**
- **Context + useReducer** (Cart + Auth)
- **Role-based Admin Dashboard**

It’s designed to look and behave like a real enterprise storefront + admin tool, not just a demo.

---

## ✨ Features

### 🛍 Storefront

- Product catalog using **daisyUI cards**
- 🔍 **Search** by name/category
- 🏷 **Category filter**
- Product details page `/products/:id`
- Add to cart from list or detail page

### 🧺 Cart

- Global cart using **React Context + useReducer**
- Add / remove items, update quantity
- Cart summary with count + subtotal
- Navbar shows `Cart (N)` + total amount with daisyUI badges

### 🔐 Auth & Roles

- **Mock login** with email:
  - Email containing `admin` → `role = "admin"`
  - Anything else → `role = "user"`
- `AuthContext` exposes:
  - `user`, `isAuthenticated`, `isAdmin`, `login`, `logout`
- Protected routes:
  - `/cart` → requires any logged in user
  - `/admin` → requires admin role
- Redirect back to originally requested page after login

### 🧑‍💼 Admin Dashboard

- Catalog seeded from `data/products.js`
- **AdminProductTable**:
  - View all products
  - Toggle stock status (In stock / Out of stock)
  - See price + rating in a compact daisyUI table
  - Edit / Delete buttons per row
- **AdminProductForm**:
  - Create / edit product (name, category, price, currency, stock, badge)
  - In-memory **CRUD** for products
  - New products get generated IDs and can be edited/deleted like seeded ones

---

## 🧱 Tech Stack & Architecture

- **UI:** React 18, Tailwind CSS, daisyUI
- **Routing:** React Router v6
- **State Management:**
  - `CartContext` + `useReducer`
  - `AuthContext` + `useReducer`
- **Patterns:**
  - Context Provider pattern
  - ProtectedRoute components: `RequireAuth`, `RequireAdmin`
  - Derived state (total items, subtotal)
- **Structure:**

```bash
src/
  components/
    Navbar.jsx
    Footer.jsx
    ProductCard.jsx
    AdminProductTable.jsx
    AdminProductForm.jsx
    ProtectedRoutes.jsx
  context/
    CartContext.jsx
    AuthContext.jsx
  data/
    products.js
  pages/
    StorePage.jsx
    ProductDetailsPage.jsx
    CartPage.jsx
    AdminPage.jsx
    LoginPage.jsx
    NotFoundPage.jsx
  App.jsx
  main.jsx
  index.css
