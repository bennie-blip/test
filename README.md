# My First Project

Welcome to your first GitHub repository!

## What is this?

This repository contains tools and examples to help you learn git, GitHub, and Python programming.

## Projects

### 🚀 Product Hunt Scraper

A Python tool that automatically scrapes Product Hunt every morning to find the most promising startups based on votes and engagement.

**Features:**
- Fetches top posts from Product Hunt
- Filters for most promising startups (50+ votes)
- Ranks by engagement score
- Saves results to JSON files
- Can be scheduled to run daily

**Quick Start:**
```bash
# Install dependencies
pip install -r requirements.txt

# Run the scraper
python3 product_hunt_scraper.py

# Schedule daily runs at 8 AM
./schedule_scraper.sh
```

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions.

### 👋 Hello World Example

A simple Python program to get started with coding:
```bash
python3 hello.py
```

## Getting Started with Git & GitHub

This repository was created with Claude Code to help you understand:
- How git tracks your code
- How to make commits
- How to push changes to GitHub
- How to work with branches

## Files in This Repository

- `product_hunt_scraper.py` - Main scraper application
- `schedule_scraper.sh` - Scheduling script for daily runs
- `requirements.txt` - Python dependencies
- `SETUP_GUIDE.md` - Detailed setup instructions
- `hello.py` - Simple Hello World example
- `.gitignore` - Files for git to ignore

## Next Steps

1. Set up the Product Hunt scraper with your API token
2. Experiment with the code and make changes
3. Create commits to save your progress
4. Push to GitHub and create pull requests

Feel free to experiment and learn!
