# Rizq backend and GitHub Pages setup

The site can be hosted on GitHub Pages, but GitHub Pages does not provide accounts or a database. Sign-in, private chat, listing publishing, and real bookings require the Supabase project. The browser never stores passwords or uses a service-role key.

## Connect Supabase locally

1. In the Supabase SQL editor, run [`supabase/schema.sql`](./supabase/schema.sql) if it has not already been run for this project.
2. Copy `.env.example` to `.env.local`. Set `VITE_SUPABASE_URL` to the project URL and `VITE_SUPABASE_ANON_KEY` to its publishable key (or legacy anon key) from **Project Settings → API Keys**. Never use a database password, service-role key, or secret key in the browser.
3. In PowerShell, install and start the app:

   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```

4. In Supabase **Authentication → URL Configuration**, set the Site URL to your deployed website and add the local development URL (usually `http://localhost:5173`) and deployed website URL to the allowed redirect URLs.
5. Create an account, then publish a service or space from **List Your Service or Space**. Use a second account to test booking; a listing owner cannot book their own listing.

Booking requests go through a database function that locks the listing while checking availability, so simultaneous requests cannot exceed its configured capacity. Space capacity counts guests; service capacity can be set to the number of appointment slots available at a time.

The schema creates security policies and functions for bookings, conversations, messages, profiles, and notifications. Review those policies against your production requirements before launching publicly.

## Deploy to GitHub Pages

1. Push this project to a GitHub repository. In **Settings → Secrets and variables → Actions**, add repository secrets named `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` with the same project URL and browser-safe publishable/anon key used locally. Do not add a database password or service-role key.
2. In **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
3. Push to the `main` or `master` branch, or run the **Deploy Rizq to GitHub Pages** workflow manually. The workflow builds the site and publishes `dist`.
4. Add the exact published GitHub Pages URL to Supabase's Site URL and allowed redirect URLs. When connecting a custom domain later, add that URL there too.

The deployment workflow stops with an explicit error if either Supabase secret is missing, rather than deploying a site where real account and booking actions are disabled.

For reliable confirmation emails to real users, configure a custom SMTP provider in Supabase Auth. The default email service is intended for testing and may restrict delivery.
