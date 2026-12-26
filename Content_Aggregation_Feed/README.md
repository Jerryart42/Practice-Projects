### Prompt
Coworkets at the office are passionate about food and love discussing latest trends, recipes and innovations. However, with content scattered across websites, blogs and social media, it's become a challenge to stay informed. While sharing links in the group chat helps, you know there's a better way to keep everyone in the loop.

You decide to build a unified content aggregator for your company, pulling in the latest food-related articles, social media posts and industry updates from both RSS feeds and APIs. Whether it's the buzz about plant-based strak or the hottest new food truck in town, your aggregator will ensure everyone gets fresh and relevant updates in one place. With this project, you'll create a centralized hub for all things food, combining the best of RSS and modern API integration into a "feeding" feed.

### Plan
![Project blueprintfor an application RSS reader and aggregator](images/Screenshot%202026-12-18%20185943.png)
- The goal of this project is to build an app that aggregates new and relevant content from multiple sources for a large group of people
- While popular content aggregation apps exist, you'll design your own Node app to combine data from RSS feeds and modern APIs
- XML is the traditional format for RSS feeds. APIs often provide data in JSON, which is more compact and widely used. This project will focus on parsing XML for RSS while also exploring JSON-based APIs, allowing you to combine and present data from multiple sources seamlessly

### What is RSS
Dashboards are the cornerstone of modern data visualization, enabling users to track metrics, monitor trends and stay informed in real time. While dashboards often rely on APIs to fetch and display data, one of the original tools for content aggregation was the *RSS - Real Simple Syndication* feed. RSS organizes content (typically in XML format) into structured feeds that present snippets of text, headlines and the latest updates from various sources. This allowed users to skip manually visiting multiple websites and instead view curated updates in a single custom reader.

Though RSS feeds have waned in popularity, their underlying architecture remains highly relevant. Combined with modern APIs, they provide a powerful framework for creating versatile content aggregation platforms that can pull data from diverse sources.

### Concepts covered
- Parsing and displaying data from RSS feeds
- Fetching content from multiple sources using modern APIs
- Creating a real-time feed reader using Node
- Allowing user input to extend the aggregated results