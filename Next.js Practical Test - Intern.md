# Next.js Practical Test - Intern

Dec 16, 2026 · Delta Infosoft

## Overview

This is a small full-stack build that takes about 3 hours. You build a product listing that shows how you work across the screen, the API and the database.

| Part | What you build |
|---|---|
| App | Mini Product Listing |
| Frontend | Listing page, add form, search and category filter |
| Backend | Two API endpoints with validation |
| Database | One table |
| State | One Zustand store for the filters |
| Tests | Not required |

### Rules

- Use the Next.js App Router with JavaScript (not TypeScript) and Tailwind CSS.
- Database: PostgreSQL or SQL Server. You may use SQLite if you cannot install either.
- AI tools are allowed. Say so in the README and be ready to explain every line in the review.
- Do not copy a complete project from the internet.
- Commit as you go. One single commit at the end is not accepted.

## The Task: Mini Product Listing

Build a page that lists products from a database, lets the user add a product, and filters the list.

1. **Database.** One table `products` with `id`, `name`, `category`, `price` and `created_at`. Provide a SQL script that creates the table and inserts at least 10 rows. Start from the script below.
2. **API.** `GET /api/products` returns all products as JSON. `POST /api/products` adds one and returns 201. It rejects a missing name, a missing category or a negative price with status 400 and a clear message.
3. **Listing page.** Show name, category and price in a table or card grid, loaded from the API. Show a loading message and an error message.
4. **Add form.** Fields for name, category and price. After saving, the new product shows in the list without a full page reload.
5. **Zustand.** One store holds the search text and the selected category. The list filters by both.
6. **Tailwind CSS.** The page is readable on a phone and on a laptop.
7. **README.** How to run it, which database you used, and 3 to 5 lines on what you would improve with more time.

**Bonus**, only if time is left: a delete button, sort by price, or a favourites list in a second Zustand store. Login, tests and deployment are not needed.

## Starter SQL

### PostgreSQL

```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

### SQL Server

```sql
CREATE TABLE products (
  id INT IDENTITY(1,1) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME()
);
```

### Sample rows (add at least 7 more)

```sql
INSERT INTO products (name, category, price) VALUES
('Wireless Mouse', 'Accessories', 799.00),
('Mechanical Keyboard', 'Accessories', 3499.00),
('27 inch Monitor', 'Displays', 15999.00);
```

## Submission and Review

1. Push the project to a GitHub repository and add the reviewer you are told to. Commit regularly with clear messages.
2. The README states how to run the project, which database you used, whether you used AI tools, and what is unfinished.
3. Send the repository link before the deadline HR gives you when the test is sent.
4. In a 20-minute call you run the project and explain it. Reviewers ask 3 to 5 questions about your choices.

Reviewers look at five things: it works end to end, the API and data are correct, the code is clear, the Zustand store is used well, and you can explain your work.
