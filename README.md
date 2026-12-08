# csc372-final-project-sethd
# TaskBook

A full-stack personal task manager and daily advice dashboard built with Node.js, Express, PostgreSQL Neon, HTML/CSS/JS, and GitHub OAuth 2.0.

Live Deployed App: https://final-project-taskbook.onrender.com



Features
* GitHub Authentication: Where you can Sign in and out securely using GitHub OAuth 2.0 with `ensureAuth` protecting all task API routes.
* Full CRUD Task Management: Create, view, edit, toggle completion, and delete personal tasks stored in PostgreSQL (`GET`, `POST`, `PUT`, `DELETE`).
* External API Integration: Fetches fresh daily advice from the [Advice Slip API] found at (https://api.adviceslip.com/).
* Responsive & Accessible UI:Semantic HTML5 layout, ARIA labels, focus states, and mobile-friendly CSS.


Setup & Run Locally
1. Clone the repository and install dependencies:
   ```bash
   git clone [https://github.com/Dixonsad/csc372-final-project-sethd.git](https://github.com/Dixonsad/csc372-final-project-sethd.git)
   cd csc372-final-project-sethd
   npm install


create a .env file with the following -
   DATABASE_URL="your_neon_postgres_connection_string"
SESSION_SECRET="your_session_secret"
GITHUB_CLIENT_ID="your_github_oauth_client_id"
GITHUB_CLIENT_SECRET="your_github_oauth_client_secret"
CALLBACK_URL="http://localhost:3000/auth/github/callback"

initialize postgresql -
node --env-file=.env seed.js

start dev server -
npm run dev

open http://localhost:3000 in your browser 



Design Choices
For the frontend I chose to go with just vanilla HTML, CSS, and JavaScript served by Express from the public/ folder to keep the app lightweight, avoid issues, and deploy the entire program as a single Render Web Service.

For the backend I used Node.js and Express structured in an MVC pattern routes/, controllers/, models/ so route mapping, input validation/HTTP status codes, and PostgreSQL queries stay cleanly separated. Centralized error handling and ensureAuth protection keep the API reliable and secure.

For my database A single tasks table id, title, completed, user_id in Neon PostgreSQL keeps it simple while tying every task to the logged-in GitHub user's ID so each user only views and modifies their own data.

Challenges
When addressing the database configuration wiring and cleaning up accidentally tracked .env and node_modules files in Git required careful debugging and updating .gitignore.

Deploying GitHub OAuth 2.0 to Render required matching the CALLBACK_URL variable with the Redirect URI in GitHub Developer Settings, and enabling app.set('trust proxy', 1) in Express so sessions persist behind Render's proxy.

Learning Outcomes
Connected a client-side fetch() frontend to a custom REST API (GET, POST, PUT, DELETE) backed by a cloud PostgreSQL database.

Plugged session-based OAuth 2.0 authentication to protect backend routes and scope database queries per user.

Learned how to deploy a full-stack Node.js application to Render using environment variables instead of committing secrets to version control.

Future Work
Add due dates, priority tags, and task filtering.

Add a persistent PostgreSQL session store so user sessions survive server restarts.