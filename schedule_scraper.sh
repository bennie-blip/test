#!/bin/bash
# Schedule the Product Hunt scraper to run every morning at 8 AM

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Create a cron job that runs every day at 8 AM
CRON_SCHEDULE="0 8 * * *"
PYTHON_CMD="python3 $SCRIPT_DIR/product_hunt_scraper.py >> $SCRIPT_DIR/scraper.log 2>&1"

# Check if cron job already exists
if crontab -l 2>/dev/null | grep -q "product_hunt_scraper.py"; then
    echo "⚠️  Cron job already exists. Updating..."
    # Remove old entry
    (crontab -l 2>/dev/null | grep -v "product_hunt_scraper.py") | crontab -
fi

# Add new cron job
(crontab -l 2>/dev/null; echo "$CRON_SCHEDULE $PYTHON_CMD") | crontab -

echo "✅ Scheduled Product Hunt scraper to run daily at 8:00 AM"
echo "📝 Logs will be saved to: $SCRIPT_DIR/scraper.log"
echo ""
echo "To view scheduled jobs, run: crontab -l"
echo "To remove the schedule, run: crontab -e"
