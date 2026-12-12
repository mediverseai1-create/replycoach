# Reference audit and implementation checklist

Reference: lavender.ai, audited 12 Dec 2026. The live homepage is a ZoomInfo farewell page, so (your choice) ReplyCoach follows the **full product site**: `/coach`, the archived 2025 homepage and the related pages.

## Design system (measured at 1366px)
- Fonts: Bricolage Grotesque (headings, 600; tags 500) and Manrope (body, 400/500/600/800).
- Colours: primary #6a2be9, violet-dark #5318cc, pink #f0a2fd, yellow #ffd84c, lavender #b0a0ff, violet #eadef8, green #c6f15c, orange #feb591, blue #aec8fd, light-gray #f6f7f9, yellow-light #fdefce, black.
- Fluid type: base 1.111vw below 1440px (16px max), 11px below 992px. H1/H2 = 10em, line-height 0.8. Tag = 6.9em, lime, radius 16px, shadow 6px 8px 0 #000, slightly rotated.
- Cards radius 1em; buttons radius 10px; nav 45px controls; container 90em with ~3.6em gutters.
- Breakpoints: 991, 767, 479.

## Page inventory
| Reference | ReplyCoach | Done |
|---|---|---|
| Home (product) | `/` | Built |
| /coach + pricing | `/coach` | Built |
| /lavender-for/sellers, leaders, anyone | `/for/sellers`, `/for/leaders`, `/for/anyone` | Built |
| /ora (AI agent) | `/scout` | Built |
| /crm | `/crm` | Built |
| /blog, articles | `/blog`, `/blog/[slug]` | Built |
| Knowledge library | `/help` | Built |
| Certification course | `/certification` | Built |
| Playbook, certificate | `/playbook`, `/certificate` | Built |
| Weekly sessions, newsletter | `/weekly`, `/letter` | Built |
| Privacy & Security, policy, terms | `/privacy`, `/privacy-policy`, `/terms` | Built |
| Contact, free access | `/contact`, `/free-access` | Built |
| Sign in / up / recovery | `/login`, `/signup`, `/forgot-password`, `/reset-password` | Built |

## Home / coach section order
1. Announcement bar 2. Nav with dropdowns 3. Purple hero, huge headline, envelope sticker 4. Three coloured proof cards 5. "The #secret to more replies" with circular ribbon 6. Product demo (video slot) 7. "See #themagic": four numbered features with UI mockups 8. "Make coaching magic happen everywhere": integration tiles 9. Pink Sellers 10. Yellow Leaders 11. Lavender Anyone 12. Rotated card slider + "Love" 13. Two benefit cards (AI, security) 14. Pricing: tag, integration marquee, yearly/monthly, four plans, free-access note 15. Purple footer: giant marquee, CTA, newsletter, socials, legal.
Home also carries the email game with leaderboard.

## Role pages
Split hero (colour + portrait) with quote card; mission block; secret-to-replies quote; "Life with" tabbed feature viewer; "Learn with" three cards; footer.

## Scout page
Dark gradient hero; three-step deep dive; scaling band; research (prospect, company, market); reasoning; pricing. CRM page: centred hero, three numbered rows, CTA.

## Product features and workflows
Score an email (0-100), fix issues, tone detection, mobile preview, AI first draft from bullets, personalisation from prospect notes, templates, history, coaching dashboard and insights, team seats, agent (upload leads, train, instruct, research + draft), CSV enrichment, billing and limits.

## Pricing structure
Reference: four tiers with a yearly/monthly toggle. ReplyCoach follows your payment links: Basic $0 (5 analyses + 5 personalisations a month) · Starter $47/month · Pro $97/month · Team by enquiry. No yearly option.

## User journeys
Visitor → sign up → paste email → score → apply fixes → save → open in mail client. Leader → create team → invite → dashboard. Upgrade → payment link → billing request → admin confirms → plan active.

## Deliberate differences (and why)
- No customer quotes, logos, reply-rate statistics, SOC 2 or GDPR claims: ReplyCoach has none yet. The same slots hold clearly labelled example scenarios and product facts.
- Own logo and illustrations; no reference assets or photos.
- No browser extension or native Gmail/Salesforce sync: these need separate builds and vendor approval. The app offers compose links and CSV import/export.
- Scout drafts emails for review; it does not send them.

## Verification (12 Dec 2026)
- Passed: typecheck, production build, 5 unit/database tests, crawl of 37 internal paths (0 broken), signed-out /app redirects to sign in, pricing toggle, game, nav menus (desktop and 390px).
- Visually compared with the reference: hero, proof cards, section headings, role bands, pricing at 1366px; a few pages at 390px. Not every page or section was compared.
- Not tested (no credentials): sign-up, sign-in, recovery, every signed-in screen in a browser, Gemini calls, form and leaderboard writes, payment approval, Hostinger deployment.
