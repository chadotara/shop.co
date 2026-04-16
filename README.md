
## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

# 🛒 SHOP.CO - Modern E-Commerce Platform

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

SHOP.CO is a fully responsive, high-performance e-commerce frontend built with Next.js App Router, Tailwind CSS, and TypeScript. It features a modern design inspired by top-tier fashion brands, seamless mobile interactions, and global state management for the shopping cart.

## ✨ Key Features

* **Responsive Design & Mobile-First Approach:** Flawless transitions between desktop grids and responsive mobile carousels (`55vw` dynamic sizing).
* **Custom Drag-to-Scroll Carousels:** Mouse and touch-friendly horizontal carousels with hidden scrollbars for product lists and customer reviews.
* **Dynamic Data Fetching:** Integrates with the [FakeStore API](https://fakestoreapi.com/) using Next.js Incremental Static Regeneration (ISR) to ensure lightning-fast load times.
* **Smart Pricing Logic:** Dynamic discount badge rendering (simulating real-world sales events) mapped programmatically.
* **Global State Management:** Fully functional shopping cart utilizing React Context API to add, remove, and adjust item quantities with instant UI updates.
* **Optimized Assets:** Implements native HTML standard images configured for mobile-safe external URL loading, preventing Next.js domain block errors.
* **Clean Architecture:** Component-based architecture with strong separation of concerns, ensuring highly readable and maintainable code.

## 🛠️ Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Icons:** Heroicons & Font Awesome
* **API:** FakeStore API

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

Ensure you have the following installed:
* [Node.js](https://nodejs.org/en/) (v18.0.0 or higher)
* npm, yarn, or pnpm

### Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/your-username/shop-co-ecommerce.git](https://github.com/your-username/shop-co-ecommerce.git)
    cd shop-co-ecommerce
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open the app**
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser to see the application running.

## 📂 Project Structure

```text
📦 shop-co-ecommerce
 ┣ 📂 app
 ┃ ┣ 📂 cart
 ┃ ┃ ┗ 📜 page.tsx          # Shopping Cart Page
 ┃ ┣ 📜 globals.css         # Global styles & hidden scrollbar classes
 ┃ ┣ 📜 layout.tsx          # Root layout & Font Awesome CDN
 ┃ ┗ 📜 page.tsx            # Main Homepage (Hero, Products, Reviews)
 ┣ 📂 components
 ┃ ┣ 📜 Footer.tsx          # Connected global footer
 ┃ ┣ 📜 Navbar.tsx          # Responsive navigation & search form
 ┃ ┗ 📜 ProductCard.tsx     # Reusable product component with discount logic
 ┣ 📂 context
 ┃ ┗ 📜 CartContext.tsx     # Global cart state management
 ┣ 📂 types
 ┃ ┗ 📜 index.ts            # TypeScript interfaces (Product, CartItem, etc.)
 ┗ 📜 tailwind.config.ts    # Tailwind theme and plugin configuration
