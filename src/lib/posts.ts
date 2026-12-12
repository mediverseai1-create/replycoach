// Blog, guide and help content. Body format: "## heading", "- list item", blank line between blocks.
export type Post = { slug: string; title: string; cat: string; roles: string[]; date: string; excerpt: string; body: string };

export const CATEGORIES = ["Cold email", "Frameworks", "Personalisation", "AI", "Sales tips", "Product help"];
export const ROLE_FILTERS = ["SDR", "AE", "Sales leader", "Recruiter", "Jobseeker", "Founder"];

const p = (slug: string, title: string, cat: string, roles: string, date: string, excerpt: string, body: string): Post =>
  ({ slug, title, cat, roles: roles.split(","), date, excerpt, body });

export const POSTS: Post[] = [
  p("cold-email-basics", "Cold email basics: the four parts that matter", "Cold email", "SDR,AE,Founder", "2026-11-30",
    "Subject, opener, reason and ask. Get these right before anything clever.",
    `A cold email interrupts someone. It earns a reply when it is quick to read and clearly about the reader.

## Subject
Use one to four plain words that sound like an internal note: "onboarding plan" or "Q3 hiring". Capitals, emojis and promises make it look like an advert.

## Opener
Start with something true about them: a role they posted, a launch, a point they made in public. If you have nothing, say why people in their job usually care, and do not pretend to know more.

## Reason
Name one problem and what changes if it is solved. One proof point is enough, and only if you can stand behind it.

## Ask
End with one small question. "Worth a look?" is easier to answer than a request for thirty minutes on a named day.

## Follow up
- Add something new each time.
- Keep each follow-up shorter than the last.
- Stop when they say no, and say thank you.`),
  p("frameworks-that-hold-up", "Three email frameworks that hold up", "Frameworks", "SDR,AE", "2026-11-18",
    "Structures you can reuse without sounding like a template.",
    `A framework is a shape, not a script. Fill it with facts about one person.

## Trigger, problem, question
"You are hiring four reps. New hires often take weeks to get replies. Is ramp time on your list?"

## Observation, contrast, offer
Say what you noticed, what usually happens next, and offer something small such as an example or a short note.

## Honest guess
"I am guessing renewals get busy in May. If so, would a checklist help? If not, ignore me." It admits the uncertainty and is easy to correct.

## Before sending
- Under 90 words.
- One ask.
- Read it on a phone.`),
  p("personalisation-mistakes", "Personalisation mistakes that cost you replies", "Personalisation", "SDR,AE,Recruiter", "2026-11-05",
    "A first name and a university mention are not personalisation.",
    `Readers can tell when a detail was pasted in to look personal.

## Mistakes
- A compliment that could fit anyone.
- A fact unrelated to the reason you are writing.
- Three details in a row, which reads like surveillance.
- Getting the detail wrong.

## What works
Pick one fact that explains why you are writing today, and connect it to the problem in the next sentence.

## When you find nothing
Write for the role instead. A clear, honest note about a common problem beats an invented connection.`),
  p("subject-lines", "Subject lines that get opened", "Cold email", "SDR,Jobseeker,Founder", "2026-10-22",
    "Short, plain and specific beats clever.",
    `The subject has one job: get the email opened by the right person without misleading them.

## Keep it short
One to four words survive on a phone screen.

## Be specific
"support backlog" tells the reader what is inside. "Quick question" does not.

## Avoid
- ALL CAPS and exclamation marks.
- "Re:" on a thread that never happened.
- Words like free, urgent and guaranteed.`),
  p("using-ai-without-sounding-like-it", "Using AI without sounding like it", "AI", "SDR,AE,Recruiter,Founder", "2026-10-09",
    "Give the model facts, then edit like a person.",
    `AI drafts are only as good as what you give them.

## Give it facts
Three bullet points about the person and your reason for writing beat a one-line prompt.

## Check every claim
Models can produce confident sentences about things that never happened. Delete anything you cannot verify.

## Edit for voice
Read it aloud. Cut words you would never say. Then score it again.`),
  p("weekly-email-review", "Run a weekly email review in 30 minutes", "Sales tips", "Sales leader", "2026-09-25",
    "One habit a week, chosen from your own numbers.",
    `Long reviews of many emails change little. Pick one habit.

## Agenda
- Five minutes: look at average score and replies.
- Ten minutes: choose the most missed check.
- Ten minutes: rewrite one real example together.
- Five minutes: agree what to try this week.

## Ground rules
Coach the email, not the person. Volunteers share their own drafts.`),
  p("onboarding-new-reps", "Onboarding new reps with email feedback", "Sales tips", "Sales leader", "2026-09-11",
    "Feedback on day one is worth more than a playbook on day thirty.",
    `New reps copy what they see. Give them a scored example early.

## First week
- Read the playbook.
- Score three old team templates and discuss why they pass or fail.
- Write five drafts for real accounts and review them.

## First month
Watch reply outcomes, not only volume.`),
  p("recruiting-emails", "Recruiting notes candidates answer", "Frameworks", "Recruiter", "2026-08-28",
    "Say why them, what the job is and what happens next.",
    `Good candidates get many messages. Respect their time.

## Include
- The specific work that made you write.
- Role, location or remote, and the salary range if you can.
- A small next step.

## Skip
"Exciting opportunity" and long company history.`),
  p("job-search-emails", "Your first job-search email", "Cold email", "Jobseeker", "2026-08-14",
    "Ask for something small and make your relevance obvious.",
    `Write to the person who would work with you, not a general inbox, when you can.

## Shape
Who you are in one line, the piece of their work that caught your attention, one example of yours, and one question.

## Example ask
"Would you be open to two questions about how your team hires juniors?"`),
  p("follow-up-after-a-call", "The follow-up after a cold call", "Frameworks", "SDR,AE", "2026-07-31",
    "When someone says “send me something”, send something short.",
    `Write it while the call is fresh.

## Include
- What they told you, in their words.
- The one thing you promised.
- A single next step.

Do not attach a long deck unless they asked for it.`),
  p("score-explained", "How the ReplyCoach score works", "Product help", "SDR,AE,Sales leader,Recruiter,Jobseeker,Founder", "2026-12-01",
    "Eight checks, 100 points, the same result every time.",
    `The score is calculated by fixed rules in the app, not guessed by an AI model.

## The checks
- Length, 20 points: 25 to 90 words.
- Reading level, 15 points: grade 6 or lower.
- Reader focus, 15 points: "you" at least as often as "I" or "we".
- One clear ask, 15 points.
- Subject line, 10 points: 1 to 4 plain words.
- Mobile layout, 10 points: short paragraphs.
- Deliverability, 8 points: no common trigger words.
- Plain language, 7 points: no stock phrases.

## What it is not
It is a writing guide, not a promise of replies. The checks are tuned for English.`),
  p("getting-started", "Getting started with ReplyCoach", "Product help", "SDR,AE,Founder,Jobseeker,Recruiter", "2026-12-01",
    "Create an account and score your first email.",
    `## Steps
- Create an account and confirm your email address.
- Open Email Coach, paste a subject and body.
- Fix the checks marked in the side panel.
- Save it, then open it in your mail app.

## AI features
Rewrite, first draft and personalise send your text to Google's Gemini API.`),
  p("csv-import", "Importing leads from a CSV", "Product help", "SDR,AE,Sales leader", "2026-12-01",
    "The columns Scout understands and how to export results.",
    `## Columns
The first row must be a header. "name" is required. "email", "title", "company" and "notes" are optional. Up to 200 rows per import.

## From a CRM
Export contacts as CSV and rename the columns to match.

## Results
Export researched leads with their angle, draft and score, then import that file into your CRM or sending tool.`),
  p("teams-and-billing", "Teams, plans and billing", "Product help", "Sales leader", "2026-12-01",
    "How seats work and when a paid plan starts.",
    `## Teams
Create a team on the Team page and invite people by the email address they sign up with. They accept inside the app.

## Paying
Choose a plan on the Billing page, pay through the checkout link, then submit your payment reference.

## Activation
A plan starts once we have confirmed the payment. Returning from the checkout page does not activate it by itself.

## Cancelling
Use the link in your payment receipt, or contact us.`),
];
