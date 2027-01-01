# Qrio blog plan

This file drives the blog. Three times a week (Monday, Wednesday, Friday) the scheduled task researches, writes and publishes one post (Ashish authorised auto-publishing on 2026-10-15 and three stronger posts a week instead of daily on 2026-10-27). The author shown on every post is Ashish Kumar.

Each post has a `format` (guide, trending, comparison or brand). Formats are an experiment: the weekly SEO check compares them and writes "Next week's post mix" in the newest report in `seo-weekly/`, which the blog task follows.

## Goal

Rank on Google and get cited by AI assistants for people who want an alternative to doomscrolling, and for people who want to stay informed on business, startups and the world quickly. Every post ends with the Qrio call to action (added automatically). Qrio is a free Android app of short videos on business, startups and the world. Posts are text. Since 12 Nov 2026 the site also has watch pages (/watch/<slug>, one per Qrio reel with a short preview and transcript); a "Watch on Qrio" strip of related reels is added under every post automatically, so do not embed videos in the markdown. Where a specific reel fits the post, link its watch page inline (list: content/watch.json, field slug).

## Reader

Young working professionals and students in Indian cities (23 to 32): tech, startups, finance, consulting, top colleges. Curious, busy, a little tired of their feeds.

## Editorial rules (the checker enforces most of these)

- Calm, smart, warm, plain English. Short sentences. Never preachy.
- No em dashes anywhere. No full stop at the end of any heading or title.
- Never use the words: educational, explainer, knowledge, upskill, intellectual. (Words inside URLs are fine.) Since 12 Nov 2026 "learn" and "reels" are allowed and match the brand line "Reels that make you smarter"; use them naturally, not in every post.
- Open with a direct answer in the first two sentences. Then headings that match real questions people type.
- Every number, study or claim must come from a source that was actually opened and read. Never write a statistic from memory. If a figure cannot be verified, leave it out. Say plainly when research is only correlational.
- Link sources inline and list them under `## Sources`.
- Prefer primary sources (the paper, the report, the official site) over blog summaries.
- Be fair to competitors. Balanced lists are cited more and are more honest. If Qrio is mentioned, add a one-line disclosure that we make it.
- 1,200 to 1,900 words. Include one table or list where it helps. Add 3 or 4 FAQ items in the frontmatter, each answer under 60 words.
- Link to other published Qrio posts where relevant (use relative links like `/blog/slug`).
- India context where it is real and sourced. Do not force it.
- Frontmatter: title, description (120 to 160 characters), date, category, format, status: draft, faq.
- Categories: Doomscrolling, Staying informed, Explained, Behind Qrio.

## Queue

Take the first row with status `todo`. After drafting set it to `drafted`. When Ashish approves and the post is published set it to `published`.

| # | Slug | Working title | Category | Target search intent | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | alternative-to-doomscrolling | Alternative to doomscrolling: 7 things to do when you reach for your phone | Doomscrolling | alternative to doomscrolling | published |
| 2 | how-to-stop-doomscrolling | How to stop doomscrolling: steps that work without deleting your apps | Doomscrolling | how to stop doomscrolling | published |
| 3 | why-we-doomscroll | Why we doomscroll: the psychology of why you cannot stop | Doomscrolling | why do we doomscroll | published |
| 4 | is-doomscrolling-bad-for-you | Is doomscrolling bad for you? What the research actually says | Doomscrolling | is doomscrolling bad | published |
| 5 | doomscrolling-at-night | Doomscrolling at night: how to break the bedtime scroll | Doomscrolling | stop doomscrolling at night | published |
| 6 | are-short-videos-bad-for-you | Are short videos bad for you? Separating the research from the panic | Doomscrolling | are short videos bad for you | published |
| 7 | follow-the-news-without-the-anxiety | How to follow the news without the anxiety | Staying informed | news anxiety, stay informed | published |
| 8 | stay-informed-in-5-minutes-a-day | How to stay informed in 5 minutes a day | Staying informed | how to stay informed quickly | published |
| 9 | best-ways-to-follow-indian-business-news | The best ways to follow Indian business news without the noise | Staying informed | indian business news | published |
| 10 | how-to-follow-geopolitics | How to follow geopolitics without reading the news all day | Staying informed | understand geopolitics | published |
| 11 | how-to-follow-indian-startup-news | How to keep up with Indian startup news | Staying informed | indian startup news | published |
| 12 | apps-to-replace-instagram-reels | Apps to replace Instagram Reels when you want to feel smarter | Doomscrolling | alternatives to reels | published |
| 13 | news-diet | What a healthy news diet looks like | Staying informed | healthy news diet | published |
| 14 | short-video-apps-for-business-news-india | Best short video apps for business and world news in India | Staying informed | short video app business news india, apps like inshorts | published |
| 14b | why-we-are-building-qrio | Why we are building Qrio | Behind Qrio | brand, trust | published |
| 15 | how-we-pick-topics | How we pick what goes into a Qrio video | Behind Qrio | trust | published |
| 16 | become-a-qrio-creator | How to become a Founding Creator on Qrio | Behind Qrio | creator recruiting | todo |
| 17 | zetwerk-ipo-explained | Zetwerk IPO: what the company does and why shares slipped | Explained | zetwerk ipo, zetwerk share price | published |
| 18 | how-to-read-an-ipo-prospectus | How to read an IPO prospectus (DRHP) in 20 minutes | Staying informed | how to read drhp, ipo prospectus | published |
| 19 | us-midterms-2026-what-it-means-for-india | US midterms 2026: what the results mean for India | Explained | us midterms india, us midterm results 2026 | published |
| 20 | how-to-read-quarterly-results | How to read a company's quarterly results in 15 minutes | Staying informed | how to read quarterly results, quarterly results india | published |
| 21 | what-is-repo-rate-and-your-emi | What is the repo rate and how does it change your EMI | Staying informed | what is repo rate, repo rate hike emi | published |
| 22 | gold-smuggling-india-import-duty | Why gold smuggling jumped in India after the 15% duty | Explained | gold smuggling india, gold import duty 2026 | published |
| 23 | qrio-vs-youtube-shorts | Qrio vs YouTube Shorts: which is better when you want to get smarter, not just scroll | Doomscrolling | youtube shorts alternative for useful videos | published |
| 24 | apps-like-inshorts-but-video | Apps like Inshorts, but video: short news and business apps compared | Staying informed | apps like inshorts video | published |
| 25 | best-short-video-apps-for-students-india | Short video apps for students in India that are actually useful | Staying informed | useful short video apps for students | published |
| 26 | what-is-cpi-inflation-india | What is CPI inflation and how to read India's number | Staying informed | what is cpi inflation, cpi inflation india | published |
| 27 | wpi-inflation-india-october-2026 | Wholesale inflation hit 12.29%: what it means for you | Explained | wpi inflation, wpi inflation october 2026, wpi vs cpi | published |
| 28 | blinkist-vs-instagram | Instagram vs Blinkist: which is worth your scroll time | Doomscrolling | instagram vs blinkist, blinkist vs instagram | published |
| 29 | what-is-gdp-india | What is GDP and how to read India's GDP number | Staying informed | what is gdp, india gdp growth, how to read gdp data | published |
| 30 | tata-sons-listing-explained | Tata Sons listing: why the RBI wants it public, who objects | Explained | tata sons ipo, tata sons listing, tata sons board meeting | published |
| 31 | why-is-the-rupee-falling | Why does the rupee fall against the dollar | Staying informed | why is rupee falling, rupee vs dollar, rupee record low | published |
| 32 | idbi-bank-fairfax-deal-bank-strike | IDBI Bank sale to Fairfax: why banks strike on 3 December | Explained | bank strike 3 december, idbi bank fairfax deal, idbi bank privatisation | published |
| 33 | what-is-gmp-in-ipo | What is GMP in an IPO, and should you trust it | Staying informed | what is gmp in ipo, ipo gmp, grey market premium | published |
| 34 | what-is-fiscal-deficit-india | What is fiscal deficit, and why India's number matters | Staying informed | what is fiscal deficit, fiscal deficit india 2026-27, fiscal deficit vs revenue deficit | published |
| 35 | spicejet-flights-suspended-explained | SpiceJet flights suspended: what happened and what comes next | Explained | spicejet flights suspended, spicejet refund, spicejet news | published |
| 36 | sensex-vs-nifty | Sensex vs Nifty: what they are and how to read them | Staying informed | sensex vs nifty, difference between sensex and nifty, what is nifty 50 | published |
| 37 | fii-vs-dii | FII vs DII: what they mean and how to read the daily data | Staying informed | fii dii data, fii and dii meaning, fii vs dii | published |
| 38 | atomberg-ipo-explained | Atomberg IPO: what 132x demand bought and who is selling | Explained | atomberg ipo, atomberg ipo allotment status, atomberg ipo listing date | published |
| 39 | how-ipo-allotment-works | How IPO allotment works in India, and why you missed out | Staying informed | ipo allotment process, how ipo allotment works, ipo allotment chances | published |
| 40 | what-is-current-account-deficit | What is current account deficit, and how to read India's number | Staying informed | what is current account deficit, current account deficit india, cad meaning | published |
| 41 | psu-bank-fdi-limit-49-percent-explained | PSU bank FDI to 49%: why bank shares fell on 21 December | Explained | psu bank fdi limit 49, why psu bank shares fell, banking corporate governance reforms bill 2026 | published |
| 42 | what-is-pe-ratio | What is the P/E ratio, and how to read it | Staying informed | what is pe ratio, pe ratio meaning, nifty pe ratio | published |
| 43 | what-is-market-cap | What is market cap, and what large, mid and small cap mean | Staying informed | what is market cap, market capitalisation meaning, large cap mid cap small cap | published |
| 44 | best-newsletters-indian-startup-funding | Best newsletters and news sites to follow Indian startup funding (comparison) | Staying informed | news sites for indian startup funding, startup funding newsletter india | published |
| 45 | apps-like-blinkist-business-startups-india | Apps like Blinkist for business and startups in India (comparison) | Staying informed | apps like blinkist, blinkist alternatives india | published |

Row 14 (short video apps) is an honest comparison list: include real alternatives (for example Inshorts, Seekho, YouTube Shorts channels, newsletters), verify each app's details on its own store page, be fair about where each is better, and add a one-line disclosure that we make Qrio. Research found no credible page ranking for this query, and AI assistants cite lists like it most.

Rows 44 and 45 are comparisons, written in that order. Same standard as row 14: check each option on its own site or store page, say where each is better than Qrio, and add the one-line disclosure. In row 44 link to how-to-follow-indian-startup-news; in row 45 link to blinkist-vs-instagram and apps-to-replace-instagram-reels. The weekday formats in routines/blog.md decide which row to take: on Wednesday and Friday take a "(comparison)" row, even if another `todo` row comes first or a big story is breaking.

After row 16, or whenever a big story is breaking in business, startups or geopolitics, draft a topic post tied to a Qrio video theme (for example a company, a deal, a policy). Use the `Explained` category, verify every fact from at least two sources, and keep it balanced.
