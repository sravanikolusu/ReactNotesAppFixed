# Simple Notes React App

This is an intermediate version of the Simple Notes App.

It uses:

- React for the frontend
- Express.js for the backend
- MySQL for the database

## Folder Structure

```text
simple-notes-react-app/
  backend/
    db.js
    package.json
    server.js
    .env.example
  database/
    schema.sql
  frontend/
    index.html
    package.json
    vite.config.js
    src/
      App.jsx
      main.jsx
      styles.css
```

## How To Run

### 1. Create the MySQL database

From inside `simple-notes-react-app`:

```bash
mysql -u root -p < database/schema.sql
```

### 2. Start the backend

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and add your MySQL password.

Then run:

```bash
npm start
```

The backend runs at:

```text
http://localhost:3000
```

### 3. Start the React frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## How The App Works

When the page opens, React sends:

```text
GET http://localhost:3000/api/notes
```

When you add a note, React sends:

```text
POST http://localhost:3000/api/notes
```

When you delete a note, React sends:

```text
DELETE http://localhost:3000/api/notes/NOTE_ID
```

## Data Flow

```text
React frontend -> Express backend -> MySQL database
MySQL database -> Express backend -> React frontend
```
