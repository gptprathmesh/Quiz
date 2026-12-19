# Quiz App Roadmap (React + JS)

## Level 1: MVP (core React)
- [-] Set up project (Vite + React) and push to GitHub
- [-] Start screen with title and Start button
- [-] Questions stored in an array of objects (question, options, answer)
- [-] Show one question at a time with 4 options
- [-] Instant right/wrong feedback (green/red highlight)
- [-] Next button locked until an answer is picked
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

## Level 8: Backend foundations (Node + Express)
- [ ] Create /server folder, init npm, set up Express
- [ ] Learn how HTTP works: methods, status codes, headers, request/response cycle
- [ ] Folder structure: routes, controllers, models, middleware, utils, config
- [ ] Build REST API for questions (GET, POST, PUT, PATCH, DELETE)
- [ ] Write custom middleware (logger, auth check, error handler)
- [ ] Centralized error handling with custom error classes
- [ ] Async error handling wrapper (no try/catch everywhere)
- [ ] Environment variables with dotenv (.env, .env.example)
- [ ] CORS configuration
- [ ] Request validation with Zod or Joi
- [ ] Request logging with Morgan (and Winston/Pino for app logs)
- [ ] Test every endpoint with Postman or Thunder Client
- [ ] Connect React frontend to your own API (replace localStorage data)
- [ ] Keep Open Trivia DB as an import source: admin fetches from it and saves into your DB
- [ ] Learn Node internals: event loop, streams, buffers, fs, path, process

## Level 9: MongoDB + Mongoose (database mastery)
- [ ] Set up MongoDB Atlas (cloud) and local MongoDB
- [ ] Learn MongoDB basics: documents, collections, BSON, ObjectId
- [ ] Mongoose schemas and models: User, Question, Quiz, Attempt, Category
- [ ] Schema validation, defaults, enums, virtuals
- [ ] CRUD operations with Mongoose
- [ ] Relationships: embedding vs referencing (and when to use each)
- [ ] populate() for referenced documents
- [ ] Indexes (single, compound, unique, text) and check with explain()
- [ ] Aggregation pipeline: $match, $group, $lookup, $project, $sort
- [ ] Stats endpoints with aggregation (accuracy by category, average time, leaderboard)
- [ ] Pagination: offset vs cursor-based
- [ ] Filtering, sorting, searching (text search)
- [ ] Mongoose middleware (pre/post hooks)
- [ ] Transactions (multi-document operations)
- [ ] Soft delete pattern
- [ ] Seed script to populate the database
- [ ] Backups and migrations basics
- [ ] Compare with PostgreSQL: build one small feature in SQL to see the difference

## Level 10: Authentication and security
- [ ] Sign up and login endpoints
- [ ] Password hashing with bcrypt
- [ ] JWT access token + refresh token flow
- [ ] Store tokens in httpOnly, secure cookies (understand why not localStorage)
- [ ] Protected routes on the backend (auth middleware)
- [ ] Protected routes on the frontend (route guards)
- [ ] Axios interceptors for auto token refresh
- [ ] Role-based access control (user, admin)
- [ ] Email verification (Nodemailer)
- [ ] Forgot password / reset password flow
- [ ] Google OAuth login (Passport.js or OAuth library)
- [ ] Logout and logout from all devices
- [ ] Helmet for security headers
- [ ] Rate limiting (express-rate-limit) and brute-force protection
- [ ] NoSQL injection prevention (express-mongo-sanitize)
- [ ] XSS and CSRF: understand and prevent
- [ ] Read through the OWASP Top 10 and check your app against it
- [ ] Never commit secrets; rotate keys; use a secrets manager

## Level 11: Advanced backend
- [ ] Real-time multiplayer with Socket.io: rooms, join by code, live scoreboard
- [ ] Handle disconnects and reconnects in rooms
- [ ] File uploads with Multer and Cloudinary/S3 (avatars, question images)
- [ ] Redis caching for leaderboards and frequent queries
- [ ] Cache invalidation strategy
- [ ] Background jobs with BullMQ (emails, daily challenge generation, cleanup)
- [ ] Scheduled tasks with node-cron
- [ ] API documentation with Swagger/OpenAPI
- [ ] API versioning (/api/v1)
- [ ] Pagination, filtering and sorting standardized across all endpoints
- [ ] Compression and response optimization
- [ ] Graceful shutdown and health-check endpoint
- [ ] Learn GraphQL basics by adding one GraphQL endpoint (compare with REST)
- [ ] Webhooks: send a result to Discord/Slack

## Level 12: Advanced frontend and TypeScript
- [ ] Migrate frontend to TypeScript (types for API responses, props, state)
- [ ] Share types between frontend and backend
- [ ] TanStack Query for server state (caching, refetching, mutations)
- [ ] Optimistic updates (bookmarking, lifelines)
- [ ] Global client state with Zustand or Redux Toolkit
- [ ] Forms with React Hook Form + Zod
- [ ] Tailwind CSS and a component library (shadcn/ui)
- [ ] Reusable component library with Storybook
- [ ] Infinite scroll for history and leaderboard
- [ ] Virtualized lists for large data
- [ ] Debounce and throttle in search
- [ ] Error boundaries and fallback UIs
- [ ] Performance: React Profiler, React.memo, lazy loading, image optimization
- [ ] Web Vitals and Lighthouse score above 90
- [ ] Accessibility audit (axe, keyboard-only testing)
- [ ] Learn Next.js: rebuild one page with SSR/SSG and compare with plain React
- [ ] Learn the Next.js App Router, server components and server actions basics

## Level 13: Testing and code quality
- [ ] Unit tests for utility functions and reducers (Vitest/Jest)
- [ ] Component tests with React Testing Library
- [ ] API tests with Supertest
- [ ] Test with a separate test database (mongodb-memory-server)
- [ ] Mock APIs with MSW
- [ ] End-to-end tests with Playwright (full quiz flow)
- [ ] Code coverage report, aim for meaningful coverage on core logic
- [ ] ESLint + Prettier configured on both client and server
- [ ] Husky + lint-staged (run checks before commit)
- [ ] Conventional Commits and meaningful commit history
- [ ] Code review habit: open PRs against your own repo and review them

## Level 14: DevOps and deployment
- [ ] Git workflow: feature branches, pull requests, squash merges, tags/releases
- [ ] Dockerize frontend and backend (Dockerfile, .dockerignore)
- [ ] docker-compose with app, MongoDB and Redis
- [ ] GitHub Actions CI: lint, test, build on every PR
- [ ] GitHub Actions CD: auto deploy on merge to main
- [ ] Deploy frontend (Vercel or Netlify)
- [ ] Deploy backend (Render, Railway or a VPS)
- [ ] Use MongoDB Atlas in production with IP allowlist and a restricted DB user
- [ ] Separate dev, staging and production environments
- [ ] Custom domain and HTTPS
- [ ] Learn Linux server basics: SSH, systemd, firewall (ufw)
- [ ] Learn Nginx as a reverse proxy
- [ ] Deploy once on a bare VPS manually to understand what platforms hide
- [ ] Error tracking with Sentry
- [ ] Uptime monitoring and structured logs
- [ ] Basic load testing with k6 or Artillery

## Level 15: Architecture and system design
- [ ] Draw an architecture diagram of your whole app
- [ ] Draw an ER/schema diagram for your database
- [ ] Convert to a monorepo (pnpm workspaces or Turborepo): client, server, shared
- [ ] Refactor backend into layers: route, controller, service, repository
- [ ] Apply SOLID and separation of concerns where it helps
- [ ] Study caching layers: browser, CDN, Redis, DB
- [ ] Study horizontal vs vertical scaling and load balancers
- [ ] Study message queues and event-driven design
- [ ] Study monolith vs microservices (split one piece, such as the email service, as an experiment)
- [ ] Study CAP theorem, consistency models and database sharding/replication basics
- [ ] Write design docs (problem, approach, trade-offs) for 3 major features
- [ ] Practice system design: "Design a live quiz platform for 100k users"
- [ ] Learn rate limiting algorithms (token bucket, sliding window)

## Level 16: Product, portfolio and career
- [ ] Analytics (Plausible or PostHog) and learn from real usage
- [ ] SEO basics: meta tags, Open Graph, sitemap
- [ ] Feature flags for new features
- [ ] Get 10 real users (classmates) and collect feedback
- [ ] Fix bugs from real feedback and track them as GitHub Issues
- [ ] Project board (GitHub Projects) with milestones
- [ ] CONTRIBUTING.md and issue templates so others can contribute
- [ ] README with architecture diagram, screenshots, GIF demo, tech stack, setup steps
- [ ] 2-minute demo video
- [ ] Write a blog post: "What I learned building a full-stack quiz platform"
- [ ] AI feature: generate questions and explanations from a topic or notes
- [ ] Add the project to resume, LinkedIn and portfolio site
- [ ] Prepare to explain every design decision in an interview (why MongoDB, why JWT, how you handle scaling)
- [ ] Contribute at least 3 PRs to an open source MERN project (helps your GSoC goal)