# Mern_Stack_Internship_Project

## Daily Progress (Day 1 to Day 9)

### Day 1
- Initialized the project repository and created `README.md`.
- Built the initial HTML landing page (`index.html`).

### Day 2
- Set up the basic frontend structure with `index.js`, `main.js`, `style.css`, and `ProductCard.js`.
- Initialized the backend folder and `Backend/package.json` dependencies.

### Day 3
- Created the Express backend server (`Backend/server.js`) and Student Management REST API (`Backend/student_management.js`) with `helmet` and `cors`.
- Connected MongoDB using Mongoose and practiced CRUD operations in `Backend/collegeSchema.js`.
- Built the `User` Mongoose schema (`Backend/model/usermodel.js`) and User CRUD routes (`Backend/userrouter.js`).

### Day 4
- Built the User Management frontend interface (`Frontend/index.html`, `Frontend/script.js`, `Frontend/style.css`) connected to the Express backend.
- Added role validation middleware (`Backend/middleware/checkrole.js`) for `student` and `faculty` roles.
- Implemented image upload with `multer` (`Backend/middleware/upload.js`) and `cloudinary` (`Backend/cloudinary.js`).
- Added a password hashing demo using `bcrypt` (`Backend/bcrypt-domain.js`).

### Day 5
- Updated React `App.js` with `localStorage` state handling, `ProductCard.js`, and backend student data fetching.
- Added `jsonwebtoken` and created `Backend/jwt-demo.js` to demonstrate JWT token generation and verification.

### Day 6
- Implemented HTTP cookie routes (`/set-cookie`, `/read-cookie`, `/delete-cookie`) in `Backend/cookie-domain.js`.
- Connected cookie operations to the React frontend in `App.js` using `credentials: "include"`.

### Day 7
- Built the authentication system with `Backend/model/authModel.js`, `Backend/middleware/authMiddleware.js`, and `Backend/routes/authRoutes.js`.
- Added user registration, login with JWT stored in HTTP-only cookies, logout, profile lookup, and role-based access control (`verifyToken` and `allowRoles`).

### Day 8
- Integrated Google Gemini AI (`@google/genai`) in `Backend/gemini.js` with a `/api/ai/generate` endpoint.
- Completed the AI rate-limiter middleware (`Backend/middleware/ai-limiter.js`) to limit AI requests per IP within a 1-minute window and connected it in `Backend/server.js`.

### Day 9
- Fixed the Gemini AI error handling so the chat shows a clear message when a key is invalid, blocked, or rate limited.
- Removed the hardcoded JWT secret and moved all secrets to `Backend/.env`, which is never pushed to GitHub.
- Added `Backend/.env.example` so anyone can see which keys are needed without seeing the real values.

## How to Run

1. Install [Node.js](https://nodejs.org) and [MongoDB Community Server](https://www.mongodb.com/try/download/community).
2. Start MongoDB. Open PowerShell as Administrator and run:
   ```
   Set-Service MongoDB -StartupType Automatic
   Start-Service MongoDB
   ```
3. Open a terminal in the `Backend` folder and install packages (only the first time):
   ```
   npm install
   ```
4. Copy `Backend/.env.example` to `Backend/.env` and fill in your own values.
5. Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey) and put it in `GEMINI_API_KEY`.
6. Start the server:
   ```
   npm run dev
   ```
7. Open [http://localhost:5000](http://localhost:5000) in your browser.

`npm run dev` restarts the server by itself every time you save a file. Press `Ctrl + C` to stop it.

## Connecting to MongoDB

- The app connects using `MONGODB_URI` in `Backend/.env`.
- Local MongoDB: `MONGODB_URI=mongodb://127.0.0.1:27017/user_api`
- MongoDB Atlas (cloud): `MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/user_api`
- When it works, the terminal shows `Connected to MongoDB`.
- To see your data, open MongoDB Compass and connect to `mongodb://127.0.0.1:27017`.

## Keeping Keys Safe

- Never put real keys inside `.js` files.
- `Backend/.env` is listed in `.gitignore`, so Git will not upload it.
- Only `Backend/.env.example` (with fake values) goes to GitHub.
