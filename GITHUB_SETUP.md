# GitHub Setup & Push Guidelines for NEXORA

Complete step-by-step guide to push the NEXORA project to GitHub with proper configuration.

## 📋 Prerequisites

Before starting, ensure you have:

- ✅ GitHub account (create at https://github.com if needed)
- ✅ Git installed locally (`git --version` to verify)
- ✅ SSH key configured (or use HTTPS with personal access token)
- ✅ Repository created on GitHub (or will create one)

## 🔑 Step 1: Configure Git Locally

### 1.1 Set Your Git Identity

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

**Verify configuration:**
```bash
git config --global --list
```

### 1.2 Generate SSH Key (Recommended)

```bash
ssh-keygen -t ed25519 -C "your.email@example.com"
```

**When prompted:**
- Press Enter for default location (`~/.ssh/id_ed25519`)
- Enter a secure passphrase (or press Enter for no passphrase)

**Verify SSH key:**
```bash
cat ~/.ssh/id_ed25519.pub
```

### 1.3 Add SSH Key to GitHub

1. Copy the SSH public key from above
2. Go to GitHub → Settings → SSH and GPG keys
3. Click "New SSH key"
4. Paste your key and click "Add SSH key"

**Test SSH connection:**
```bash
ssh -T git@github.com
```

You should see: `Hi [username]! You've successfully authenticated...`

## 🏗️ Step 2: Create GitHub Repository

### 2.1 Create Repository on GitHub

1. Go to https://github.com/new
2. **Repository name**: `nexora-academic-mvp`
3. **Description**: "NEXORA — Your Personal Growth Operating System. Built by ZaRion."
4. **Visibility**: Choose "Public" or "Private"
5. **Initialize repository**: Leave unchecked (we'll push existing code)
6. Click "Create repository"

### 2.2 Copy Repository URL

After creation, you'll see your repository URL:
- **SSH**: `git@github.com:YourUsername/nexora-academic-mvp.git`
- **HTTPS**: `https://github.com/YourUsername/nexora-academic-mvp.git`

## 📁 Step 3: Initialize Git in Project

Navigate to your project directory:

```bash
cd /home/ubuntu/zarion-academic-mvp
```

### 3.1 Initialize Git Repository

```bash
git init
```

### 3.2 Create `.gitignore` File

The project should already have `.gitignore`, but verify it includes:

```bash
cat .gitignore
```

**Should contain:**
```
node_modules/
dist/
.env
.env.local
.DS_Store
*.log
.vscode/
.idea/
.manus-logs/
```

If missing, create/update it:

```bash
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
pnpm-lock.yaml
yarn.lock
package-lock.json

# Build outputs
dist/
.next/
build/

# Environment variables
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Manus-specific
.manus-logs/
.manus-cache/

# OS
Thumbs.db
.DS_Store
EOF
```

### 3.3 Create `.gitattributes` (Optional)

For consistent line endings across platforms:

```bash
cat > .gitattributes << 'EOF'
* text=auto
*.js text eol=lf
*.ts text eol=lf
*.tsx text eol=lf
*.json text eol=lf
*.md text eol=lf
EOF
```

## 📝 Step 4: Stage and Commit Files

### 4.1 Check Git Status

```bash
git status
```

You should see all project files listed as "Untracked files".

### 4.2 Stage All Files

```bash
git add .
```

### 4.3 Create Initial Commit

```bash
git commit -m "Initial commit: NEXORA - Personal Growth Operating System

- Task management with lifecycle states (Pending, Completed, Overdue)
- Goal tracking with progress sliders (0-100%)
- AI Mentor powered by Google Gemini
- Premium gradient UI with dark theme
- Full authentication and user scoping
- Responsive sidebar navigation"
```

### 4.4 Verify Commit

```bash
git log --oneline
```

You should see your commit.

## 🔗 Step 5: Connect Remote Repository

### 5.1 Add Remote Origin

Replace `YourUsername` with your GitHub username:

**Using SSH (Recommended):**
```bash
git remote add origin git@github.com:YourUsername/nexora-academic-mvp.git
```

**Using HTTPS:**
```bash
git remote add origin https://github.com/YourUsername/nexora-academic-mvp.git
```

### 5.2 Verify Remote

```bash
git remote -v
```

You should see:
```
origin  git@github.com:YourUsername/nexora-academic-mvp.git (fetch)
origin  git@github.com:YourUsername/nexora-academic-mvp.git (push)
```

## 🚀 Step 6: Push to GitHub

### 6.1 Set Upstream Branch

```bash
git branch -M main
```

This renames the default branch to `main`.

### 6.2 Push to GitHub

```bash
git push -u origin main
```

**First time push** will prompt for authentication:
- **SSH**: Enter your SSH key passphrase (if set)
- **HTTPS**: Enter your GitHub personal access token

### 6.3 Verify Push

Visit your GitHub repository: `https://github.com/YourUsername/nexora-academic-mvp`

You should see all your files and the commit message.

## 📌 Step 7: Add Repository Topics (Optional)

On GitHub repository page:

1. Click "Add topics" (right sidebar)
2. Add relevant topics:
   - `productivity`
   - `task-management`
   - `goal-tracking`
   - `ai-mentor`
   - `gemini`
   - `react`
   - `typescript`
   - `trpc`
   - `tailwindcss`

## 🏷️ Step 8: Create Release (Optional)

### 8.1 Create a Git Tag

```bash
git tag -a v1.0.0 -m "NEXORA v1.0.0 - Initial Release

Features:
- Task management with lifecycle states
- Goal tracking with progress visualization
- AI Mentor powered by Google Gemini
- Premium gradient UI design
- Full user authentication
- Responsive dashboard layout"
```

### 8.2 Push Tags to GitHub

```bash
git push origin v1.0.0
```

### 8.3 Create Release on GitHub

1. Go to your repository
2. Click "Releases" (right sidebar)
3. Click "Create a new release"
4. Select tag `v1.0.0`
5. Add release notes and click "Publish release"

## 📊 Step 9: Ongoing Development Workflow

### Making Changes

After making code changes:

```bash
# Check what changed
git status

# Stage changes
git add .

# Commit with descriptive message
git commit -m "feat: Add new feature description

- Detailed change 1
- Detailed change 2
- Fixes #123"

# Push to GitHub
git push origin main
```

### Commit Message Format

Follow conventional commits:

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
- `chore` — Build, dependencies, etc.

**Examples:**
```bash
git commit -m "feat(tasks): Add task filtering by status"
git commit -m "fix(auth): Resolve session timeout issue"
git commit -m "docs: Update README with deployment guide"
```

## 🔄 Step 10: Collaboration & Pull Requests

### For Team Members

1. **Fork the repository** (on GitHub)
2. **Clone your fork**
   ```bash
   git clone https://github.com/YourUsername/nexora-academic-mvp.git
   cd nexora-academic-mvp
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream git@github.com:OriginalOwner/nexora-academic-mvp.git
   ```

4. **Create feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

5. **Make changes and commit**
   ```bash
   git add .
   git commit -m "feat: Add amazing feature"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Create Pull Request** on GitHub

### Reviewing Pull Requests

1. Go to "Pull Requests" tab
2. Review changes
3. Add comments or approve
4. Click "Merge pull request"

## 🛡️ Step 11: Branch Protection Rules (Optional)

To protect the main branch:

1. Go to repository Settings
2. Click "Branches" (left sidebar)
3. Click "Add rule" under "Branch protection rules"
4. **Branch name pattern**: `main`
5. Enable:
   - ✅ Require a pull request before merging
   - ✅ Require status checks to pass
   - ✅ Require branches to be up to date
6. Click "Create"

## 📋 Step 12: GitHub Actions CI/CD (Optional)

Create `.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - uses: pnpm/action-setup@v2
        with:
          version: 10
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm check
      - run: pnpm test
      - run: pnpm build
```

Push this workflow:

```bash
git add .github/workflows/test.yml
git commit -m "ci: Add GitHub Actions workflow"
git push origin main
```

## ✅ Verification Checklist

After pushing to GitHub, verify:

- ✅ Repository is visible at `https://github.com/YourUsername/nexora-academic-mvp`
- ✅ All files are present
- ✅ README.md displays correctly
- ✅ `.gitignore` is working (no `node_modules/`, `.env`, etc.)
- ✅ Commit history is clean
- ✅ Branch protection rules are set (if applicable)
- ✅ Topics are added
- ✅ License file is present

## 🆘 Troubleshooting

### Error: "fatal: not a git repository"

**Solution**: Initialize git first
```bash
git init
```

### Error: "Permission denied (publickey)"

**Solution**: SSH key not configured
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Add to GitHub (see Step 1.3)
```

### Error: "remote origin already exists"

**Solution**: Remove and re-add remote
```bash
git remote remove origin
git remote add origin git@github.com:YourUsername/nexora-academic-mvp.git
```

### Error: "Updates were rejected because the tip of your current branch is behind"

**Solution**: Pull latest changes first
```bash
git pull origin main
git push origin main
```

### Large files causing issues

**Solution**: Use Git LFS for large files
```bash
git lfs install
git lfs track "*.zip"
git add .gitattributes
git commit -m "chore: Configure Git LFS"
```

## 📚 Additional Resources

- **Git Documentation**: https://git-scm.com/doc
- **GitHub Guides**: https://guides.github.com
- **Conventional Commits**: https://www.conventionalcommits.org
- **GitHub CLI**: https://cli.github.com

## 🎯 Next Steps

After pushing to GitHub:

1. **Share repository URL** with team members
2. **Set up branch protection** for main branch
3. **Configure CI/CD** with GitHub Actions
4. **Create project board** for issue tracking
5. **Enable discussions** for community engagement
6. **Set up GitHub Pages** for documentation (optional)

---

**You're all set! Your NEXORA project is now on GitHub.** 🎉

For questions or issues, refer to GitHub's official documentation or contact ZaRion support.
