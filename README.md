# Alok-_Portfolio
🚀 Excited to share my personal developer portfolio — built from scratch!

After weeks of learning, designing, building, and debugging, I've finally completed my personal portfolio website. Here's a deeper look at the technologies and concepts behind it.

---

## 🏗️ Full Tech Stack Breakdown

### 🎨 Frontend:
- ⚡ **Next.js 13** — React framework responsible for file-based routing, optimized rendering, and application structure.
- ⚛️ **React.js** — The entire UI is built using reusable components like Navbar, Hero Section, About, Services, Projects, and Contact.
- 🎨 **Tailwind CSS** — Utility-first CSS framework used to build a fully responsive and modern user interface.

### ✨ Animation & Interactive Effects:
- 🎞️ **Framer Motion** — Creates smooth page transitions, fade-in effects, and interactive animations.
- 🎠 **Swiper.js** — Used for responsive sliders and carousels in the Projects and Certifications sections.
- ✨ **tsParticles** — Adds the animated particle background on the Home page with mouse interaction effects.
- 🎨 **React Icons** — Provides scalable icons for GitHub, LinkedIn, services, and UI elements.

### 📩 Form Handling:
- 📄 **Netlify Forms** — Handles contact form submissions using a serverless approach, without building a custom backend API.

### 🖥️ Development Environment:
- 💻 **VS Code** — Used for writing and managing the codebase.

### ⚙️ Runtime & Package Management:
- 🟢 **Node.js + npm** — Used to run the Next.js development server and manage project dependencies.

### 💻 Local Development:
🚀 The portfolio was developed and tested locally using the Next.js development server:

```
http://localhost:3003/
```

Command:
```bash
npm run dev
```

---

## 📁 Project Structure

```
Alok-_Portfolio/
│
├── public/
│   ├── favicon.ico
│   ├── profile.png
│   └── assets/
│       ├── images/
│       │   ├── hero-bg.png
│       │   ├── about-photo.jpg
│       │   └── project-thumbnails/
│       │       ├── datawrapper.png
│       │       ├── cricbuzz-clone.png
│       │       └── healconnect.png
│       └── resume/
│           └── Alok_Resume.pdf
│
├── src/
│   │
│   ├── app/
│   │   ├── layout.js               # Root layout (metadata, fonts)
│   │   ├── page.js                 # Home page entry point
│   │   └── globals.css             # Global styles
│   │
│   ├── components/
│   │   │
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.module.css
│   │   │
│   │   ├── Hero/
│   │   │   ├── Hero.jsx            # Animated hero section
│   │   │   └── ParticleBackground.jsx  # tsParticles integration
│   │   │
│   │   ├── About/
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Education.jsx
│   │   │   └── Experience.jsx
│   │   │
│   │   ├── Services/
│   │   │   ├── Services.jsx
│   │   │   └── ServiceCard.jsx
│   │   │
│   │   ├── Projects/
│   │   │   ├── Projects.jsx
│   │   │   └── ProjectCard.jsx     # Swiper.js carousel
│   │   │
│   │   ├── Certifications/
│   │   │   ├── Certifications.jsx
│   │   │   └── CertCard.jsx
│   │   │
│   │   ├── Contact/
│   │   │   ├── Contact.jsx         # Netlify Forms integration
│   │   │   └── ContactForm.jsx
│   │   │
│   │   └── Footer/
│   │       └── Footer.jsx
│   │
│   └── data/
│       ├── projects.js             # Project details & links
│       ├── services.js             # Services content
│       ├── skills.js               # Skills list
│       └── certifications.js      # Certifications data
│
├── .gitignore
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

---

## 📁 Website Sections

- ✅ **Home** — Animated hero section with particle background
- ✅ **About** — Skills, Education, Experience & achievements
- ✅ **Services** — Full Stack, Android, AI/GenAI, IoT & DSA expertise
- ✅ **Projects** — Showcasing real-world applications
- ✅ **Certifications & Achievements** — Courses, patent & accomplishments
- ✅ **Contact** — Serverless contact form

---

## 🔗 Featured Projects

### 🤖 Datawrapper — AI-Powered BI Dashboard
**Tech:** React.js + FastAPI + OpenRouter LLM + SQLite

### 📱 Cricbuzz Clone — Android Application
**Tech:** Java + XML + Android Studio

### 🩺 HEALCONNECT — IoT Health Monitoring System
**Tech:** ESP32 + Arduino + Firebase + Sensors

---

## 💡 Key Learnings

- → Component-based architecture with React
- → File-based routing with Next.js
- → Responsive UI design with Tailwind CSS
- → Creating smooth animations with Framer Motion
- → Integrating third-party libraries like Swiper.js & tsParticles
- → Understanding serverless form handling
- → Managing a complete frontend project structure

---

This portfolio represents my journey as a Computer Science Engineering student and a passionate developer. More exciting projects are coming soon! 🔥

🔗 **GitHub:** [github.com/Alo-star](https://github.com/Alo-star)

---

