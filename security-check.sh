#!/bin/bash

# Security Check Script for PromptLab
# Run this before pushing to GitHub

echo "🔒 PromptLab Security Check"
echo "============================"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if .env files exist but are not tracked
echo "📋 Checking for .env files..."
if [ -f ".env" ] || [ -f "frontend/.env" ] || [ -f "backend/.env" ]; then
    echo -e "${YELLOW}⚠️  Found .env files (this is OK if they're in .gitignore)${NC}"
else
    echo -e "${GREEN}✅ No .env files found${NC}"
fi

# Check if .env files are in git
echo ""
echo "📋 Checking if .env files are tracked by git..."
ENV_TRACKED=$(git ls-files | grep -E '\.env$|\.env\.local$' | grep -v '\.env\.example')
if [ -z "$ENV_TRACKED" ]; then
    echo -e "${GREEN}✅ No .env files are tracked by git${NC}"
else
    echo -e "${RED}❌ ERROR: .env files are tracked by git!${NC}"
    echo "$ENV_TRACKED"
    exit 1
fi

# Check for hardcoded API keys in staged files
echo ""
echo "📋 Scanning staged files for potential API keys..."
SUSPICIOUS_PATTERNS=(
    "AIzaSy[A-Za-z0-9_-]{33}"           # Firebase API keys
    "sk-[A-Za-z0-9]{32,}"               # OpenAI/OpenRouter keys
    "rp_(test|live)_[A-Za-z0-9]{14}"   # Razorpay keys
    "claude-[A-Za-z0-9]+"               # Claude API keys
)

FOUND_ISSUES=0
for pattern in "${SUSPICIOUS_PATTERNS[@]}"; do
    MATCHES=$(git diff --cached --name-only | xargs grep -l -E "$pattern" 2>/dev/null || true)
    if [ ! -z "$MATCHES" ]; then
        echo -e "${RED}❌ WARNING: Potential API key found in:${NC}"
        echo "$MATCHES"
        FOUND_ISSUES=1
    fi
done

if [ $FOUND_ISSUES -eq 0 ]; then
    echo -e "${GREEN}✅ No suspicious patterns found in staged files${NC}"
fi

# Check .gitignore
echo ""
echo "📋 Verifying .gitignore contains necessary entries..."
REQUIRED_PATTERNS=(".env" ".env.local" "*.log")
MISSING_PATTERNS=()

for pattern in "${REQUIRED_PATTERNS[@]}"; do
    if ! grep -q "$pattern" .gitignore; then
        MISSING_PATTERNS+=("$pattern")
    fi
done

if [ ${#MISSING_PATTERNS[@]} -eq 0 ]; then
    echo -e "${GREEN}✅ .gitignore is properly configured${NC}"
else
    echo -e "${YELLOW}⚠️  Missing patterns in .gitignore:${NC}"
    printf '%s\n' "${MISSING_PATTERNS[@]}"
fi

# Final summary
echo ""
echo "============================"
if [ $FOUND_ISSUES -eq 0 ] && [ ${#MISSING_PATTERNS[@]} -eq 0 ] && [ -z "$ENV_TRACKED" ]; then
    echo -e "${GREEN}✅ All security checks passed!${NC}"
    echo -e "${GREEN}Safe to push to GitHub${NC}"
    exit 0
else
    echo -e "${RED}⚠️  Please review the warnings above before pushing${NC}"
    exit 1
fi
