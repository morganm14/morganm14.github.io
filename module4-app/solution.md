# The solution

> All decisions made. Survey answers (due Thursday) may still change this plan.

## In one sentence
A phone-friendly job search for anyone looking for an entry-level business job after college. Pick several job titles and one or more places (or Remote), and see every real entry-level job that matches, with fake "entry-level" jobs filtered out. Then narrow the list with optional filters for what you want.

## What someone does with it
1. Opens the app on their phone
2. Picks one or more job titles (e.g., financial analyst, marketing coordinator, event coordinator)
3. Picks one or more locations (any of the 5 cities, and/or Remote) and sets must-haves: full time, minimum salary, max experience required (0–1 year)
4. Taps **Show my jobs**
5. Sees every matching job right away
6. Optional: narrows the list with filters on the same page (kind of work, company size, industry, culture, benefits). Jobs that match more of the filters go to the top, each with a short "why it fits" line.
7. Taps a job to see details, then taps **Apply on original site**
8. Optional: uploads a resume to see which jobs and industries it points to, and asks the resume coach questions

## The screens
1. **Job titles**
   - Shows: a list of business job titles, grouped:
     - Finance & analysis: financial analyst, business/data analyst, research analyst, credit analyst
     - Marketing: marketing coordinator/associate, digital marketing
     - Operations: operations analyst, supply chain analyst
     - Sales: sales/business development, account representative
     - Events: event coordinator/associate, events marketing, brand activation/experiential marketing, corporate travel/incentive trip coordinator, fundraising/special events coordinator
   - Tap: select as many as you want → **Next**
2. **Where + must-haves**
   - Shows: locations (pick one or more): Cincinnati, Chicago, Charlotte, Detroit, Charleston, Remote. Also full time, minimum salary, max years of experience.
   - Tap: set each one → **Show my jobs**
3. **Results**
   - Shows: every job matching your titles, locations and must-haves. Each shows title, company, location, salary and experience required.
   - **Filters** (optional, at the top of the list, tap to pick one or more):
     - **Kind of work:** numbers/analysis, people/clients, creative/marketing, research, operations, events/experiences
     - **Company size:** small (under 100), mid (100–1,000), large (1,000+)
     - **Industry:** banking/finance, healthcare, consumer goods, tech, consulting, nonprofit, sports
     - **Culture:** collaborative, independent, fast-paced, structured
     - **Benefits:** health insurance, 401(k) match, tuition help, paid time off, training program
   - With filters on: best fit first, each job with a "why it fits" line. The list never goes to zero by surprise: it shows how many jobs match, and a clear-filters button.
   - Tap a job → Job detail
   - Tap **Edit search** → back to screen 1
4. **Job detail**
   - Shows: a short description of the job (summarized from the posting), salary, experience required, which of your picks it matches
   - If a resume is uploaded: what in the resume fits this job
   - Tap **Apply on original site** → opens the listing on LinkedIn, TeamWork Online or the company's site
5. **Resume coach** (reachable from every screen)
   - Upload a resume (PDF, Word or text). It is read in the browser and never sent anywhere.
   - Shows: the kinds of work and industries the resume points to, with the resume words behind each, and the job titles to try
   - Chat: ask questions about the resume and career next steps
   - **Demo mode for class:** no real AI yet. The fit results come from matching resume words to the listings' tags; chat answers are written in advance. Both are labeled "Demo" on screen.

## What it does not do
- Does not apply for you
- Does not write or rewrite your resume or cover letter (the resume coach only reads it and gives advice)
- No accounts or logins
- No saved jobs list
- No interview prep or networking

## Where the information comes from
- **What the person types in:** job titles, locations, must-haves, and any filters they pick
- **What the app already knows:** a hand-collected set of real entry-level business listings (stored in listings.csv): about 18–23 per city for Cincinnati, Chicago, Charlotte, Detroit and Charleston, plus fully remote US jobs. All come from LinkedIn, TeamWork Online or company career pages.
  - Each listing is tagged with: title, company, location, salary, years of experience required, kind of work, company size, industry, culture, benefits, a short description summarized from the posting, and a link to the original posting
  - Goal: at least 5 listings for every job title on screen 1 (all locations combined)
- **The person's resume (optional):** read only in their browser for the resume coach; not stored or sent

## Open decisions
1. ~~"True to self" questions~~ — decided: kind of work, company size, industry, culture, benefits. Moved from their own screen to optional filters on the results page (Dec 1), because answering them before seeing any jobs cut the list down too far.
2. ~~Which cities~~ — decided: Cincinnati, Chicago, Charlotte NC, Detroit, Charleston SC, plus Remote (added Dec 1). Users can pick more than one.
3. ~~Where the job listings come from~~ — decided: hand-collected from LinkedIn and TeamWork Online (Indeed dropped: it blocked collection) (these sites don't let outside apps pull listings automatically).
4. ~~How many listings~~ — decided: 15–20 per city (75–100 total), plus remote.
5. ~~Sports industry~~ — decided: "sports" added to Industry choices.
6. ~~Resume help~~ — decided: add a resume coach (upload, fit advice, chat). Runs in demo mode for class; real AI later needs a private server to keep the API key hidden.
7. ~~Listings per job title~~ — goal: at least 5 per job title, all locations combined. Still short for some events titles (corporate travel has none in these cities).
8. ~~Who it's for~~ — decided (Dec 1): anyone looking for an entry-level business job after college, not only seniors.
9. ~~"In person" must-have~~ — dropped (Dec 1): picking a city vs. Remote covers it.
