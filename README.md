# 🎓 AI Internship Finder

A web application that helps students discover tech internships and get personalized AI-powered career advice, next-step technology recommendations, portfolio project ideas, and a 5-step action roadmap based on their current skills.

## ✨ Features

- **Internship Explorer & Filters**:
  - Browse internship opportunities with company logos, roles, locations, and monthly stipends.
  - Search by company name or role, and filter by location (`Bangalore`, `Hyderabad`, `Chennai`, `Mumbai`, `Remote`) and minimum stipend (`₹10,000+` to `₹40,000+`).
  - View role details and jump directly to company career portals.
- **🤖 AI Career Advisor (Groq-Powered)**:
  - Enter your skills manually or use one-click **Quick Add Skill Chips** (`JavaScript`, `Python`, `React`, `Node.js`, `Java`, `C++`, `SQL`, `Machine Learning`, `AWS`, `HTML/CSS`).
  - Generates structured career guidance across 5 sections:
    1. **Best Internship Roles** tailored to your current stack.
    2. **Top Companies Hiring** for those roles.
    3. **Technologies & Frameworks to Learn Next** (focusing on complementary tools/frameworks rather than repeating languages you already know).
    4. **Standout Portfolio Project Ideas**.
    5. **Step-by-Step 5-Point Action Roadmap**.
  - Renders Markdown responses cleanly using `marked.js`, with a loading indicator and a **Copy Advice** button.
  - Automatic Groq model fallback chain (`openai/gpt-oss-120b` → `qwen/qwen3.8-27b` → `openai/gpt-oss-20b`).

## 🛠️ Tech Stack

- **Backend**: Node.js, Express (`^5.2.1`), Groq SDK (`groq-sdk`), `cors`, `dotenv`
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, [Marked.js](https://marked.js.org/) (via CDN)

## 📁 Project Structure

```text
AI Internship Finder/
├── public/
│   ├── images/          # Company logos
│   ├── index.html       # Main web page
│   ├── script.js        # Frontend internship filtering & AI advisor logic
│   └── style.css        # UI styling and Markdown result formatting
├── .env                 # Environment variables (not committed)
├── package.json         # Project metadata and dependencies
└── server.js            # Express server, Groq integration, and API routes
```

## 🚀 Getting Started

### 1. Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.
- A Groq API key from the [Groq Console](https://console.groq.com/).

### 2. Installation

Clone or open the project folder and install dependencies:

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory (`AI Internship Finder/.env`) and add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=3000
# Optional: override the primary Groq model (defaults to openai/gpt-oss-120b)
# GROQ_MODEL=openai/gpt-oss-120b
```

### 4. Run the Application

Start the Express server:

```bash
node server.js
```

Then open your browser and visit:

- **App**: `http://localhost:3000`
- **AI Health Check**: `http://localhost:3000/api/test`

## 🔌 API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Serves the frontend (`public/index.html`) |
| `POST` | `/api/recommend` | Accepts `{ "skills": "..." }` and returns `{ "recommendation": "..." }` |
| `GET` | `/api/test` | Tests connectivity with the Groq API |
| `GET` | `/api/internships` | Returns a JSON list of sample internships |

## 📄 License

ISC

