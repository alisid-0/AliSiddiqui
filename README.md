# ali-sid.com

Portfolio site. Vite, React, React Router, and three.js.

    npm install
    npm run dev
    npm run build

- `src/projects.js` holds all the project copy. Add an entry and it gets its own page at `/work/<slug>`.
- `src/scene/floors.js` is the 3D scene on the home page.
- `src/links.js` has the email, social links, and resume path. To update the resume, replace `public/Ali_Siddiqui_Resume.pdf` and keep the file name. It is served at `/resume`.
- `vercel.json` sends every route to the app, so links to project pages work when opened directly.
