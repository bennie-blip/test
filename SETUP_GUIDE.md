# Product Hunt Scraper Setup Guide

This tool scrapes Product Hunt every morning to find the most promising startups based on upvotes and engagement.

## Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Get Product Hunt API Token (Recommended)

For the best results, get a free API token from Product Hunt:

1. Go to https://www.producthunt.com/
2. Sign up or log in
3. Visit https://api.producthunt.com/v2/docs
4. Create an API app and get your token
5. Set the token as an environment variable:

```bash
export PRODUCT_HUNT_TOKEN="your_token_here"
```

To make it permanent, add to your `~/.bashrc` or `~/.zshrc`:

```bash
echo 'export PRODUCT_HUNT_TOKEN="your_token_here"' >> ~/.bashrc
source ~/.bashrc
```

### 3. Run the Scraper

```bash
python3 product_hunt_scraper.py
```

### 4. Schedule Daily Runs (Optional)

To automatically run the scraper every morning at 8 AM:

```bash
chmod +x schedule_scraper.sh
./schedule_scraper.sh
```

## How It Works

The scraper:
- Fetches the top 20 posts from Product Hunt
- Filters for startups with at least 50 upvotes
- Ranks them by engagement (votes + comments × 2)
- Displays results in your terminal
- Saves results to `product_hunt_results/product_hunt_YYYY-MM-DD.json`

## Output

Results are saved in JSON format with:
- Startup name and tagline
- Description
- Vote and comment counts
- URLs
- Topics/tags
- Timestamp

## Manual Scheduling Alternatives

If the automatic scheduler doesn't work, you can set up a cron job manually:

```bash
crontab -e
```

Add this line:
```
0 8 * * * cd /path/to/project && python3 product_hunt_scraper.py >> scraper.log 2>&1
```

## Troubleshooting

**No API token?**
The script will work in fallback mode with limited functionality. For best results, get an API token.

**Permission denied?**
Make scripts executable:
```bash
chmod +x product_hunt_scraper.py schedule_scraper.sh
```

**Missing dependencies?**
Install them:
```bash
pip install requests beautifulsoup4
```

## Customization

Edit `product_hunt_scraper.py` to customize:
- `limit=20` - Change number of posts to fetch
- `min_votes=50` - Adjust minimum vote threshold
- Schedule time in `schedule_scraper.sh`

## Example Output

```
🚀 MOST PROMISING STARTUPS - November 14, 2025
================================================================================

1. Amazing AI Tool
   Revolutionary productivity assistant powered by AI
   ⬆️  234 votes | 💬 45 comments
   🏷️  AI, Productivity, SaaS
   🔗 https://www.producthunt.com/posts/amazing-ai-tool

2. Next Gen Analytics
   Real-time analytics for modern startups
   ⬆️  189 votes | 💬 32 comments
   🏷️  Analytics, Business, Developer Tools
   🔗 https://www.producthunt.com/posts/next-gen-analytics
```

## Notes

- Results are cached in `product_hunt_results/` directory
- Logs are saved to `scraper.log` when scheduled
- The script respects rate limits and timeouts
- Web scraping fallback is limited - API token recommended

Enjoy discovering promising startups! 🚀
