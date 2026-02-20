# Mini Ecommerce App (React + Vite + FakeStore API)

This project is a mini eCommerce application built for an exam-style assignment. It demonstrates:

- Client-side routing with React Router
- Global state management with the Context API
- Cart persistence using localStorage
- Data fetching and filtering with the FakeStore API

The app provides three main pages: Products, Cart, and About, along with a shared navbar that displays the dynamic cart item count.

## Table of Contents

- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [File-by-File Documentation](#file-by-file-documentation)
  - [Root-Level Files](#root-level-files)
  - [Source Files (`src/`)](#source-files-src)
- [Routing Overview](#routing-overview)
- [Cart and Context Overview](#cart-and-context-overview)

## Tech Stack

- React 19 (functional components only)
- React Router DOM 7
- Context API and React Hooks (`useState`, `useEffect`, `useContext`, `useMemo`, `useCallback`)
- Vite 8 (React template)
- ESLint for basic linting

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm (installed with Node)

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

This starts Vite in development mode. Open the printed local URL in your browser to view the app.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Lint the project

```bash
npm run lint
```

## Available Scripts

All scripts are defined in `package.json`:

- `npm run dev` – Run the Vite development server.
- `npm run build` – Create an optimized production build.
- `npm run preview` – Preview the production build locally.
- `npm run lint` – Run ESLint on the project files.

## Project Structure

```text
.
├─ public/
│  └─ vite.svg
├─ src/
│  ├─ assets/
│  │  └─ react.svg
│  ├─ components/
│  │  └─ Navbar.jsx
│  ├─ context/
│  │  └─ CartContext.jsx
│  ├─ pages/
│  │  ├─ About.jsx
│  │  ├─ Cart.jsx
│  │  └─ Products.jsx
│  ├─ App.css
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ .gitignore
├─ README.md
├─ eslint.config.js
├─ index.html
├─ package-lock.json
├─ package.json
└─ vite.config.js
```

## File-by-File Documentation

### Root-Level Files

#### `package.json`

- Defines the project name (`react-final`), version, and metadata.
- Declares runtime dependencies:
  - `react`
  - `react-dom`
  - `react-router-dom`
- Declares dev dependencies used by Vite and ESLint.
- Exposes the main npm scripts: `dev`, `build`, `lint`, and `preview`.

Usage:

```bash
npm install
npm run dev
```

#### `package-lock.json`

- Locks the full dependency tree to exact versions.
- Ensures consistent installs across machines.
- Generated automatically by npm; do not edit manually.

#### `vite.config.js`

- Configuration for Vite.
- Enables the React plugin so Vite can handle JSX and React Fast Refresh.
- Can be extended to customize dev server behavior or build options if needed.

#### `eslint.config.js`

- Central ESLint configuration.
- Enables rules for React, React Hooks, and general JavaScript.
- Used by `npm run lint` to enforce consistent code quality.

#### `.gitignore`

- Lists files and folders that should not be committed to version control.
- Includes `node_modules`, build output, and various environment-specific files.

#### `index.html`

- Single HTML entry point for the app.
- Contains a root `<div>` where the React app is mounted.
- Vite injects the bundled JavaScript and CSS when building or serving.

#### `README.md`

- The file you are currently reading.
- Provides documentation on project setup, structure, and individual files.

### Source Files (`src/`)

#### `src/main.jsx`

- Entry point for the React application.
- Imports global styles from `index.css`.
- Wraps the app with:
  - `BrowserRouter` for client-side routing.
  - `CartProvider` to provide cart state via Context.
  - `StrictMode` to highlight potential issues in development.
- Renders the root `<App />` component into the `#root` element in `index.html`.

Usage: this file is executed automatically when running `npm run dev` or building the app.

#### `src/App.jsx`

- Top-level UI component defining the layout and routes.
- Imports component-level styles from `App.css`.
- Renders the `Navbar` on all pages.
- Defines application routes using `Routes` and `Route`:
  - `/` renders `Products`
  - `/cart` renders `Cart`
  - `/about` renders `About`

This file is responsible for tying together navigation and page components.

#### `src/index.css`

- Global CSS styles applied across the app.
- Sets base typography, dark gradient background, and general layout defaults.
- Provides a consistent visual theme for the entire application.

#### `src/App.css`

- Component-level styles for the main layout and all UI elements.
- Styles the navbar, product cards, cart page, buttons, and status messages.
- Implements the dark gradient theme, glassmorphism effects, and animations used in the UI.

#### `src/components/Navbar.jsx`

- Renders the persistent top navigation bar.
- Uses `NavLink` from `react-router-dom` to navigate between pages:
  - Products
  - Cart
  - About
- Displays the dynamic cart count next to the Cart link by consuming `useCart` from `CartContext`.
- Applies active link styling based on the current route.

#### `src/context/CartContext.jsx`

- Implements the cart state using the React Context API.
- Exports:
  - `CartProvider` – wraps the app and provides cart data and actions.
  - `useCart` – custom hook for consuming cart context in any component.
- Responsibilities:
  - Initialize cart items from `localStorage` on first render.
  - Persist cart updates to `localStorage` whenever items change.
  - Provide `addToCart(product)` to add or increment items.
  - Compute derived values:
    - `cartCount` – total quantity across all items.
    - `totalPrice` – sum of item price multiplied by quantity.
- Uses `useState`, `useEffect`, `useCallback`, and `useMemo` to manage and optimize state updates.

Usage example:

```jsx
import { useCart } from './context/CartContext.jsx'

function Example() {
  const { addToCart, cartCount } = useCart()
  return (
    <button type="button" onClick={() => addToCart(product)}>
      Add to Cart ({cartCount})
    </button>
  )
}
```

#### `src/pages/Products.jsx`

- Page component rendered at the root route `/`.
- Fetches products from the FakeStore API:
  - URL: `https://fakestoreapi.com/products`
  - Uses `fetch` inside `useEffect` with an `AbortController` for cleanup.
- Manages local state for:
  - `products` – full list of products from the API.
  - `selectedCategory` – currently selected category filter.
  - `loading` and `error` – fetch lifecycle states.
- Derives:
  - `categories` – unique category list plus an `All` option.
  - `filtered` – products filtered based on the selected category.
- Renders each product in a card showing:
  - Image
  - Trimmed title
  - Category
  - Price (formatted with `Intl.NumberFormat`)
  - `Add to Cart` button that calls `addToCart` from the cart context.

#### `src/pages/Cart.jsx`

- Page component rendered at `/cart`.
- Consumes `items` and `totalPrice` from `useCart`.
- Shows:
  - Cart status when empty (`Cart is empty`).
  - Total items in the cart.
  - Total cart price.
  - List of cart items with:
    - Image
    - Title
    - Price and quantity
    - Subtotal per item.
- Formats all prices using `Intl.NumberFormat`.

#### `src/pages/About.jsx`

- Simple static page rendered at `/about`.
- Describes the purpose of the app, the FakeStore API, and how cart persistence works.
- Helpful for examiners or contributors to quickly understand the project.

#### `src/assets/react.svg`

- React logo used by the Vite starter.
- Can be replaced or removed if not needed by the UI.

#### `public/vite.svg`

- Vite logo asset served from the `public` directory.
- Can be used in the UI or kept as a default asset.

## Routing Overview

- All routing is configured in `src/App.jsx` using `Routes` and `Route`.
- `BrowserRouter` is set up in `src/main.jsx`.
- The navbar uses `NavLink` to switch between routes without page reloads.

Routes:

- `/` – Products page with filtering and add-to-cart functionality.
- `/cart` – Cart page showing selected items, quantities, and totals.
- `/about` – Static information about the app and API.

## Cart and Context Overview

- The cart is implemented using React Context to make state available throughout the app.
- Data flow:
  - `CartProvider` holds the `items` state and derived values.
  - Components call `addToCart` to update the state.
  - Changes are persisted to `localStorage` so cart contents survive a page refresh.
  - `Navbar` displays the current `cartCount`.
  - `Cart` page renders details of all items and totals.

This architecture keeps cart logic centralized, while pages and components focus on rendering and UI behavior.
