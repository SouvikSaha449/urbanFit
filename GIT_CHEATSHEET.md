# Essential Git Cheatsheet & Workflow Guide

A practical, real-world reference for daily software engineering workflows, branch management, inspecting history, and undoing mistakes.

---

## 1. Daily Essentials (The Core Cycle)

```bash
# 1. Check current repository status
git status

# 2. Stage all changes in current working tree
git add .

# 3. Stage a specific file only
git add src/components/layout/Header.jsx

# 4. Commit staged changes with a descriptive message
git commit -m "feat(header): add responsive search toggle"

# 5. Push committed changes to remote
git push

# 6. Pull and merge latest changes from remote
git pull
```

---

## 2. Branching & Switching

Branches isolate your changes so your `main` branch remains stable.

| Action | Command |
|---|---|
| **List local branches** | `git branch` |
| **List all branches (local + remote)** | `git branch -a` |
| **Create and switch to a new branch** | `git checkout -b <branch-name>` |
| **Switch to an existing branch** | `git checkout <branch-name>` or `git switch <branch-name>` |
| **Merge a branch into current branch** | `git merge <branch-name>` |
| **Delete a merged local branch** | `git branch -d <branch-name>` |
| **Force delete an unmerged local branch** | `git branch -D <branch-name>` |
| **Delete a remote branch on GitHub** | `git push origin --delete <branch-name>` |

---

## 3. Remote Synchronization

```bash
# Set upstream branch and push (first push of a new branch)
git push -u origin <branch-name>

# Fetch all branches and commits from remote without merging
git fetch --all

# Prune local references to deleted remote branches
git fetch -p

# View remote repository URLs
git remote -v
```

---

## 4. Inspecting History & Changes

| Action | Command |
|---|---|
| **Compact commit history** | `git log --oneline -n 15` |
| **Visual branch graph** | `git log --graph --oneline --all` |
| **Unstaged line changes** | `git diff` |
| **Staged line changes** | `git diff --staged` |
| **Compare two branches** | `git diff main..feature-branch` |
| **Inspect a specific commit** | `git show <commit-hash>` |
| **See who changed which line** | `git blame <filepath>` |

---

## 5. Stashing (Temporary Shelving)

Use stashing when you need to switch branches immediately without committing half-finished work.

```bash
# Stash current uncommitted changes
git stash

# Stash with a descriptive note
git stash save "WIP: filter drawer redesign"

# View all saved stashes
git stash list

# Re-apply the most recent stash and remove it from list
git stash pop

# Re-apply without removing from stash list
git stash apply

# Drop the most recent stash
git stash drop

# Clear all stashes
git stash clear
```

---

## 6. Undoing Mistakes & Recovery

### A. Discarding Uncommitted Changes
```bash
# Discard uncommitted changes in a specific file
git restore <file>

# Discard all uncommitted changes in working directory
git restore .

# Unstage a file (after 'git add', keeping your changes in file)
git restore --staged <file>
```

### B. Modifying the Last Commit
```bash
# Edit the commit message of the most recent local commit
git commit --amend -m "fix(catalog): correct badge count calculation"

# Add a forgotten file to the most recent commit without changing message
git add forgotten-file.js
git commit --amend --no-edit
```

### C. Undoing Commits
```bash
# Undo last commit, keep changes staged in index (Safe)
git reset --soft HEAD~1

# Undo last commit, keep changes unstaged in working directory
git reset HEAD~1

# ⚠️ DANGER: Undo last commit and permanently wipe all changes
git reset --hard HEAD~1

# Safely revert a public/pushed commit by creating an inverse commit
git revert <commit-hash>
```

---

## 7. Industry Best-Practice Feature Workflow

```bash
# 1. Update your local main branch
git checkout main
git pull origin main

# 2. Create and switch to your feature/fix branch
git checkout -b fix/mobile-navigation

# 3. Develop, test, and stage your work
git status
git add .

# 4. Commit using standard semantic prefixes (feat, fix, refactor, docs)
git commit -m "fix(nav): resolve duplicate mobile cart and bottom bar clash"

# 5. Push to GitHub with upstream tracking
git push -u origin fix/mobile-navigation

# 6. Open a Pull Request (PR) on GitHub to review and merge into main
```

---

## 8. Commit Message Conventions (Conventional Commits)

| Prefix | Usage | Example |
|---|---|---|
| `feat:` | A new user-facing feature | `feat(catalog): add horizontal scrolling filter pills` |
| `fix:` | A bug fix | `fix(header): prevent logo clipping on narrow screens` |
| `refactor:` | Code restructuring without feature changes | `refactor(auth): simplify password validation logic` |
| `style:` | Formatting, whitespace, visual CSS tweaks | `style(cards): adjust image aspect ratio to 3:4` |
| `perf:` | Performance improvements | `perf(grid): implement intersection observer batching` |
| `test:` | Adding or updating unit/integration tests | `test(cart): add tests for quantity stepper` |
| `docs:` | Documentation changes | `docs(readme): update setup and deployment steps` |
