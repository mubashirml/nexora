# NEXORA Quick Start Guide

Get NEXORA running locally in 5 minutes.

## ⚡ Quick Setup (5 minutes)

### 1. Clone Repository

```bash
git clone https://github.com/YourUsername/nexora-academic-mvp.git
cd nexora-academic-mvp
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Set Up Environment

Create `.env.local`:

```bash
cat > .env.local << 'EOF'
# Database (use local MySQL or TiDB)
DATABASE_URL=mysql://root:password@localhost:3306/nexora

# Auth (from Manus)
JWT_SECRET=dev-secret-key-change-in-production
VITE_APP_ID=your_manus_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# LLM (from Manus)
BUILT_IN_FORGE_API_URL=https://api.manus.im/v1
BUILT_IN_FORGE_API_KEY=your_api_key
VITE_FRONTEND_FORGE_API_KEY=your_frontend_key

# Owner
OWNER_NAME=Dev User
OWNER_OPEN_ID=dev-user-id
EOF
```

### 4. Initialize Database

```bash
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

### 5. Start Development Server

```bash
pnpm dev
```

Open http://localhost:3000 in your browser.

## 🎯 First Steps

### 1. Sign In

Click "Sign In" button and authenticate with Manus OAuth.

### 2. Create a Task

1. Navigate to Tasks
2. Click "Add Task"
3. Enter title, description, and due date
4. Click "Create"

### 3. Create a Goal

1. Navigate to Goals
2. Click "Add Goal"
3. Set title, progress (0-100%), and target date
4. Click "Create"

### 4. Chat with AI Mentor

1. Navigate to AI Mentor
2. Type a question (e.g., "How can I improve my productivity?")
3. Press Enter or click Send
4. AI Mentor responds with personalized guidance

## 📝 Common Commands

### Development

```bash
# Start dev server
pnpm dev

# Type check
pnpm check

# Format code
pnpm format

# Run tests
pnpm test

# Build for production
pnpm build

# Start production server
pnpm start
```

### Database

```bash
# Generate migration from schema changes
pnpm drizzle-kit generate

# Apply migrations
pnpm drizzle-kit migrate

# View database UI
pnpm drizzle-kit studio
```

## 🗂️ Project Structure

```
client/src/
├── pages/           # Page components
├── components/      # Reusable components
├── hooks/          # Custom hooks
├── contexts/       # React contexts
└── lib/            # Utilities

server/
├── routers.ts      # API endpoints
├── db.ts           # Database queries
└── _core/          # Framework setup

drizzle/
└── schema.ts       # Database schema
```

## 🔧 Making Changes

### Add a New Page

1. Create `client/src/pages/NewPage.tsx`
2. Add route in `client/src/App.tsx`
3. Add navigation item in `client/src/components/DashboardLayout.tsx`

### Add a New API Endpoint

1. Add function in `server/db.ts`
2. Add procedure in `server/routers.ts`
3. Call from component with `trpc.*.useQuery/useMutation()`

### Update Database Schema

1. Edit `drizzle/schema.ts`
2. Run `pnpm drizzle-kit generate`
3. Review generated SQL in `drizzle/migrations/`
4. Apply migration

## 🐛 Debugging

### View Logs

```bash
# Dev server logs
tail -f .manus-logs/devserver.log

# Browser console
# Open DevTools (F12) → Console tab

# Network requests
# DevTools → Network tab
```

### Debug Database

```bash
# Open database UI
pnpm drizzle-kit studio

# Or use MySQL client
mysql -u root -p nexora
```

### Debug API

```bash
# Add console.log in server code
console.log("Debug info:", data);

# View in dev server logs
# Check .manus-logs/devserver.log
```

## 📚 Learning Resources

- **React**: https://react.dev
- **TypeScript**: https://www.typescriptlang.org/docs
- **tRPC**: https://trpc.io/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Drizzle ORM**: https://orm.drizzle.team/docs

## 🚀 Next Steps

1. **Read full README**: `README.md`
2. **Explore codebase**: Start with `client/src/App.tsx`
3. **Understand architecture**: Check `server/routers.ts`
4. **Run tests**: `pnpm test`
5. **Deploy**: Follow `DEPLOYMENT.md`

## ❓ FAQ

**Q: How do I change the database?**
A: Update `DATABASE_URL` in `.env.local` to point to your MySQL/TiDB instance.

**Q: How do I add a new user role?**
A: Edit the `role` enum in `drizzle/schema.ts`, generate migration, and update procedures.

**Q: How do I customize the AI Mentor?**
A: Edit the system prompt in `server/routers.ts` under the `aiMentor.chat` procedure.

**Q: How do I add authentication to a route?**
A: Use `protectedProcedure` instead of `publicProcedure` in `server/routers.ts`.

**Q: How do I deploy to production?**
A: Follow `DEPLOYMENT.md` for your chosen platform (Manus, Vercel, Railway, etc.).

## 🆘 Getting Help

1. Check `README.md` for detailed documentation
2. Review `GITHUB_SETUP.md` for GitHub workflow
3. Check `DEPLOYMENT.md` for deployment issues
4. Search existing GitHub issues
5. Create a new GitHub issue with details

---

**Happy coding! 🎉**
