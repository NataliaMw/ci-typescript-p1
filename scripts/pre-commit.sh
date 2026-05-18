#!/usr/bin/env sh
# Anti-cheat pre-commit hook for IS2 W15 CI workshop.
# Install with: cp scripts/pre-commit.sh .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit

LOG="$(git rev-parse --git-dir)/anti-cheat-history.log"
mkdir -p "$(dirname "$LOG")"
date -u +"%Y-%m-%dT%H:%M:%SZ $(git rev-parse HEAD 2>/dev/null || echo INITIAL)" >> "$LOG"

BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null)
REMOTE_HEAD=$(git ls-remote origin -h "refs/heads/${BRANCH}" 2>/dev/null | awk '{print $1}')
LOCAL_PARENT=$(git rev-parse HEAD^ 2>/dev/null || echo "")

if [ -n "$REMOTE_HEAD" ] && [ -n "$LOCAL_PARENT" ]; then
  if ! git merge-base --is-ancestor "$REMOTE_HEAD" HEAD 2>/dev/null; then
    echo "anti-cheat: local branch has diverged from remote without a merge-base."
    echo "anti-cheat: this looks like a force-push history rewrite. Contact the instructor."
    exit 1
  fi
fi

if git diff --cached --name-only | grep -q ".github/workflows/"; then
  if git diff --cached .github/workflows/ | grep -E "^\+.*continue-on-error:\s*true|^\+.*if:\s*false"; then
    echo "anti-cheat: do not add continue-on-error: true or if: false to the workflow."
    exit 1
  fi
fi
