# 🧠 Quiz App - Going on Project, Don't Judge RN

An interactive quiz app built with **React**: timed questions, instant feedback, score tracking and a full answer review at the end.

🔗 **Live demo:** [your-app.vercel.app](https://your-app.vercel.app)

![Quiz App Screenshot](./screenshots/home.png)

---

## ✨ Features

- 🎯 One question at a time with instant right/wrong feedback
- ⏱️ Countdown timer per question with auto-skip on timeout
- 🗂️ Multiple categories and difficulty levels
- 🔀 Questions and options shuffled on every attempt
- 📊 Live progress indicator and score tracking
- 💡 Explanation shown after each answer
- 📝 Review screen listing every question, your answer and the correct answer
- 🏆 High score saved in `localStorage`
- 📱 Fully responsive layout

> Delete any line above that you did not build.

---

## 📸 Screenshots

| Start Screen | Question | Results |
| --- | --- | --- |
| ![Start](./screenshots/start.png) | ![Question](./screenshots/question.png) | ![Results](./screenshots/results.png) |

---

## 🛠️ Tech Stack

- **React** (functional components and hooks)
- **Vite** for tooling
- **CSS** for styling (swap in Tailwind, CSS Modules, etc. if you used them)
- **localStorage** for persisting high scores

---

## 🧩 Project Structure

```
src/
├── components/
│   ├── StartScreen.jsx
│   ├── Question.jsx
│   ├── Option.jsx
│   ├── ProgressBar.jsx
│   ├── Timer.jsx
│   └── ResultScreen.jsx
├── hooks/
│   ├── useTimer.js
│   └── useLocalStorage.js
├── data/
│   └── questions.js
├── App.jsx
└── main.jsx
```

> Update this tree to match your actual folders.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node)

### Installation

```bash
# Clone the repository
git clone https://github.com/gptprathmesh/quiz-app.git

# Move into the project folder
cd quiz-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the local URL shown in your terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

---

## 🎮 How to Play

1. Pick a category and difficulty on the start screen.
2. Answer each question before the timer runs out.
3. See instantly whether you were right, with an explanation.
4. Finish the quiz to see your score and review every answer.
5. Try again and beat your high score.

---

## 🧠 What I Learned

- Structuring state and deciding which component owns it
- Building reusable custom hooks (`useTimer`, `useLocalStorage`)
- Conditional rendering for multi-screen flows
- Handling side effects and cleanup with `useEffect`
- Deploying a React app to Vercel

---

## 🔮 Future Improvements

- [ ] Fetch questions from an API (e.g. Open Trivia DB)
- [ ] Lifelines (50-50, skip)
- [ ] Leaderboard of past attempts
- [ ] Dark/light mode toggle
- [ ] Add your own questions through a form
- [ ] Keyboard shortcuts

---

## 🤝 Contributing

Suggestions and pull requests are welcome.

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

---

## 👤 Author

**Prathmesh**

- GitHub: [@gptprathmesh](https://github.com/gptprathmesh)

⭐ If you found this project useful, consider giving it a star!