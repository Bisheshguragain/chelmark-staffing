# Chelmark Staffing — Blog Authoring Guide

This guide explains how to add new blog posts to the website. All posts use the same standardised template automatically — no design work needed.

---

## How to Add a New Blog Post

All blog content lives in one file:

```
client/src/data/blogPosts.ts
```

Open that file and add a new entry to the `blogPosts` array following the structure below.

---

## Blog Post Data Structure

```ts
{
  // ── Required fields ────────────────────────────────────────────────
  slug: 'your-url-slug-here',           // URL-safe, hyphen-separated, lowercase
  title: 'Your Full Article Title',     // Displayed in hero and listing cards
  excerpt: 'A 2–3 sentence summary...',// Shown in listing cards and as the lead paragraph
  content: `...markdown content...`,   // Full article body in Markdown (see below)
  category: 'employer-guides',         // See Category Options below
  publishedAt: '2026-07-29',           // ISO date string YYYY-MM-DD
  readTime: 8,                         // Estimated minutes to read
  author: 'Chelmark Staffing Team',    // Author name
  authorRole: 'Recruitment Specialists',

  // ── SEO fields (required) ──────────────────────────────────────────
  metaTitle: 'Your SEO Title | Chelmark Staffing',  // 50–60 characters
  metaDescription: 'Your meta description...',       // 120–160 characters
  tags: ['tag one', 'tag two', 'tag three'],         // 3–8 relevant keywords

  // ── Optional fields ────────────────────────────────────────────────
  sector: 'care',        // 'care' | 'education' | 'fm' | 'security' | 'hospitality' | 'technology'
  featured: true,        // Shows "Featured" badge and appears in featured section on /blog
  updatedAt: '2026-08-01', // ISO date — only set if article was updated after publishing
}
```

---

## Category Options

| Value | Label | Colour |
|-------|-------|--------|
| `employer-guides` | Employer Guides | Navy |
| `compliance` | Compliance & Legal | Red |
| `industry-news` | Industry News | Blue |
| `career-advice` | Career Advice | Green |
| `sector-insights` | Sector Insights | Amber |
| `recruitment-tips` | Recruitment Tips | Purple |

---

## Writing the Content (Markdown)

The `content` field accepts standard Markdown. Use the following conventions:

### Headings
```markdown
## Main Section Heading     ← H2: appears in Table of Contents
### Sub-section Heading     ← H3: appears in Table of Contents
#### Minor heading          ← H4: not in TOC
```

### Lists
```markdown
- Bullet point one
- Bullet point two
- Bullet point three
```

### Bold text
```markdown
**Important term** or key phrase
```

### Blockquotes (for callouts/tips)
```markdown
> **Key insight:** This is a highlighted callout box with a red left border.
```

### Tables
```markdown
| Column A | Column B | Column C |
|----------|----------|----------|
| Value 1  | Value 2  | Value 3  |
| Value 4  | Value 5  | Value 6  |
```

### Links
```markdown
[Link text](https://www.example.com)
[Internal link](/sectors/care)
```

---

## Recommended Article Structure

For best SEO results, follow this structure:

1. **Introduction** (no heading) — 2–3 paragraphs setting context
2. `## What Is [Topic]?` — Define the subject
3. `## Why It Matters` — Business/employer relevance
4. `## Key Requirements / Steps` — Main body (use numbered lists or sub-sections)
5. `## Common Mistakes to Avoid` — Practical value
6. `## How Chelmark Can Help` — Soft CTA linking to relevant sector page
7. `## Frequently Asked Questions` — 3–5 Q&A pairs (boosts AEO/AI search visibility)

---

## SEO Checklist for Each Post

Before publishing, verify:

- [ ] `slug` is unique and contains the primary keyword
- [ ] `metaTitle` is 50–60 characters and contains the primary keyword
- [ ] `metaDescription` is 120–160 characters with a clear value proposition
- [ ] `tags` include the primary keyword and 4–7 related terms
- [ ] `sector` is set if the post relates to a specific sector
- [ ] Article has at least one `## Frequently Asked Questions` section
- [ ] Internal links to `/sectors/:id`, `/jobs`, or `/contact` are included in the content
- [ ] `readTime` is accurate (roughly 200 words per minute)

---

## After Adding a Post

1. **Update the sitemap** — Add the new URL to `client/public/sitemap.xml`:
   ```xml
   <url>
     <loc>https://www.chelmark.co.uk/blog/your-slug-here</loc>
     <lastmod>2026-07-29</lastmod>
     <changefreq>monthly</changefreq>
     <priority>0.7</priority>
   </url>
   ```

2. **Update llms.txt** — Add the post URL to `client/public/llms.txt` under the `## Blog` section:
   ```
   - [Your Article Title](https://www.chelmark.co.uk/blog/your-slug-here): Brief description
   ```

3. **Publish the site** — Click the Publish button in the Manus Management UI.

4. **Request indexing** — In Google Search Console, use URL Inspection → Request Indexing for the new post URL.

---

## Example Minimal Post

```ts
{
  slug: 'how-to-write-a-job-description-uk',
  title: 'How to Write a Job Description That Attracts Top Candidates in the UK',
  excerpt: 'A well-written job description is the foundation of successful recruitment. Learn the key elements that attract qualified candidates and reduce time-to-hire.',
  content: `
## Why Job Descriptions Matter

A clear, compelling job description is your first opportunity to attract the right candidates...

## Key Elements of an Effective Job Description

### 1. Job Title
Use a clear, searchable title...

### 2. Role Summary
...

## Frequently Asked Questions

**How long should a job description be?**
Most effective job descriptions are 300–600 words...
  `,
  category: 'employer-guides',
  sector: undefined,
  publishedAt: '2026-07-29',
  readTime: 6,
  author: 'Chelmark Staffing Team',
  authorRole: 'Recruitment Specialists',
  metaTitle: 'How to Write a Job Description UK | Chelmark Staffing',
  metaDescription: 'Learn how to write a job description that attracts top candidates in the UK. Includes templates, tips, and common mistakes to avoid.',
  tags: ['job description', 'recruitment tips', 'hiring guide', 'UK employers', 'talent attraction'],
  featured: false,
}
```

---

*Last updated: July 2026 — Chelmark Staffing Development Team*
