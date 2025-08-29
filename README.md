# Sales Management Web App for "Future for Food & Beverages"

This is a modern, production-ready Sales Management web application designed for B2B sales representatives. It includes features for client management (CRM), order processing, visit logging, and more, with a focus on a clean, responsive, and offline-first user experience.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Routing:** React Router
- **Forms & Validation:** React Hook Form + Zod
- **Data Fetching:** @tanstack/react-query
- **UI Components:** Built with Radix UI primitives and `class-variance-authority`
- **Backend:** Supabase (PostgreSQL, Auth, Realtime)
- **Unit/Integration Testing:** Vitest + React Testing Library
- **E2E Testing:** Playwright

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm
- Access to a Supabase project

### 1. Clone the Repository

Clone the project to your local machine.

### 2. Install Dependencies

Install all the necessary packages using npm:

```bash
npm install
```

### 3. Set Up Environment Variables

The application requires credentials to connect to a Supabase backend.

1.  Copy the example environment file:
    ```bash
    cp .env.example .env
    ```
2.  Open the newly created `.env` file.
3.  Log in to your Supabase project dashboard.
4.  Navigate to **Project Settings** > **API**.
5.  Find your **Project URL** and **anon (public) key**.
6.  Paste these values into the `.env` file:
    ```
    VITE_SUPABASE_URL="YOUR_SUPABASE_URL"
    VITE_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
    ```

### 4. Apply Database Migrations

The database schema is defined in the `supabase/migrations` directory. To set up your database, apply the migrations using the Supabase CLI or by pasting the contents of the SQL files into the Supabase SQL Editor.

1.  Navigate to the **SQL Editor** in your Supabase dashboard.
2.  Click **New query**.
3.  Copy the contents of `supabase/migrations/0000_initial_schema.sql` and paste it into the editor.
4.  Click **Run**.

This will create the necessary tables (`profiles`, `clients`, `contacts`), enums, and row-level security policies.

### 5. Run the Application

Once the setup is complete, you can run the local development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` by default.

---

## Testing

The application is equipped with a full suite of tests.

**Note:** The automated testing commands may not work in all development environments due to potential OS-level dependency issues. A manual testing plan is also recommended.

### Unit/Integration Tests (Vitest)

To run the Vitest tests:

```bash
npm run test
```

### End-to-End Tests (Playwright)

The E2E tests will automatically start the development server. To run the Playwright tests:

```bash
npx playwright test
```

To view the HTML report of the last test run:

```bash
npx playwright show-report
```
