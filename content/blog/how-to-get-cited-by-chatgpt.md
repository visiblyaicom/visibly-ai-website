---
title: "How to Get Your Content Cited by ChatGPT and Perplexity"
date: "2026-06-21"
description: "To get cited by ChatGPT and Perplexity, let their search bots in, show up in the searches they run, answer the exact question in one clear paragraph, and back it with numbers and sources. Here's what the 2026 research says to do."
readTime: "8 min read"
---

## How do you get cited by ChatGPT and Perplexity?

To get cited by ChatGPT and Perplexity, make sure their search bots can reach your page, write the page around one specific question, answer it in a single clear paragraph, and back the answer with statistics and sources. A 2026 study of 468,037 AI citations found that a paragraph closely matching the query was linked to 15.5% more citations, more than any other page feature it measured ([Chen and Koudas, 2026](https://arxiv.org/abs/2610.15033)).

## How is getting cited by ChatGPT different from ranking on Google?

Less than most AEO advice suggests. Both start with search: ChatGPT and Perplexity run a web search, read the top results, and cite from those. In the same study, every page ChatGPT cited had appeared in its own search results, and a page in position 1 was cited 43.8% of the time against 3.5% for positions 11 to 20.

Google says the same about its own AI features: optimizing for them "is still SEO" ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). The difference is what happens after a page is found. An AI engine lifts a passage, so the page needs a passage worth lifting.

## What do ChatGPT and Perplexity look for?

These are the signals with the best evidence behind them. The [full guide to all 10 signals](/blog/10-signals-ai-citation) has the points and sources for each.

### Let their search bots in

**OAI-SearchBot** is the bot that decides whether a page can appear in ChatGPT's answers. **PerplexityBot** does the same for Perplexity. Both companies say robots.txt is how you allow or block them ([OpenAI](https://developers.openai.com/api/docs/bots), [Perplexity](https://docs.perplexity.ai/guides/bots)). Blocking GPTBot, OpenAI's training bot, does not remove you from ChatGPT search. Blocking OAI-SearchBot does.

Check your robots.txt, and check your host or Cloudflare settings too, since firewall rules can block bots that robots.txt allows.

### Match the question in your title and first paragraph

Pick the one question your post answers, in the words someone would type. Put its main words in the title and answer it in the first paragraph. A title that matches the query was linked to 14.1% more citations, and a matching first paragraph to 5.9% more.

### Write one paragraph that answers it completely

Engines lift a passage, not a page. Write one self-contained paragraph of 20 to 150 words that answers the question fully. Someone who reads only that paragraph should get the whole answer.

### Add statistics, quotes and sources

In the original GEO experiments, adding statistics and adding quotations were the two strongest tactics, lifting visibility in AI answers by roughly 30 to 40% ([Aggarwal et al., KDD 2024](https://arxiv.org/abs/2311.09735)). Use real numbers with their source, quote people who know the subject, and link to where each claim comes from.

### Define your terms

**Defined term:** a key word in bold, followed by a colon and a one-sentence definition. Definitions are among the content types most associated with how much an AI answer draws on a page ([Zhang et al., 2026](https://arxiv.org/abs/2604.25707)).

## What doesn't help?

Several common AEO tips showed no measurable effect in the 2026 research:

- **FAQ schema.** No effect within sites, and Google stopped showing FAQ rich results on May 7, 2026.
- **Question-format headings.** Q&A-format pages were slightly less influential, not more. Matching the question in your title and answer is what counts.
- **Word count.** No effect. Google says there is no ideal page length.
- **llms.txt.** Neither OpenAI nor Perplexity says it reads the file.

## How do you check if your content is already being cited?

Ask. Open ChatGPT and Perplexity and ask the questions your top posts answer, in the words a customer would use. Note whether your site is cited. Do this for your 10 to 20 most important posts and repeat monthly, because citations change fast: after ten weeks, only 14% of the pages ChatGPT cited at the start of the Toronto study were still being cited.

You can also watch referral traffic from chatgpt.com and perplexity.ai in your analytics.

## How do you optimize existing WordPress posts for AI citation?

Start with your highest-traffic posts. For each one:

1. **Check bot access.** Make sure robots.txt does not block OAI-SearchBot, PerplexityBot, Claude-SearchBot or Googlebot.
2. **Set the question.** Write down the one question the post answers.
3. **Match it.** Put the question's main words in the title and answer it in the first paragraph.
4. **Write the answer paragraph.** One self-contained paragraph that answers it fully.
5. **Add evidence.** At least two statistics with sources, and a quote or a cited source.
6. **Define your terms.** Bold the key term, then a colon and a one-line definition.

## Do backlinks affect AI citation?

Probably somewhat. In the Toronto study, pages with more referring websites were cited more, mostly on Gemini (Google), but the links were measured after the citations, so the study could not say which caused which. Backlinks also help you rank in the searches AI engines run, which matters more.

## How long does it take to start getting cited by ChatGPT?

There is no fixed timeline. Changes to robots.txt take effect for ChatGPT search in about 24 hours, according to OpenAI. Changes to the content itself depend on when the page is next crawled and whether it ranks in the searches the engine runs.

## Summary

To get cited by ChatGPT and Perplexity: let their search bots in, match the question in your title and first paragraph, write one paragraph that answers it completely, and back it with statistics, quotes and sources. You can check all of this automatically with [Visibly AI](https://wordpress.org/plugins/visibly-ai/), a free plugin that scores your posts on these signals in the WordPress editor and tells you what to fix.
