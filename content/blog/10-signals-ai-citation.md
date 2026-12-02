---
title: "What Gets Content Cited by AI: 10 Signals From the 2026 Research"
date: "2026-12-02"
description: "ChatGPT, Perplexity and Google's AI answers cite pages that answer the exact question, carry evidence they can quote, and that their search bots can reach. Here are the 10 signals Visibly AI checks and the research behind each one."
readTime: "10 min read"
---

## What makes AI cite your content? {#what-makes-ai-cite-your-content}

AI answer engines cite content that answers the exact question asked, carries evidence they can quote, and that their search bots were allowed to fetch. A 2026 University of Toronto study of 468,037 citations across ChatGPT, Gemini and Perplexity found that a paragraph closely matching the query was linked to 15.5% more citations, while FAQ blocks, schema markup and author bios showed no measurable effect once pages on the same site were compared ([Chen and Koudas, 2026](https://arxiv.org/abs/2610.15033)).

This post replaces our earlier list of 10 signals. We rebuilt the Visibly AI score around this research in version 1.4.0 and dropped five checks that did not hold up. The full list of what changed is at the end.

## Why being found comes first {#being-found-comes-first}

**Retrieval:** the step where an AI engine runs a web search and picks which pages to read before it writes an answer.

An engine can only cite a page it retrieved. In the Toronto study, every one of the 22,315 URLs ChatGPT cited came from its own search results. A page in position 1 of those results was cited 43.8% of the time, against 3.5% for positions 11 to 20. Within a site, retrieval explained about ten times more of the difference between pages than anything on the page itself.

So the signals below do two jobs. Signals 1 to 3 help your page match the question an engine searches for. Signal 7 checks that the engine's search bot can reach the page at all.

## The 10 signals {#the-10-signals}

### 1. The title matches the question {#title-matches-the-question}

A title that matches the searcher's query was linked to 14.1% more citations, and it passed all five of the study's robustness tests. The effect was strongest on Gemini.

Decide the one question each post answers, in the words a searcher would type, and put its main words in the title. For "how much does solar cost in Ontario", the title "Solar panel cost in Ontario" matches. "Our thoughts on going green" does not.

**Visibly AI checks:** the title contains at least 60% of the key words in your Target question.

### 2. The opening paragraph answers it {#opening-paragraph-answers-it}

An opening paragraph that matches the query was linked to 5.9% more citations. Readers and engines both see the top of the page first, so lead with the answer, not the wind-up.

**Visibly AI checks:** the first paragraph contains at least half of the question's key words.

### 3. One paragraph answers it directly {#one-paragraph-answers-it-directly}

This is the strongest page-level signal in the research: a paragraph that closely matches the query was linked to 15.5% more citations across all three engines. Engines lift a passage, so give them one that stands on its own.

Write one self-contained paragraph that answers the question completely, using its key words. Someone who reads only that paragraph should get the full answer.

**Visibly AI checks:** at least one paragraph of 20 to 150 words contains 70% of the question's key words.

### 4. Statistics {#statistics}

In the original GEO experiments, adding statistics and adding quotations were the two strongest tactics, lifting a page's visibility in AI answers by roughly 30 to 40% ([Aggarwal et al., KDD 2024](https://arxiv.org/abs/2311.09735)). Numbers are easy for an engine to lift and attribute.

Add specific figures with their source: a percentage, a price, a measured result. Only use numbers you can back up. An invented statistic is worse than none.

**Visibly AI checks:** at least two numeric facts, such as percentages, prices, multipliers or ratios. Years and list numbers do not count.

### 5. Quotes and cited sources {#quotes-and-cited-sources}

Quotations were the single strongest tactic in the GEO experiments, and citing sources also helped. Both give an engine something attributable to repeat.

Quote an expert, or link to the source of a claim inside the paragraph that makes it.

**Visibly AI checks:** a blockquote, an attributed quote ("according to", "she said"), or a link to another site inside a paragraph.

### 6. Defined terms {#defined-terms}

**Defined term:** a key word in bold, followed by a colon and a one-sentence plain-English definition, like the definition of retrieval above.

A 2026 study of 21,143 AI citations found definitions among the content types most associated with how much an AI answer drew on a page ([Zhang et al., 2026](https://arxiv.org/abs/2604.25707)). Define the jargon in your post the first time you use it.

**Visibly AI checks:** a bold term followed by a colon.

### 7. AI search bots can reach the page {#open-to-ai-search-bots}

This is the one lever every engine publishes. If the search bot cannot fetch your page, nothing else on this list matters.

| Engine | Bot that decides search inclusion | Training control (separate) |
|--------|-----------------------------------|-------------------------|
| ChatGPT | OAI-SearchBot | GPTBot |
| Perplexity | PerplexityBot | none |
| Claude | Claude-SearchBot | ClaudeBot |
| Google | Googlebot | Google-Extended (a robots.txt token, not a crawler) |

Blocking a training bot does not remove you from that engine's answers. Blocking the search bot does. Sources: [OpenAI](https://developers.openai.com/api/docs/bots), [Perplexity](https://docs.perplexity.ai/guides/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).

**Visibly AI checks:** robots.txt does not block those four search bots from the post, Settings → Reading → "Discourage search engines" is off, and the post is not set to noindex in Yoast or Rank Math. It cannot see firewall or CDN rules, so if a host or Cloudflare setting blocks bots, the check can still pass.

### 8. Meta description {#meta-description}

There is no evidence that a meta description affects AI citation. Google still uses it for the snippet under your link, so it is worth a minute per post, and it carries a small weight in the score.

**Visibly AI checks:** a meta description is set in Visibly AI, Yoast, Rank Math or All in One SEO.

### 9. Clean heading hierarchy {#heading-hierarchy}

Headings showed no measured effect on citations. Google's own guidance on its AI features still asks for headings that give the page a clear structure ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)), so this is cheap hygiene with a small weight.

**Visibly AI checks:** no skipped levels, such as an H2 followed by an H4.

### 10. Comparison tables {#comparison-tables}

The evidence is mixed. Tables showed no effect within sites in the Toronto study, while comparisons were among the content types associated with more influence in the Zhang study. If a post compares options, put the comparison in a table, like the one in signal 7.

**Visibly AI checks:** the post contains a table.

## What we removed, and why {#what-we-removed}

| Old signal | Why it went |
|------------|-------------|
| Question-format headings | No evidence they help. Q&A-format pages were slightly less influential in the Zhang study. Matching the question (signals 1 to 3) is what counts |
| FAQ or HowTo schema | No effect within sites. Google stopped showing FAQ rich results on May 7, 2026, and says its AI features need no special schema |
| Word count | No effect. Google says there is no ideal page length |
| Intro of 100 words or fewer | Replaced by signal 2. Matching the question matters, the length cap does not |
| Author bio | No effect within sites |

Visibly AI still builds FAQ, HowTo and Article schema. Article schema can earn Google rich results. It just no longer earns points.

**What about llms.txt?** None of OpenAI, Perplexity or Anthropic says its crawlers use it, and Google says Search does not. Visibly AI still generates the file because it costs nothing, but we no longer claim it helps.

## How sure is this? {#how-sure-is-this}

These studies measure what cited pages have in common, not proof that one change causes a citation. The Toronto study used the engines' developer APIs in two markets, US home internet and construction software, not the consumer apps. None of the studies covers Claude. And citations move fast: after ten weeks, only 14% of the pages ChatGPT cited at the start were still cited. Treat the score as a checklist of the best current evidence, and expect it to change as the research does.

## How do you check your posts? {#check-your-posts}

[Visibly AI](https://wordpress.org/plugins/visibly-ai/) scores every post on these 10 signals in the WordPress editor, free. Set a Target question in the Visibly AI panel and save: the score shows which signals pass and how to fix the rest.

## Summary {#summary}

| Signal | Points | Evidence |
|--------|--------|----------|
| Title matches the question | 12 | Strong |
| Opening paragraph answers it | 10 | Moderate |
| One paragraph answers it directly | 18 | Strong |
| Statistics | 10 | Strong (experimental) |
| Quotes and cited sources | 10 | Strong (experimental) |
| Defined terms | 10 | Moderate |
| AI search bots can reach the page | 15 | Published by every engine |
| Meta description | 5 | Google snippets only |
| Clean heading hierarchy | 5 | Hygiene |
| Comparison tables | 5 | Mixed |
