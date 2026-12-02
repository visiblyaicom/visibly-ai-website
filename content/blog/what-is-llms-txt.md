---
title: "What is llms.txt? How to Add It to Your WordPress Site"
date: "2026-06-21"
description: "llms.txt is a proposed file that summarises your site for AI tools. No major AI search engine has said it reads the file, and Google says Search doesn't use it. Here's what it is, what it can and can't do, and how to add it to WordPress."
readTime: "5 min read"
---

## What is llms.txt?

**llms.txt:** a proposed standard for a plain-text Markdown file at the root of your website (`yoursite.com/llms.txt`) that summarises what your site covers and links to its most important pages, written for AI tools to read. Jeremy Howard proposed it in 2024 ([llmstxt.org](https://llmstxt.org/)).

## Does llms.txt help you get cited by AI?

There is no evidence that it does. None of OpenAI, Perplexity or Anthropic says its crawlers read llms.txt, and Google says Google Search does not use it ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). Studies of server logs report that AI crawlers rarely request the file at all ([Search Engine Land](https://searchengineland.com/does-llms-txt-matter-467740)).

What does affect AI citations is whether the engines' search bots can reach your pages, and whether each page answers a specific question with evidence. The [10 signals guide](/blog/10-signals-ai-citation) covers those.

## So why have one?

Because it costs almost nothing. Some AI coding tools and assistants do read llms.txt when a user points them at a site, the file is harmless, and if an engine starts using it, you will already have one. Treat it as cheap insurance, not a ranking tactic.

## What does a llms.txt file contain?

A site name, a one-line summary, and a list of key pages with short descriptions:

```
# My Site

> A blog about content strategy and SEO for small businesses.

## Key pages

- [About](https://mysite.com/about): Who I am and what I cover.
- [SEO Guide](https://mysite.com/seo-guide): Complete guide to on-page SEO.
- [Blog](https://mysite.com/blog): Articles on content marketing and SEO.
```

## How is llms.txt different from robots.txt?

**robots.txt** is the file every major crawler reads. It decides which bots may fetch which pages, and it is how you control AI search inclusion: OAI-SearchBot for ChatGPT, PerplexityBot for Perplexity, Claude-SearchBot for Claude and Googlebot for Google. It is also where you opt out of AI training, through GPTBot, ClaudeBot and the Google-Extended token.

**llms.txt** is a summary for AI tools that choose to read it. It controls nothing. If you want to allow or block an AI engine, robots.txt is the file that does it.

## How do you add llms.txt to a WordPress site?

### Option 1: Upload it yourself

1. Create a plain text file named `llms.txt`
2. Write your site summary and key pages in Markdown
3. Upload it to the root of your WordPress install with FTP or your host's file manager
4. Check it loads at `yoursite.com/llms.txt`

You will need to update it by hand as your site changes.

### Option 2: Generate it with a plugin

**Visibly AI** generates and maintains llms.txt automatically from your site name, description and published content, and updates it whenever you publish. It is free in the [WordPress plugin directory](https://wordpress.org/plugins/visibly-ai/). The same plugin also checks your robots.txt for the AI search bots, which matters more.

## Summary

llms.txt is a proposed file that summarises your site for AI tools. No major AI search engine has said it reads the file, so it won't get you cited on its own. It is cheap to keep. For AI visibility, check robots.txt first, then make each post answer a specific question with evidence.
