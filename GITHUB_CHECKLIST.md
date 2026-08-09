# GitHub Push Checklist

Complete checklist before pushing NEXORA to GitHub.

## ✅ Pre-Push Verification

### 1. Code Quality
- [ ] Run `pnpm format` — Code is properly formatted
- [ ] Run `pnpm check` — No TypeScript errors
- [ ] Run `pnpm test` — All tests pass
- [ ] Run `pnpm build` — Build succeeds without errors
- [ ] No console.log statements left in production code
- [ ] No commented-out code blocks

### 2. Git Configuration
- [ ] Git user configured: `git config --global user.name`
- [ ] Git email configured: `git config --global user.email`
- [ ] SSH key added to GitHub (or HTTPS token ready)
- [ ] SSH connection verified: `ssh -T git@github.com`

### 3. Repository Setup
- [ ] GitHub repository created
- [ ] Repository URL copied
- [ ] `.gitignore` properly configured
- [ ] No sensitive files will be committed

### 4. Environment & Secrets
- [ ] `.env.local` is in `.gitignore`
- [ ] No API keys in code
- [ ] No passwords in configuration files
- [ ] `JWT_SECRET` not committed
- [ ] Database credentials not in repository

### 5. Documentation
- [ ] `README.md` is complete and accurate
- [ ] `QUICKSTART.md` has correct setup steps
- [ ] `DEPLOYMENT.md` covers all platforms
- [ ] `CONTRIBUTING.md` is clear and welcoming
- [ ] `GITHUB_SETUP.md` has step-by-step instructions
- [ ] `LICENSE` file present (MIT)
- [ ] `CODE_OF_CONDUCT.md` present

### 6. Project Files
- [ ] `package.json` has correct project name
- [ ] `package.json` has correct description
- [ ] `package.json` version is set correctly
- [ ] `tsconfig.json` is properly configured
- [ ] `vite.config.ts` is correct
- [ ] `.prettierrc` and `.prettierignore` present

### 7. Git History
- [ ] Initial commit message is clear and descriptive
- [ ] No merge conflicts
- [ ] No untracked files (except node_modules, dist, etc.)
- [ ] No large files (>100MB)
- [ ] Clean commit history

## 🚀 Step-by-Step Push Guide

### Step 1: Verify Everything

```bash
# Check status
git status

# Verify no uncommitted changes
git diff

# Check commit history
git log --oneline -5
```

### Step 2: Final Checks

```bash
# Format code
pnpm format

# Type check
pnpm check

# Run tests
pnpm test

# Build
pnpm build
```

### Step 3: Stage Changes

```bash
# Stage all files
git add .

# Verify staged files
git status
```

### Step 4: Create Commit

```bash
# Create initial commit
git commit -m "Initial commit: NEXORA - Personal Growth Operating System

- Task management with lifecycle states (Pending, Completed, Overdue)
- Goal tracking with progress sliders (0-100%)
- AI Mentor powered by Google Gemini
- Premium gradient UI with dark theme
- Full authentication and user scoping
- Responsive sidebar navigation
- Complete documentation and deployment guides"
```

### Step 5: Connect Remote

```bash
# Set branch name to main
git branch -M main

# Add remote (replace with your username)
git remote add origin git@github.com:YourUsername/nexora-academic-mvp.git

# Verify remote
git remote -v
```

### Step 6: Push to GitHub

```bash
# Push to GitHub
git push -u origin main

# Verify push was successful
git log --oneline -1
```

### Step 7: Create Release Tag

```bash
# Create tag
git tag -a v1.0.0 -m "NEXORA v1.0.0 - Initial Release"

# Push tag
git push origin v1.0.0

# Verify tag
git tag -l
```

## 📋 Post-Push Verification

After pushing, verify on GitHub:

- [ ] Repository is visible at `https://github.com/YourUsername/nexora-academic-mvp`
- [ ] All files are present
- [ ] README.md displays correctly
- [ ] Commit history shows initial commit
- [ ] Tags appear in Releases section
- [ ] No sensitive files are visible
- [ ] Branch protection rules can be configured
- [ ] Issues/PR templates can be added

## 🔧 GitHub Repository Configuration

### 1. Add Topics

1. Go to repository page
2. Click "Add topics" (right sidebar)
3. Add: `productivity`, `task-management`, `goal-tracking`, `ai-mentor`, `gemini`, `react`, `typescript`, `trpc`

### 2. Configure Settings

1. Go to Settings
2. **General**:
   - [ ] Description: "NEXORA — Your Personal Growth Operating System. Built by ZaRion."
   - [ ] Website: https://nexora.dev (if applicable)
   - [ ] Enable Discussions
   - [ ] Enable Sponsorships

3. **Branches**:
   - [ ] Set default branch to `main`
   - [ ] Add branch protection rules for `main`

4. **Code Security**:
   - [ ] Enable Dependabot alerts
   - [ ] Enable Dependabot security updates

5. **Collaborators**:
   - [ ] Add team members with appropriate permissions

### 3. Add Issue Templates

Create `.github/ISSUE_TEMPLATE/bug_report.md`:

```markdown
---
name: Bug report
about: Create a report to help us improve
title: ''
labels: 'bug'
assignees: ''

---

## Description
Brief description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- Browser: 
- OS: 
- Version: 

## Screenshots
If applicable, add screenshots
```

Create `.github/ISSUE_TEMPLATE/feature_request.md`:

```markdown
---
name: Feature request
about: Suggest an idea for this project
title: ''
labels: 'enhancement'
assignees: ''

---

## Description
Clear description of the feature

## Use Case
Why this feature is needed

## Proposed Solution
How it could be implemented

## Alternatives
Other approaches considered
```

### 4. Add GitHub Actions Workflow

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

## 🎯 Troubleshooting

### Issue: "fatal: not a git repository"

```bash
# Solution: Initialize git
git init
```

### Issue: "Permission denied (publickey)"

```bash
# Solution: Set up SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"
# Add to GitHub (Settings → SSH Keys)
```

### Issue: "remote origin already exists"

```bash
# Solution: Remove and re-add
git remote remove origin
git remote add origin git@github.com:YourUsername/nexora-academic-mvp.git
```

### Issue: Large files causing push to fail

```bash
# Solution: Check file sizes
find . -size +100M

# Remove large files from git history if needed
git filter-branch --tree-filter 'rm -f large-file.zip' HEAD
```

## 📞 Support

If you encounter issues:

1. Check GitHub's official documentation
2. Review troubleshooting section above
3. Contact ZaRion support: support@zarion.dev

---

**Ready to push? Follow this checklist and you're good to go! 🚀**
