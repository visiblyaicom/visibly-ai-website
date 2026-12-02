---
title: "FAQ vs HowTo vs Article Schema: Which One Should You Use?"
date: "2026-06-05"
description: "For most WordPress posts in 2026, use Article schema. Google no longer shows FAQ or HowTo rich results, and AI engines don't need special schema to cite you. Here's when each type still makes sense."
readTime: "5 min read"
---

## Which schema type should you use?

For most WordPress posts, use Article schema. It is still a supported Google rich result, and it tells search engines the headline, author and publication date. Google stopped showing FAQ rich results on May 7, 2026, HowTo rich results were retired earlier, and neither type appears in Google's current list of supported structured data ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)).

**Schema markup:** structured data, usually JSON-LD, that describes a page's content in a format machines can read without parsing the text.

## Does schema help you get cited by AI?

Not measurably. A 2026 study of 468,037 citations across ChatGPT, Gemini and Perplexity found no effect from schema markup or FAQ blocks once pages on the same site were compared ([Chen and Koudas, 2026](https://arxiv.org/abs/2610.15033)). Google says its AI features need "no special schema.org markup" ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)), and neither OpenAI nor Perplexity mentions schema in their guidance for site owners.

What does get pages cited is matching the searcher's question and backing the answer with statistics, quotes and sources. The [10 signals guide](/blog/10-signals-ai-citation) covers those.

## What is Article schema?

**Article schema** describes a page's headline, author, publication date and image. It is the safe default for blog posts, news, analysis and opinion pieces, and it can earn an article rich result in Google.

Keep `dateModified` current when you make meaningful updates.

## What is FAQ schema?

**FAQ schema** lists a page's questions and their answers. Google no longer shows it as a rich result. The markup is still valid and does no harm, so there is no need to remove it from existing posts, but it no longer earns anything in Google Search.

If you keep it, make sure the questions and answers match text that is visible on the page.

## What is HowTo schema?

**HowTo schema** describes a step-by-step process, with a name, an optional description and a list of named steps. Google retired the HowTo rich result, and it is not in the current supported list. Like FAQ markup, it is harmless but earns nothing in Google Search.

## How do you choose? The simple rule

| Post type | Schema to use | Google rich result? |
|-----------|---------------|---------------------|
| Blog post, news, analysis, opinion | Article | Yes |
| Step-by-step guide | Article (HowTo optional) | Article only |
| Q&A or FAQ page | Article (FAQ optional) | Article only |

## Can you use more than one schema type on the same page?

Yes, as long as each type describes content that is visible on the page. In practice, Article on its own covers almost every blog post.

## How do you add schema in WordPress?

Writing JSON-LD by hand is fiddly, which is why most bloggers skip it. Visibly AI includes a schema wizard in the editor sidebar: choose Article, FAQ or HowTo from a dropdown, and the plugin adds valid JSON-LD to the page. Article schema is built automatically from the post title, author, dates and featured image.

You can install it free from the [WordPress plugin directory](https://wordpress.org/plugins/visibly-ai/).

## Summary

Use **Article schema** for nearly every post: it is the one of the three that still earns a Google rich result. FAQ and HowTo markup are valid but no longer earn rich results, and no schema type has a measured effect on AI citations. Spend the time you save on answering the question clearly and backing it with evidence.
