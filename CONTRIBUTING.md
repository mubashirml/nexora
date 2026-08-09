# Contributing to NEXORA

Thank you for your interest in contributing to NEXORA! This guide will help you get started.

## 🤝 Code of Conduct

We are committed to providing a welcoming and inspiring community for all. Please read our [Code of Conduct](CODE_OF_CONDUCT.md).

## 📋 Before You Start

1. **Fork the repository** on GitHub
2. **Clone your fork** locally
3. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
4. **Make your changes**
5. **Push to your fork** (`git push origin feature/amazing-feature`)
6. **Create a Pull Request**

## 🐛 Reporting Bugs

### Before Submitting a Bug Report

- Check if the issue already exists
- Collect information:
  - Browser/OS version
  - Steps to reproduce
  - Expected vs actual behavior
  - Screenshots/error messages

### How to Submit a Bug Report

1. Go to GitHub Issues
2. Click "New Issue"
3. Choose "Bug report" template
4. Fill in all required fields
5. Submit

**Example:**
```markdown
## Description
AI Mentor returns 500 error when no tasks exist

## Steps to Reproduce
1. Sign in with no tasks created
2. Navigate to AI Mentor
3. Send a message

## Expected Behavior
AI Mentor should respond with guidance

## Actual Behavior
500 Internal Server Error

## Environment
- Browser: Chrome 120
- OS: macOS 14
```

## 🎯 Suggesting Enhancements

### Before Submitting

- Check if feature already exists
- Consider if it aligns with project goals
- Think about implementation approach

### How to Submit

1. Go to GitHub Issues
2. Click "New Issue"
3. Choose "Feature request" template
4. Describe the feature and use case
5. Submit

**Example:**
```markdown
## Description
Add dark/light theme toggle to NEXORA

## Use Case
Users working at night would benefit from a light theme option

## Proposed Solution
Add theme toggle in user profile settings

## Additional Context
Similar to GitHub's theme switcher
```

## 💻 Contributing Code

### Setup Development Environment

```bash
# Clone your fork
git clone https://github.com/YourUsername/nexora-academic-mvp.git
cd nexora-academic-mvp

# Add upstream remote
git remote add upstream git@github.com:OriginalOwner/nexora-academic-mvp.git

# Install dependencies
pnpm install

# Create feature branch
git checkout -b feature/amazing-feature
```

### Code Style

We follow these conventions:

#### TypeScript/JavaScript

```typescript
// Use const by default
const value = 42;

// Use meaningful names
const calculateTaskCompletionRate = (tasks: Task[]) => {
  // implementation
};

// Use type annotations
interface Task {
  id: number;
  title: string;
  completed: boolean;
}

// Use arrow functions
const handleClick = () => {
  // implementation
};
```

#### React Components

```typescript
// Use functional components
export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);

  return (
    <div className="space-y-4">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}

// Use custom hooks for logic
function useTaskFilters() {
  const [filter, setFilter] = useState("all");
  // implementation
  return { filter, setFilter };
}
```

#### CSS/Tailwind

```typescript
// Use Tailwind utilities
<div className="flex items-center gap-4 p-4 rounded-lg bg-slate-800">
  <span className="text-white font-semibold">Title</span>
</div>

// Use semantic color classes
<button className="bg-primary text-primary-foreground hover:bg-primary/90">
  Click me
</button>

// Avoid inline styles
// ❌ Bad: style={{ color: 'red' }}
// ✅ Good: className="text-red-500"
```

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): subject

body

footer
```

**Types:**
- `feat` — New feature
- `fix` — Bug fix
- `docs` — Documentation
- `style` — Code style (no logic change)
- `refactor` — Code refactoring
- `perf` — Performance improvement
- `test` — Tests
- `chore` — Build, dependencies

**Examples:**
```bash
git commit -m "feat(tasks): Add task filtering by status"
git commit -m "fix(auth): Resolve session timeout issue"
git commit -m "docs(readme): Update installation instructions"
git commit -m "refactor(db): Extract query helpers to separate file"
```

### Writing Tests

Write tests for all new features:

```typescript
import { describe, it, expect } from "vitest";
import { appRouter } from "./routers";

describe("tasks", () => {
  it("should create a task with valid input", async () => {
    const ctx = { user: { id: 1 } };
    const caller = appRouter.createCaller(ctx);

    const task = await caller.tasks.create({
      title: "Test task",
      description: "A test task",
    });

    expect(task).toHaveProperty("id");
    expect(task.title).toBe("Test task");
  });

  it("should not create task without title", async () => {
    const ctx = { user: { id: 1 } };
    const caller = appRouter.createCaller(ctx);

    expect(
      caller.tasks.create({
        title: "",
        description: "No title",
      })
    ).rejects.toThrow();
  });
});
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test -- --watch

# Run specific test file
pnpm test -- tasks.test.ts

# Run with coverage
pnpm test -- --coverage
```

### Formatting & Linting

```bash
# Format code
pnpm format

# Type check
pnpm check

# Both
pnpm format && pnpm check
```

## 📝 Pull Request Process

### Before Submitting

1. **Update your branch** with latest changes
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run tests**
   ```bash
   pnpm test
   ```

3. **Format code**
   ```bash
   pnpm format
   ```

4. **Type check**
   ```bash
   pnpm check
   ```

5. **Build**
   ```bash
   pnpm build
   ```

### Submitting PR

1. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

2. **Create Pull Request**
   - Go to GitHub
   - Click "Compare & pull request"
   - Fill in PR template
   - Submit

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Fixes #123

## Testing
- [ ] Unit tests added
- [ ] Manual testing done
- [ ] No new warnings

## Checklist
- [ ] Code follows style guide
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] Tests pass locally
- [ ] No new console errors
```

### PR Review Process

1. **Automated checks** run (tests, linting)
2. **Code review** by maintainers
3. **Feedback** provided if needed
4. **Approval** once ready
5. **Merge** to main branch

## 🎓 Development Guidelines

### Adding a New Feature

1. **Create issue** describing the feature
2. **Discuss approach** with maintainers
3. **Create branch** from latest main
4. **Implement feature** with tests
5. **Update documentation**
6. **Submit PR** with clear description

### Updating Dependencies

1. **Check for breaking changes**
   ```bash
   npm outdated
   ```

2. **Update carefully**
   ```bash
   pnpm update package-name
   ```

3. **Test thoroughly**
   ```bash
   pnpm test
   ```

4. **Document changes** in PR

### Database Schema Changes

1. **Edit `drizzle/schema.ts`**
2. **Generate migration**
   ```bash
   pnpm drizzle-kit generate
   ```

3. **Review generated SQL**
4. **Test migration** locally
5. **Include migration** in PR

## 📚 Documentation

### Update README

For significant changes, update `README.md`:

```markdown
## New Feature

Description of the feature

### Usage

```typescript
// Code example
```

### API

- `endpoint` — Description
```

### Add Code Comments

```typescript
// Complex logic needs explanation
// This function optimizes task queries by caching results
export async function getCachedTasks(userId: number) {
  // Check cache first
  const cached = await redis.get(`tasks:${userId}`);
  if (cached) return JSON.parse(cached);

  // Fetch from database if not cached
  const tasks = await db.select().from(tasks)
    .where(eq(tasks.userId, userId));

  // Store in cache for 1 hour
  await redis.setex(`tasks:${userId}`, 3600, JSON.stringify(tasks));
  return tasks;
}
```

## 🚀 Release Process

Maintainers follow this process for releases:

1. **Update version** in `package.json`
2. **Update CHANGELOG**
3. **Create git tag**
   ```bash
   git tag -a v1.0.0 -m "Release v1.0.0"
   ```

4. **Push tag**
   ```bash
   git push origin v1.0.0
   ```

5. **Create GitHub release** with notes
6. **Deploy** to production

## 📞 Getting Help

- **Questions**: Create GitHub Discussion
- **Issues**: Create GitHub Issue
- **Chat**: Join our Discord/Slack (if available)
- **Email**: support@zarion.dev

## 🎉 Recognition

Contributors are recognized in:

- `CONTRIBUTORS.md` file
- GitHub contributors page
- Release notes

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to NEXORA! 🙏**
