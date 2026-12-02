---
title: "How to Add FAQ Schema to WordPress (and Whether You Still Should)"
date: "2026-06-21"
description: "How to add FAQ schema to WordPress without code, and what it does in 2026: Google stopped showing FAQ rich results on May 7, 2026, and the research finds no effect on AI citations. Here's when it is still worth adding."
readTime: "6 min read"
---

## Should you still add FAQ schema to WordPress?

For most posts, no longer as a priority. Google stopped showing FAQ rich results on May 7, 2026, and a 2026 study of 468,037 AI citations found no effect from FAQ blocks or schema markup once pages on the same site were compared ([Chen and Koudas, 2026](https://arxiv.org/abs/2610.15033)). FAQ markup is still valid and does no harm, so you don't need to remove it. If you want to add it, this guide shows how.

**FAQ schema:** structured data in JSON-LD format that lists the questions a page answers and the answer to each.

## What changed with FAQ rich results?

Google limited FAQ rich results to government and health sites in 2023, then stopped showing them for everyone on May 7, 2026, and removed the FAQ documentation in June 2026 ([Google Search Central updates](https://developers.google.com/search/updates)). Google also says its AI Overviews and AI Mode need no special schema ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)).

## What gets content cited by AI instead?

Matching the question someone asks and backing the answer with evidence. A paragraph that closely answers the query was linked to 15.5% more citations in the 2026 study, and adding statistics and quotations lifted visibility in AI answers by roughly 30 to 40% in the original GEO experiments ([Aggarwal et al., KDD 2024](https://arxiv.org/abs/2311.09735)). The [10 signals guide](/blog/10-signals-ai-citation) covers each one.

A visible FAQ section on the page can still help readers. Just write each answer as a complete, self-contained paragraph, because that is what an engine can lift.

## How do you add FAQ schema to WordPress without code?

The easiest way is the Schema Markup panel in **Visibly AI**, a free plugin that works in the block editor and the Classic Editor.

### Step 1: Install Visibly AI

Install it free from the [WordPress plugin directory](https://wordpress.org/plugins/visibly-ai/) and activate it under Plugins.

### Step 2: Open the Visibly AI panel

Open any post in the editor and click the Visibly AI icon in the top toolbar to open its sidebar.

### Step 3: Choose FAQ

In the Schema Markup section, select **FAQ** from the schema type dropdown.

### Step 4: Add your questions and answers

Click **+ Add Question** and enter each question and answer. Use questions and answers that appear on the page itself, since structured data should match visible content.

### Step 5: Save the post

Save or update the post. Visibly AI adds the JSON-LD to the page automatically. You don't need to touch any code or template files.

### Step 6: Check the markup

Open the published post, view the page source and search for `FAQPage`, or paste the URL into the [Schema Markup Validator](https://validator.schema.org/).

## How do you add FAQ schema to WordPress manually?

Add the JSON-LD to the post yourself.

### The JSON-LD format

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is FAQ schema?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "FAQ schema is structured data that lists the questions a page answers and the answer to each."
      }
    }
  ]
}
```

### How to add it in WordPress

1. Open your post in the block editor
2. Add a **Custom HTML** block at the end of the post
3. Paste the JSON-LD inside a script tag:

```html
<script type="application/ld+json">
{ your JSON-LD here }
</script>
```

4. Publish

This works, but you have to update it by hand whenever the Q&A content changes.

## When is FAQ schema still worth adding?

When the page genuinely is a list of questions and answers, such as a support or product FAQ page, and you want the content described accurately for any tool that reads structured data. For a typical blog post, Article schema is the better default, because it can still earn a Google rich result. See [FAQ vs HowTo vs Article schema](/blog/faq-vs-howto-vs-article-schema).

## Summary

You can add FAQ schema to WordPress in a few minutes with Visibly AI's free schema wizard, or by hand with a Custom HTML block. But Google no longer shows FAQ rich results, and the research finds no effect on AI citations. Put your effort into answering the question clearly and backing it with evidence.
