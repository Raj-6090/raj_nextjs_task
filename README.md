# Mini Product Listing

A small full-stack app built for the Delta Infosoft Next.js practical test. It lists products from a database, lets you add a product, and filters the list by search text and category.

## Tech stack

- Next.js (App Router) with JavaScript
- Tailwind CSS
- Zustand for the filter state
- SQLite through `better-sqlite3`

## How to run

Requirements: Node.js 20 or newer (tested on Node 22) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

You do not need to set up the database. On the first request, the app creates `products.db` in the project root and runs `db/schema.sql`, which creates the `products` table and inserts 10 sample rows. To reset the data, stop the app and delete `products.db`.

## Database

I used **SQLite**. The test allows it when PostgreSQL or SQL Server cannot be installed. The script in `db/schema.sql` follows the starter SQL, with SQLite types:

| Column | Type |
|---|---|
| `id` | `INTEGER PRIMARY KEY AUTOINCREMENT` |
| `name` | `TEXT NOT NULL` |
| `category` | `TEXT NOT NULL` |
| `price` | `REAL NOT NULL CHECK (price >= 0)` |
| `created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` |

## API

| Method | Path | Result |
|---|---|---|
| GET | `/api/products` | Returns all products as JSON, newest first. |
| POST | `/api/products` | Adds one product and returns it with status 201. |
| PUT | `/api/products/:id` | Updates one product and returns it. Same validation as POST. Returns 404 if not found. |
| DELETE | `/api/products/:id` | Deletes one product. Returns 204, 404 if not found, or 400 for a bad id. |

`POST` and `PUT` expect `{ "name": "...", "category": "...", "price": 10 }` and return status 400 with `{ "error": "..." }` when:

- the name is missing or blank (or longer than 100 characters)
- the category is missing or blank (or longer than 50 characters)
- the price is missing or not a number
- the price is negative
- the body is not valid JSON

## User interface

- The `+ Add product` button in the header opens the add form in a popup.
- Each product has an Edit (pencil) and a Delete (bin) icon. Edit opens the same popup with the values filled in.
- On laptops the list is a table. On phones it is a list of cards. A summary row shows the product count, category count and average price.
- Success and error messages show as toast notifications instead of browser alert boxes.

## Bonus features

- Delete button on each product. It opens a confirmation popup first.
- Sort by price, low to high or high to low. The sort choice is kept in the same Zustand store as the other filters.

## Project structure

```
app/api/products/route.js    GET and POST endpoints
app/api/products/[id]/route.js PUT and DELETE endpoints
app/page.js                  Home page
components/ProductsView.js   Loads products, shows loading/error states, applies filters
components/ProductForm.js    Add product form
components/FilterBar.js      Search box and category dropdown
store/useFilterStore.js      Zustand store (search text, selected category and price sort)
lib/db.js                    SQLite connection, creates the table on first run
db/schema.sql                Table and sample data
```

## AI tools

I used an AI assistant (Kiro) while building this project. I reviewed the code and can explain it.

## What is unfinished

- No favourites list (the third optional bonus item).
- No automated tests (not required by the test).

## What I would improve with more time

- Add pagination, or filter on the server, so the list scales to many products.
- Share one validation function between the form and the API, and show an error under each field.
- Use a migration tool instead of running the schema script on first request.
- Add tests for the API validation and the filter logic.
