# Quiz App Roadmap (React + JS)

## Level 1: MVP (core React)
- [ ] Set up project (Vite + React) and push to GitHub
- [ ] Start screen with title and Start button
- [ ] Questions stored in an array of objects (question, options, answer)
- [ ] Show one question at a time with 4 options
- [ ] Instant right/wrong feedback (green/red highlight)
- [ ] Next button locked until an answer is picked
- [ ] Score tracking
- [ ] Progress indicator ("Question 3 of 10")
- [ ] Results screen with final score
- [ ] Restart button
- [ ] Centered card layout, progress bar, mobile responsive
- [ ] Split into components: StartScreen, Question, Option, ProgressBar, ResultScreen

## Level 2: Make it feel like a real app
- [ ] Timer per question (useTimer custom hook)
- [ ] Auto-skip when time runs out
- [ ] Shuffle questions and options each attempt (Fisher-Yates)
- [ ] Explanation shown after each answer
- [ ] Category selection
- [ ] Difficulty selection
- [ ] Review screen (your answer vs correct answer)
- [ ] High score saved in localStorage (useLocalStorage custom hook)
- [ ] Streak counter
- [ ] UI: animated timer ring/bar
- [ ] UI: fade/slide transitions between questions
- [ ] UI: shake animation on wrong answer
- [ ] UI: confetti on high score
- [ ] UI: dark/light mode toggle (CSS variables)

## Level 3: Data and async JavaScript
- [ ] Fetch questions from Open Trivia DB
- [ ] Loading skeleton
- [ ] Error state with Retry button
- [ ] Choose number of questions, category and difficulty from the API
- [ ] Decode HTML entities in API responses
- [ ] Cache fetched questions
- [ ] Offline fallback to hardcoded questions
- [ ] Use AbortController to cancel stale requests
- [ ] UI: toast notifications for errors
- [ ] UI: empty states

## Level 4: Better state management
- [ ] Refactor state with useReducer
- [ ] Add Context API for global quiz state
- [ ] Lifeline: 50-50
- [ ] Lifeline: skip question
- [ ] Lifeline: extra time
- [ ] Scoring with time bonus and streak multiplier
- [ ] Pause and resume quiz
- [ ] Auto-save progress (resume after closing tab)
- [ ] Undo last answer (practice mode)
- [ ] Practice mode vs exam mode (no feedback until end)
- [ ] Model quiz states: idle, playing, paused, finished
- [ ] Use useMemo, useCallback and useRef where they help
- [ ] UI: lifeline buttons with disabled states
- [ ] UI: score popup animations (+10, +15)
- [ ] UI: settings panel

## Level 5: Multi-page app
- [ ] React Router pages: Home, Quiz, Results, History, Leaderboard, Settings
- [ ] Attempt history (date, score, category, time taken)
- [ ] Stats dashboard: accuracy by category
- [ ] Stats dashboard: average time per question
- [ ] Stats dashboard: best streak
- [ ] Charts (Recharts or Chart.js)
- [ ] Bookmark questions to revisit
- [ ] Retry only the questions you got wrong
- [ ] Export results as JSON
- [ ] Export results as PDF
- [ ] UI: navbar and page transitions
- [ ] UI: stat cards
- [ ] UI: consistent design system (spacing, colors, typography)

## Level 6: Create and share quizzes
- [ ] Quiz builder form to add custom questions
- [ ] Form validation with inline errors (React Hook Form + Zod)
- [ ] Edit and delete questions
- [ ] Reorder questions with drag and drop (dnd-kit)
- [ ] Import questions from CSV/JSON (FileReader API)
- [ ] Share quiz via link (encode quiz in URL)
- [ ] Question type: true/false
- [ ] Question type: multi-select
- [ ] Question type: fill in the blank
- [ ] Question type: image-based
- [ ] Code snippet questions with syntax highlighting
- [ ] Markdown support in questions
- [ ] UI: image upload preview
- [ ] UI: drag handles
- [ ] UI: styled code blocks

## Level 7: Polish like a product
- [ ] Keyboard shortcuts (1-4 answer, Enter next, Esc pause)
- [ ] Accessibility: ARIA labels, focus management, screen reader support
- [ ] Sound effects with mute toggle
- [ ] Achievements and badges
- [ ] Daily challenge (seeded by date)
- [ ] Multiple languages (i18n)
- [ ] PWA: installable and offline support
- [ ] Error boundary for crashes
- [ ] Code splitting with React.lazy and Suspense
- [ ] UI: Framer Motion animations
- [ ] UI: theme picker (glassmorphism, neumorphism, etc.)
- [ ] UI: micro-interactions and shimmer effects
- [ ] UI: 3D flip cards for flashcard mode

## Level 8: Full stack
- [ ] Backend with Node.js + Express
- [ ] Database (MongoDB or PostgreSQL)
- [ ] Sign up / login with JWT
- [ ] Save quiz history per user in the cloud
- [ ] Global leaderboard
- [ ] Admin panel to manage questions
- [ ] Multiplayer room with Socket.io (join with code)
- [ ] Live scoreboard
- [ ] Rate limiting and server-side validation
- [ ] Use environment variables
- [ ] Deploy frontend (Vercel) and backend (Render)
- [ ] UI: auth forms
- [ ] UI: profile page with avatar
- [ ] UI: live lobby with player list

## Level 9: Engineering skills
- [ ] Migrate to TypeScript
- [ ] Tests with Vitest + React Testing Library
- [ ] ESLint + Prettier
- [ ] GitHub Actions CI pipeline
- [ ] Try Zustand or Redux Toolkit and compare with Context
- [ ] Try TanStack Query for data fetching
- [ ] Performance: React DevTools Profiler, React.memo, virtualized lists
- [ ] AI feature: generate questions and explanations from a topic or notes
- [ ] Write a proper README with screenshots, features and tech stack
- [ ] Final deploy and add to portfolio / GitHub profile