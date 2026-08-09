# NEXORA — Your Personal Growth Operating System

**Built by ZaRion**

NEXORA is a modern, AI-powered personal productivity platform that helps users manage tasks, track long-term goals, and receive personalized guidance through an intelligent AI Mentor. Built with a premium, futuristic design and powered by Google Gemini, NEXORA consolidates personal growth management into one beautiful, intuitive application.

## 🌟 Features

### Core Modules

**1. User Authentication**
- Secure sign-in with Manus OAuth
- Session persistence across all modules
- Role-based access control (user/admin)

**2. Dashboard Overview**
- Real-time statistics: active tasks, completion rates, goal progress
- Quick-action shortcuts to key sections
- Visual summary of recent tasks and goal progress

**3. Task Management**
- Full CRUD operations (Create, Read, Update, Delete)
- Task lifecycle states: **Pending**, **Completed**, **Overdue**
- Due dates, descriptions, and smart filtering
- Toggle task completion with one click
- User-scoped data (private to logged-in user)

**4. Goal Tracking**
- Create and manage long-term objectives
- Numerical progress sliders (0–100%)
- Visual progress bars for quick assessment
- Target dates for goal milestones
- Real-time progress updates

**5. AI Mentor (Powered by Google Gemini)**
- Context-aware chat interface
- Retrieves active tasks and goals before generating responses
- Personalized productivity and growth guidance
- Markdown-formatted responses with streaming support
- Chat history persistence

### Design & UX

- **Premium Gradient Background**: Deep violet to vibrant teal aesthetic
- **Dark Theme**: Modern, eye-friendly interface
- **Responsive Sidebar Navigation**: Works seamlessly on all screen sizes
- **Polished Components**: shadcn/ui + Tailwind CSS 4 for consistent styling
- **Accessibility**: Keyboard navigation, focus management, semantic HTML

## 🛠 Tech Stack

### Frontend
- **React 19** — Modern UI framework
- **Tailwind CSS 4** — Utility-first styling
- **shadcn/ui** — High-quality component library
- **Wouter** — Lightweight routing
- **Streamdown** — Markdown rendering with streaming support

### Backend
- **Express 4** — Web server framework
- **tRPC 11** — End-to-end typesafe APIs
- **Zod** — Schema validation
- **Drizzle ORM** — Type-safe database queries

### Database
- **MySQL/TiDB** — Relational database
- **Drizzle Kit** — Schema management and migrations

### AI Integration
- **Google Gemini** — LLM for AI Mentor
- **Manus Built-in LLM API** — Unified LLM interface

### Authentication
- **Manus OAuth** — Secure authentication
- **JWT Sessions** — Session management

## 📋 Project Structure

```
nexora-academic-mvp/
├── client/                          # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/                   # Page components
│   │   │   ├── Home.tsx             # Landing page
│   │   │   ├── Dashboard.tsx        # Overview dashboard
│   │   │   ├── Tasks.tsx            # Task management
│   │   │   ├── Goals.tsx            # Goal tracking
│   │   │   ├── AIMentor.tsx         # AI Mentor chat
│   │   │   └── NotFound.tsx         # 404 page
│   │   ├── components/              # Reusable components
│   │   │   ├── DashboardLayout.tsx  # Main layout shell
│   │   │   ├── AIChatBox.tsx        # Chat component
│   │   │   └── ui/                  # shadcn/ui components
│   │   ├── contexts/                # React contexts
│   │   ├── hooks/                   # Custom hooks
│   │   ├── lib/
│   │   │   └── trpc.ts              # tRPC client setup
│   │   ├── App.tsx                  # Route definitions
│   │   ├── main.tsx                 # React entry point
│   │   └── index.css                # Global styles
│   ├── index.html                   # HTML template
│   └── public/                      # Static assets (favicon, robots.txt)
│
├── server/                          # Backend (Express + tRPC)
│   ├── routers.ts                   # tRPC procedure definitions
│   ├── db.ts                        # Database query helpers
│   ├── storage.ts                   # S3 storage helpers
│   ├── auth.logout.test.ts          # Example test
│   └── _core/                       # Framework internals
│       ├── index.ts                 # Server entry point
│       ├── context.ts               # tRPC context
│       ├── trpc.ts                  # tRPC setup
│       ├── oauth.ts                 # OAuth handling
│       ├── llm.ts                   # LLM integration
│       ├── env.ts                   # Environment variables
│       └── ...                      # Other core modules
│
├── drizzle/                         # Database schema
│   ├── schema.ts                    # Table definitions
│   ├── migrations/                  # SQL migration files
│   └── relations.ts                 # Relationships
│
├── shared/                          # Shared types & constants
│   ├── types.ts                     # Type definitions
│   └── const.ts                     # Constants
│
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── vite.config.ts                   # Vite config
├── vitest.config.ts                 # Vitest config
├── drizzle.config.ts                # Drizzle config
└── README.md                        # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **pnpm** 10+
- **MySQL** 8.0+ or **TiDB** compatible database
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ZaRion/nexora-academic-mvp.git
   cd nexora-academic-mvp
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the project root:
   ```env
   # Database
   DATABASE_URL=mysql://user:password@localhost:3306/nexora

   # Authentication
   JWT_SECRET=your_jwt_secret_here
   VITE_APP_ID=your_manus_app_id
   OAUTH_SERVER_URL=https://api.manus.im
   VITE_OAUTH_PORTAL_URL=https://portal.manus.im

   # LLM Integration
   BUILT_IN_FORGE_API_URL=https://api.manus.im/v1
   BUILT_IN_FORGE_API_KEY=your_api_key
   VITE_FRONTEND_FORGE_API_KEY=your_frontend_key

   # Owner Info
   OWNER_NAME=Your Name
   OWNER_OPEN_ID=your_open_id

   # Analytics (optional)
   VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
   VITE_ANALYTICS_WEBSITE_ID=your_website_id
   ```

4. **Initialize the database**
   ```bash
   pnpm drizzle-kit generate
   pnpm drizzle-kit migrate
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```

   The application will be available at `http://localhost:3000`

## 📖 Development Workflow

### Adding a New Feature

1. **Update the database schema** (`drizzle/schema.ts`)
   ```typescript
   export const newTable = mysqlTable("new_table", {
     id: int("id").autoincrement().primaryKey(),
     // ... columns
   });
   ```

2. **Generate migration**
   ```bash
   pnpm drizzle-kit generate
   ```

3. **Review and apply migration** (via `webdev_execute_sql` in Manus, or manually)

4. **Add query helpers** (`server/db.ts`)
   ```typescript
   export async function getNewItems(userId: number) {
     const db = await getDb();
     return db.select().from(newTable).where(eq(newTable.userId, userId));
   }
   ```

5. **Create tRPC procedures** (`server/routers.ts`)
   ```typescript
   newFeature: router({
     list: protectedProcedure.query(({ ctx }) =>
       getNewItems(ctx.user.id)
     ),
     create: protectedProcedure
       .input(z.object({ /* validation */ }))
       .mutation(async ({ ctx, input }) => {
         // implementation
       }),
   }),
   ```

6. **Build UI components** (`client/src/pages/NewFeature.tsx`)
   ```typescript
   const { data } = trpc.newFeature.list.useQuery();
   const mutation = trpc.newFeature.create.useMutation();
   ```

7. **Write tests** (`server/newfeature.test.ts`)
   ```typescript
   describe("newFeature", () => {
     it("should create and list items", async () => {
       // test implementation
     });
   });
   ```

8. **Run tests**
   ```bash
   pnpm test
   ```

### Code Style & Linting

- **Format code** (Prettier)
  ```bash
  pnpm format
  ```

- **Type check**
  ```bash
  pnpm check
  ```

- **Run tests**
  ```bash
  pnpm test
  ```

## 🔐 Authentication & Authorization

### User Roles

- **User**: Default role for authenticated users
- **Admin**: Elevated permissions (managed via database)

### Protecting Routes

**Backend (tRPC)**
```typescript
import { protectedProcedure, adminProcedure } from "./_core/trpc";

// Protected: requires authentication
protectedProcedure.query(({ ctx }) => {
  // ctx.user is guaranteed to exist
});

// Admin-only
adminProcedure.mutation(({ ctx }) => {
  // Only admins can access
});
```

**Frontend (React)**
```typescript
import { useAuth } from "@/_core/hooks/useAuth";

function AdminPanel() {
  const { user } = useAuth();
  
  if (user?.role !== "admin") {
    return <div>Access denied</div>;
  }
  
  return <div>Admin content</div>;
}
```

## 🤖 AI Mentor Integration

The AI Mentor uses Google Gemini to provide personalized guidance based on user context.

### How It Works

1. User submits a message
2. System retrieves user's active tasks and goals
3. Context is assembled into a structured prompt
4. Gemini generates a response
5. Response is streamed to the UI and saved to chat history

### Example Prompt Structure

```
You are NEXORA's AI Mentor, a personal growth advisor built by ZaRion.
You help users optimize their productivity, achieve their goals, and maintain focus.

User's Active Tasks: Complete project (Pending, due 2026-08-15); Review code (Completed)
User's Active Goals: Learn TypeScript (75% complete, target 2026-09-01)

User's question: How can I improve my productivity?
```

### Customizing the AI Mentor

Edit the system prompt in `server/routers.ts`:
```typescript
const systemPrompt = `You are NEXORA's AI Mentor...`;
```

## 📦 Building for Production

### Build the application

```bash
pnpm build
```

This creates:
- `dist/index.js` — Production server bundle
- `dist/client/` — Optimized frontend assets

### Environment Variables for Production

Ensure all required environment variables are set in your production environment:
- `DATABASE_URL` — Production database connection
- `JWT_SECRET` — Secure random string (minimum 32 characters)
- `VITE_APP_ID`, `OAUTH_SERVER_URL` — OAuth configuration
- `BUILT_IN_FORGE_API_KEY` — LLM API key

### Start Production Server

```bash
pnpm start
```

## 🚀 Deployment

### Deploy to Manus (Recommended)

The application is pre-configured for Manus hosting with auto-publish enabled.

1. **Save a checkpoint** (automatically publishes)
   ```bash
   # In Manus Management UI or via API
   ```

2. **Access your live domain**
   - Default: `zarionmvp-gkr3d7nr.manus.space`
   - Custom domain: Configure in Manus Settings → Domains

### Deploy to Other Platforms

#### Vercel / Netlify (Frontend Only)

```bash
pnpm build
# Deploy dist/client/ to your platform
```

#### Docker

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

Build and run:
```bash
docker build -t nexora .
docker run -p 3000:3000 nexora
```

#### Railway / Render

1. Connect your GitHub repository
2. Set environment variables in platform settings
3. Deploy (platform auto-detects Node.js app)

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  openId VARCHAR(64) UNIQUE NOT NULL,
  name TEXT,
  email VARCHAR(320),
  loginMethod VARCHAR(64),
  role ENUM('user', 'admin') DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  lastSignedIn TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed TINYINT(1) DEFAULT 0,
  dueDate DATETIME,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

### Goals Table
```sql
CREATE TABLE goals (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  progress INT DEFAULT 0,
  targetDate DATETIME,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

### Chat Messages Table
```sql
CREATE TABLE chatMessages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  role ENUM('user', 'assistant') NOT NULL,
  content LONGTEXT NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

## 🧪 Testing

### Run All Tests

```bash
pnpm test
```

### Run Tests in Watch Mode

```bash
pnpm test -- --watch
```

### Test Coverage

```bash
pnpm test -- --coverage
```

### Example Test

```typescript
import { describe, it, expect } from "vitest";
import { appRouter } from "./routers";

describe("tasks", () => {
  it("should create a task", async () => {
    const ctx = { user: { id: 1 } };
    const caller = appRouter.createCaller(ctx);
    
    const task = await caller.tasks.create({
      title: "Test task",
      description: "A test task",
    });
    
    expect(task).toHaveProperty("id");
    expect(task.title).toBe("Test task");
  });
});
```

## 🐛 Troubleshooting

### Database Connection Issues

**Error**: `ECONNREFUSED 127.0.0.1:3306`

**Solution**: Ensure MySQL is running and `DATABASE_URL` is correct
```bash
# Check MySQL status
mysql -u root -p -e "SELECT 1;"
```

### OAuth Redirect Issues

**Error**: Redirect URI mismatch

**Solution**: Verify OAuth configuration in Manus settings matches your deployment URL

### AI Mentor Not Responding

**Error**: 500 error from AI Mentor

**Solution**: Check LLM API credentials and rate limits
```bash
# Test API connectivity
curl -H "Authorization: Bearer $BUILT_IN_FORGE_API_KEY" \
  $BUILT_IN_FORGE_API_URL/v1/models
```

### Build Errors

**Error**: TypeScript compilation errors

**Solution**: Run type check and fix issues
```bash
pnpm check
```

## 📝 API Documentation

### tRPC Endpoints

All endpoints are type-safe and automatically documented. Access the tRPC playground at `/trpc/panel` (development only).

#### Authentication
- `auth.me` — Get current user
- `auth.logout` — Sign out

#### Tasks
- `tasks.list` — Get user's tasks
- `tasks.create` — Create a new task
- `tasks.update` — Update a task
- `tasks.delete` — Delete a task

#### Goals
- `goals.list` — Get user's goals
- `goals.create` — Create a new goal
- `goals.update` — Update a goal
- `goals.delete` — Delete a goal

#### AI Mentor
- `aiMentor.chat` — Send message to AI Mentor
- `aiMentor.history` — Get chat history

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Code Standards

- Follow the existing code style
- Write tests for new features
- Update documentation as needed
- Ensure all tests pass (`pnpm test`)
- Run formatter (`pnpm format`)

## 📄 License

This project is licensed under the MIT License — see the LICENSE file for details.

## 🙋 Support

For issues, questions, or feature requests:

1. **Check existing issues** on GitHub
2. **Create a new issue** with detailed description
3. **Contact ZaRion** — support@zarion.dev

## 🔗 Links

- **Live Demo**: https://zarionmvp-gkr3d7nr.manus.space
- **GitHub Repository**: https://github.com/ZaRion/nexora-academic-mvp
- **ZaRion Website**: https://zarion.dev
- **Documentation**: https://docs.nexora.dev

---

**Built with ❤️ by ZaRion**

*NEXORA — Master Your Growth*
