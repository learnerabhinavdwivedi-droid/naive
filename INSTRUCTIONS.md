# Project Setup Instructions

Welcome to the Anna Mini App project! This repository contains both the ultra-premium Next.js Web UI and the Anna Executa Plugin.

Follow these steps to get everything running locally:

## 1. Environment Configuration

A `.env` file has been generated for you at the root of the project (`c:/Users/raj/naive/.env`).

- **Clerk (Auth):** The Clerk keys are already pre-populated from your `.env.local` for convenience.
- **Supabase (Database):** 
  1. Create a new project on [Supabase](https://supabase.com/).
  2. Copy the `Project URL` and `anon public key` from your project's API settings.
  3. Paste them into the `.env` file as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
  4. Navigate to the SQL Editor in your Supabase dashboard and run the SQL code found in `web/supabase_setup.sql` to initialize your database schema.

*Note: You may want to copy this `.env` file into the `web` directory as well so Next.js can read the environment variables automatically, or ensure your Next.js setup is configured to read from the root `.env`.*

## 2. Running the Web UI

The frontend is built with Next.js (App Router), Tailwind CSS, and Framer Motion.

1. Open a terminal and navigate to the `web` directory:
   ```bash
   cd web
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open your browser to [http://localhost:3000](http://localhost:3000) to see the high-fidelity UI.

## 3. Running the Executa Plugin

The plugin acts as a backend for the Anna runtime, communicating strictly via standard input (stdin) and standard output (stdout) using JSON-RPC 2.0.

1. Open a new terminal and navigate to the `plugin` directory:
   ```bash
   cd plugin
   ```
2. Install dependencies (if any are added later):
   ```bash
   npm install
   ```
3. You can test the plugin locally by running:
   ```bash
   npm start
   ```
   *While it's running, you can manually type a JSON-RPC request to test it. For example, paste the following and hit enter:*
   ```json
   {"jsonrpc": "2.0", "method": "list_tools", "id": 1}
   ```
   *The plugin will immediately respond with the list of available tools in standard output.*

## Summary of Next Steps
- [ ] Fill in your Supabase keys in `.env`
- [ ] Run the SQL script from `web/supabase_setup.sql` in Supabase
- [ ] Start the web app with `npm run dev`
- [ ] (Optional) Test the Executa plugin
