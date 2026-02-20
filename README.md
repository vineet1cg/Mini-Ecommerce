# Mini Ecommerce App – React + Vite + FakeStore API

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Version](https://img.shields.io/badge/version-0.0.0-informational)
![Dependencies](https://img.shields.io/badge/dependencies-react%2019%20%7C%20vite%208-blue)

Tiny but production-style eCommerce app built with React, Vite, React Router, and the FakeStore API. It demonstrates:

- Client-side routing with React Router
- Global cart state with the Context API
- Cart persistence using `localStorage`
- Data fetching and filtering from the FakeStore API

The UI currently includes:

- Products catalogue with category filter and add-to-cart flow
- Cart page with item breakdown and derived totals
- About page describing the stack and architecture
- Shared navbar that surfaces the dynamic cart item count

> Designed as an exam-style project, but structured like a real-world mini store.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Running the App](#running-the-app)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Usage Examples](#usage-examples)
- [API & Architecture](#api--architecture)
  - [Cart Context API](#cart-context-api)
  - [Routing](#routing)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

This app is a single-page React storefront that consumes the FakeStore API and exposes:

- A products grid with category filtering and “Add to Cart” interactions
- A cart view that aggregates quantities and totals
- Client-side routing between pages with a persistent navbar

All business logic (routing, context, API calls) is intentionally small and easy to reason about so it can be used for teaching, exams, or technical demos.

---

## Tech Stack

- React 19 (functional components only)
- React Router DOM 7
- Context API and React Hooks (`useState`, `useEffect`, `useContext`, `useMemo`, `useCallback`)
- Vite 8 (React template)
- ESLint for basic linting

## Tech Stack

| Layer        | Technology                                         |
| ------------ | -------------------------------------------------- |
| View         | React 19 (functional components)                   |
| Routing      | React Router DOM 7                                 |
| State        | Context API + custom hook (`useCart`)              |
| Tooling      | Vite 8 (React template)                            |
| Linting      | ESLint 9                                           |
| Data source  | FakeStore API (`https://fakestoreapi.com/products`) |

---

## Installation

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

---

## Available Scripts

All scripts are defined in `package.json`:

- `npm run dev` – Run the Vite development server.
- `npm run build` – Create an optimized production build.
- `npm run preview` – Preview the production build locally.
- `npm run lint` – Run ESLint on the project files.

---

## Project Structure

<details>
<summary><strong>Click to expand file tree</strong></summary>

## Project Structure

```text
.
├─ public/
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
│  ├─ luxury-glass.css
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

</details>

### Key directories and files

| Path                            | Purpose                                                                 |
| ------------------------------- | ----------------------------------------------------------------------- |
| `src/main.jsx`                  | React entry point, sets up router and cart context                     |
| `src/App.jsx`                   | Top-level layout and route configuration                               |
| `src/components/Navbar.jsx`     | Persistent navigation with cart count and theme toggle                 |
| `src/context/CartContext.jsx`   | Cart state, derived values, and helper actions (`useCart`)             |
| `src/pages/Products.jsx`        | Products listing, filtering, and Add-to-Cart interactions              |
| `src/pages/Cart.jsx`            | Cart details and totals                                                |
| `src/pages/About.jsx`           | Static explanation of the app and data source                          |
| `src/luxury-glass.css`          | Dual-theme (Luxury/Retro) styling, animations, and typography          |
| `src/App.css`, `src/index.css`  | Legacy/global styling (may be partially overridden by theme CSS)       |
| `eslint.config.js`              | ESLint configuration                                                   |
| `vite.config.js`                | Vite bundler configuration                                             |

---

## Usage Examples

### Navigating between pages

Once the dev server is running, the main routes are:

| Route   | Screen   | Description                                         |
| ------- | -------- | --------------------------------------------------- |
| `/`     | Products | Product grid with filter and add-to-cart buttons   |
| `/cart` | Cart     | List of items, quantities, and total price         |
| `/about`| About    | Info about the app, stack, and FakeStore API       |

The navbar uses `NavLink` to keep URLs in sync with the UI while avoiding full page reloads.

### Adding items to the cart

```jsx
import { useCart } from './context/CartContext.jsx'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <button type="button" onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  )
}
```

The cart count in the navbar updates automatically when items are added.

### Theme switching (UI only)

The navbar includes a **Switch Theme** button which toggles the global theme between:

- **Luxury** – black canvas, soft glass cards, white/gray typography
- **Retro Futurism** – neon cyan/pink accents and gradient background

This is controlled by a `data-theme` attribute on `<body>` and pure CSS variables; no business logic or routing is affected.

---

## API & Architecture

<details>
<summary><strong>Cart Context API</strong></summary>
<br />

Cart behavior is centralized in [`src/context/CartContext.jsx`](file:///c:/Users/Vineet/OneDrive/Documents/REACT-FINAL-EXAM/src/context/CartContext.jsx).

### Public API (via `useCart`)

| Property / Function | Type                       | Description                                        |
| ------------------- | -------------------------- | -------------------------------------------------- |
| `items`             | `Array<CartItem>`          | All cart line items                                |
| `cartCount`         | `number`                   | Total quantity across items                        |
| `totalPrice`        | `number`                   | Sum of `price * quantity` per item                 |
| `addToCart(product)`| `(Product) => void`        | Adds new product or increments existing quantity   |

State is persisted to `localStorage` and restored on initial load.

</details>

<details>
<summary><strong>Routing</strong></summary>
<br />

Routing is defined in [`src/App.jsx`](file:///c:/Users/Vineet/OneDrive/Documents/REACT-FINAL-EXAM/src/App.jsx) using `Routes` and `Route` from `react-router-dom`:

- `/` → `Products`
- `/cart` → `Cart`
- `/about` → `About`

`BrowserRouter` is wired up in [`src/main.jsx`](file:///c:/Users/Vineet/OneDrive/Documents/REACT-FINAL-EXAM/src/main.jsx), and the `Navbar` is rendered outside of the routes so it persists across page changes.

</details>

---

## Contributing

Contributions are welcome, especially around:

- Improving UI/UX and accessibility
- Adding tests or performance improvements
- Enhancing documentation or examples

### Workflow

1. Fork the repository and create a feature branch.
2. Install dependencies with `npm install`.
3. Run `npm run lint` and `npm run build` to ensure everything passes.
4. Open a pull request with:
   - A clear description of the change
   - Screenshots or GIFs for UI changes where helpful

For small fixes (typos, docs), a single well-described commit is sufficient.

---

## License

No explicit license has been provided for this project yet.

If you plan to use this code in a production or open-source setting, add an appropriate `LICENSE` file (for example, MIT) and update this section accordingly.

---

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
- Imports global theme styles from `luxury-glass.css`.
- Renders the `Navbar` on all pages.
- Defines application routes using `Routes` and `Route`:
  - `/` renders `Products`
  - `/cart` renders `Cart`
  - `/about` renders `About`
- Controls the current visual theme (`luxury` or `retro`) and applies it via a `data-theme` attribute on `<body>`.

This file is responsible for tying together navigation and page components.

#### `src/index.css`

- Global CSS styles applied across the app.
- Sets base typography, background, and layout defaults used by the initial template.

#### `src/App.css`

- Legacy component-level styles for the main layout and UI elements.
- Some of these styles are overridden by `luxury-glass.css` as the theme system evolves.

#### `src/luxury-glass.css`

- Theme stylesheet defining:
  - Luxury theme (black canvas, glassmorphism cards, white/gray text)
  - Retro Futurism theme (gradient background, neon cyan/pink accents)
- Uses `body[data-theme="luxury" \| "retro"]` and CSS variables for:
  - Colors, typography, and elevations
  - Product-card fade-in and hover lift
  - Button hover scale and glow

#### `src/components/Navbar.jsx`

- Renders the persistent top navigation bar.
- Uses `NavLink` from `react-router-dom` to navigate between pages:
  - Products
  - Cart
  - About
- Displays the dynamic cart count next to the Cart link by consuming `useCart` from `CartContext`.
- Includes a **Switch Theme** button that toggles between the Luxury and Retro themes.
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
