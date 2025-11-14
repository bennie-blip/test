#!/usr/bin/env python3
"""
Product Hunt Scraper - Fetches top startups daily

This script scrapes Product Hunt to find the most promising startups
based on upvotes and engagement.
"""

import requests
from datetime import datetime
import json
import os
from typing import List, Dict

class ProductHuntScraper:
    def __init__(self, api_token: str = None):
        """
        Initialize the scraper

        Args:
            api_token: Product Hunt API token (optional - will use env var if not provided)
        """
        self.api_token = api_token or os.getenv('PRODUCT_HUNT_TOKEN')
        self.base_url = "https://api.producthunt.com/v2/api/graphql"

    def fetch_today_posts(self, limit: int = 20) -> List[Dict]:
        """
        Fetch today's posts from Product Hunt

        Args:
            limit: Number of posts to fetch (default 20)

        Returns:
            List of post data dictionaries
        """
        if not self.api_token:
            print("⚠️  No API token found. Using web scraping fallback...")
            return self._scrape_web(limit)

        # GraphQL query for Product Hunt API
        query = """
        query {
            posts(order: VOTES, first: %d) {
                edges {
                    node {
                        id
                        name
                        tagline
                        description
                        votesCount
                        commentsCount
                        url
                        website
                        topics {
                            edges {
                                node {
                                    name
                                }
                            }
                        }
                        createdAt
                    }
                }
            }
        }
        """ % limit

        headers = {
            "Authorization": f"Bearer {self.api_token}",
            "Content-Type": "application/json"
        }

        try:
            response = requests.post(
                self.base_url,
                json={"query": query},
                headers=headers,
                timeout=10
            )
            response.raise_for_status()
            data = response.json()

            posts = []
            for edge in data.get('data', {}).get('posts', {}).get('edges', []):
                node = edge['node']
                posts.append({
                    'name': node['name'],
                    'tagline': node['tagline'],
                    'description': node.get('description', ''),
                    'votes': node['votesCount'],
                    'comments': node['commentsCount'],
                    'url': node['url'],
                    'website': node.get('website', ''),
                    'topics': [t['node']['name'] for t in node['topics']['edges']],
                    'created_at': node['createdAt']
                })

            return posts

        except Exception as e:
            print(f"❌ Error fetching from API: {e}")
            return self._scrape_web(limit)

    def _scrape_web(self, limit: int = 20) -> List[Dict]:
        """
        Fallback method to scrape Product Hunt website directly

        Args:
            limit: Number of posts to fetch

        Returns:
            List of post data dictionaries
        """
        try:
            # Product Hunt's public posts endpoint
            url = "https://www.producthunt.com/"
            headers = {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
            }

            response = requests.get(url, headers=headers, timeout=10)
            response.raise_for_status()

            # Try to parse the page data
            # Note: This is a simplified version - real implementation would need
            # proper HTML parsing with BeautifulSoup

            print("⚠️  Web scraping requires BeautifulSoup. Install with: pip install beautifulsoup4")
            print("📝 For now, returning mock data. Set up API token for real data.")

            return self._get_mock_data()

        except Exception as e:
            print(f"❌ Error scraping website: {e}")
            return self._get_mock_data()

    def _get_mock_data(self) -> List[Dict]:
        """Returns mock data for testing when API is not available"""
        return [
            {
                'name': 'Example Startup',
                'tagline': 'Revolutionary AI-powered solution',
                'description': 'This is mock data. Set up your Product Hunt API token for real results.',
                'votes': 150,
                'comments': 25,
                'url': 'https://www.producthunt.com/posts/example',
                'website': 'https://example.com',
                'topics': ['AI', 'Productivity'],
                'created_at': datetime.now().isoformat()
            }
        ]

    def filter_promising_startups(self, posts: List[Dict], min_votes: int = 50) -> List[Dict]:
        """
        Filter for most promising startups based on engagement

        Args:
            posts: List of posts
            min_votes: Minimum votes threshold

        Returns:
            Filtered and sorted list of promising startups
        """
        # Filter by minimum votes
        promising = [p for p in posts if p['votes'] >= min_votes]

        # Sort by engagement score (votes + comments * 2)
        promising.sort(key=lambda x: x['votes'] + (x['comments'] * 2), reverse=True)

        return promising

    def save_results(self, posts: List[Dict], filename: str = None):
        """
        Save results to a JSON file

        Args:
            posts: List of posts to save
            filename: Output filename (auto-generated if not provided)
        """
        if not filename:
            date_str = datetime.now().strftime('%Y-%m-%d')
            filename = f"product_hunt_{date_str}.json"

        output_dir = "product_hunt_results"
        os.makedirs(output_dir, exist_ok=True)

        filepath = os.path.join(output_dir, filename)

        with open(filepath, 'w') as f:
            json.dump({
                'date': datetime.now().isoformat(),
                'count': len(posts),
                'posts': posts
            }, f, indent=2)

        print(f"💾 Results saved to: {filepath}")
        return filepath

    def print_results(self, posts: List[Dict]):
        """Pretty print the results"""
        print(f"\n{'='*80}")
        print(f"🚀 MOST PROMISING STARTUPS - {datetime.now().strftime('%B %d, %Y')}")
        print(f"{'='*80}\n")

        for i, post in enumerate(posts, 1):
            print(f"{i}. {post['name']}")
            print(f"   {post['tagline']}")
            print(f"   ⬆️  {post['votes']} votes | 💬 {post['comments']} comments")
            print(f"   🏷️  {', '.join(post['topics'][:3])}")
            print(f"   🔗 {post['url']}")
            print()


def main():
    """Main execution function"""
    print("🔍 Product Hunt Scraper Starting...\n")

    # Initialize scraper
    scraper = ProductHuntScraper()

    # Fetch today's posts
    print("📡 Fetching today's top posts...")
    posts = scraper.fetch_today_posts(limit=20)

    if not posts:
        print("❌ No posts found. Please check your setup.")
        return

    print(f"✅ Found {len(posts)} posts\n")

    # Filter for most promising (min 50 votes)
    print("🎯 Filtering for most promising startups...")
    promising = scraper.filter_promising_startups(posts, min_votes=50)

    if not promising:
        print("⚠️  No startups met the threshold. Showing top 10...")
        promising = posts[:10]

    # Display results
    scraper.print_results(promising[:10])

    # Save to file
    scraper.save_results(promising)

    print(f"✨ Done! Found {len(promising)} promising startups.")


if __name__ == "__main__":
    main()
