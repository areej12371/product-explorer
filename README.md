# Product Explorer

A mini e-commerce product explorer built with React. It fetches products from the public [DummyJSON API](https://dummyjson.com/products), lets you search and filter them, view a product's details, and manage a cart that survives a page refresh.

## Features

- Product list as cards, with loading and error states (and a "Try again" button)
- Search box debounced by 500ms using a custom `useDebounce` hook
- Filter by category
- Product detail page at `/product/:id` (React Router dynamic route)
- Cart built with Context API + `useReducer` (add, remove, update quantity, clear)
- Navbar shows the total item count
- Cart saved in `localStorage`
- Functional components and hooks only, plain CSS (no UI library)

## Setup

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev        # starts the dev server at http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

## Project structure

```
src/
  components/   Navbar, ProductCard, CartItem, Loader, ErrorMessage
  context/      CartContext.jsx (reducer, provider, useCart hook, localStorage)
  hooks/        useDebounce.js, useFetch.js
  pages/        ProductList, ProductDetail, Cart
  App.jsx       routes
  main.jsx      entry point (BrowserRouter + CartProvider)
```

## How the key parts work

- **useDebounce(value, delay)** keeps a copy of `value` that only updates after `value` has stopped changing for `delay` ms. The effect's cleanup clears the previous timer on every change.
- **useFetch(url)** fetches JSON, tracks `data / loading / error`, and aborts stale requests with `AbortController`.
- **Search + filter**: the API request is built from the debounced search text and the chosen category. The API cannot combine both, so with a search term the category is applied to the results in the browser.
- **Cart reducer** handles `ADD`, `REMOVE`, `UPDATE_QUANTITY` and `CLEAR`. Totals are derived from the cart array, not stored.
- **Persistence**: the reducer's initial state is read from `localStorage` once, and an effect writes the cart back on every change.

## Deployment (optional)

`vercel.json` and `public/_redirects` are included so that refreshing on `/product/:id` works on Vercel and Netlify. Import the GitHub repo into either service; build command `npm run build`, output directory `dist`.

## Screenshots
**Product List:**

<img width="651" height="600" alt="list" src="https://github.com/user-attachments/assets/29850fab-216e-43ee-9d3b-4d4fa835b19a" />

 
**Search and Filter:**

 <img width="642" height="570" alt="search" src="https://github.com/user-attachments/assets/d5c669a4-449e-4c0b-a593-c0628496e259" />
 
**Product Detail:**

 <img width="639" height="571" alt="detail" src="https://github.com/user-attachments/assets/097529a9-dac1-4a1f-9909-015c70d8f4d9" />
 
 **Cart:**
 
 <img width="641" height="568" alt="cart" src="https://github.com/user-attachments/assets/84cad22d-32b4-486e-9ad4-2acbac47a4ee" />
## Links

- GitHub repo:[https://github.com/areej12371/product-explorer](https://github.com/areej12371/product-explorer)).
- Live demo: _add link (optional)_
