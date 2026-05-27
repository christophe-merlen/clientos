import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const appSettings = {
  id: "global",
  workspaceName: "ClientOS",
  ownerName: "Freelance Studio",
  defaultHourlyRate: 75,
  defaultCurrency: "USD",
  accentColor: "cyan",
  dashboardDensity: "comfortable",
  showRevenue: true,
  defaultProjectPrice: 4800,
  defaultMonthlyMaintenanceFee: 450,
  defaultPackageName: "Website Growth Package",
};

const clients = [
  {
    id: "c-001",
    businessName: "Northline Studio",
    contactName: "Maya Patel",
    email: "maya@northlinestudio.com",
    phone: "(555) 013-4201",
    status: "active-project",
    package: "Brand Site Sprint",
    projectPrice: 4800,
    monthlyFee: 450,
    notes:
      "Wants a portfolio-forward site with a CMS handoff and a tighter inquiry flow.",
    industry: "Interior design",
    currentProject: "Homepage direction and case-study templates",
    nextMilestone: "Design review",
  },
  {
    id: "c-002",
    businessName: "Forma Fitness",
    contactName: "Jordan Ellis",
    email: "jordan@formafitness.co",
    phone: "(555) 018-2409",
    status: "active-project",
    package: "Launch Build",
    projectPrice: 7200,
    monthlyFee: 650,
    notes:
      "New studio opening soon. Needs membership landing pages, local SEO, and class schedule polish.",
    industry: "Boutique fitness",
    currentProject: "Webflow-to-Next marketing site",
    nextMilestone: "QA pass",
  },
  {
    id: "c-003",
    businessName: "Ash & Acre",
    contactName: "Lena Ortiz",
    email: "lena@ashandacre.com",
    phone: "(555) 017-8118",
    status: "completed",
    package: "Care Plan Plus",
    projectPrice: 3200,
    monthlyFee: 375,
    notes:
      "Monthly updates, menu refreshes, and campaign landing pages for seasonal events.",
    industry: "Restaurant",
    currentProject: "Summer private events page",
    nextMilestone: "Copy approval",
  },
  {
    id: "c-004",
    businessName: "Keystone Legal",
    contactName: "Amir Brooks",
    email: "amir@keystonelegal.com",
    phone: "(555) 019-1220",
    status: "proposal-sent",
    package: "Authority Site",
    projectPrice: 9100,
    monthlyFee: 800,
    notes:
      "Referral from a past client. Prioritizes trust, speed, attorney profiles, and conversion clarity.",
    industry: "Legal services",
    currentProject: "Proposal and scope",
    nextMilestone: "Discovery call",
  },
  {
    id: "c-005",
    businessName: "Bright Table Co.",
    contactName: "Sofia Nguyen",
    email: "sofia@brighttable.co",
    phone: "(555) 014-9064",
    status: "discovery-call",
    package: "Shop Refresh",
    projectPrice: 5400,
    monthlyFee: 0,
    notes:
      "Waiting on product photography before the Shopify landing page refresh can continue.",
    industry: "Home goods",
    currentProject: "Product launch page",
    nextMilestone: "Asset delivery",
  },
];

const tasks = [
  {
    id: "t-001",
    clientId: "c-002",
    title: "Run final mobile QA",
    description:
      "Check checkout links, class schedule embeds, and mobile spacing before launch.",
    status: "in-progress",
    priority: "urgent",
    dueDate: "2026-05-27",
  },
  {
    id: "t-002",
    clientId: "c-001",
    title: "Prepare homepage review notes",
    description:
      "Package the latest hero, work grid, and inquiry CTA options for review.",
    status: "to-start",
    priority: "high",
    dueDate: "2026-05-28",
  },
  {
    id: "t-003",
    clientId: "c-003",
    title: "Publish events page copy",
    description:
      "Add approved private dining copy and schedule metadata for search.",
    status: "to-start",
    priority: "urgent",
    dueDate: "2026-05-29",
  },
  {
    id: "t-004",
    clientId: "c-004",
    title: "Send discovery recap",
    description:
      "Summarize goals, pages, integrations, and decision timeline after the intro call.",
    status: "completed",
    priority: "medium",
    dueDate: "2026-05-24",
  },
  {
    id: "t-005",
    clientId: "c-001",
    title: "Build CMS field map",
    description:
      "Define fields for projects, testimonials, services, and homepage modules.",
    status: "in-progress",
    priority: "medium",
    dueDate: "2026-06-01",
  },
  {
    id: "t-006",
    clientId: "c-005",
    title: "Request photo delivery date",
    description:
      "Check whether the product shoot can be delivered before next week's sprint.",
    status: "to-start",
    priority: "low",
    dueDate: "2026-06-03",
  },
  {
    id: "t-007",
    clientId: "c-002",
    title: "Connect launch analytics",
    description:
      "Confirm pixels, conversion events, and form tracking are firing correctly.",
    status: "completed",
    priority: "high",
    dueDate: "2026-05-25",
  },
  {
    id: "t-008",
    clientId: "c-003",
    title: "Design campaign banner",
    description:
      "Create one homepage banner for the summer tasting menu announcement.",
    status: "in-progress",
    priority: "medium",
    dueDate: "2026-06-04",
  },
];

const meetings = [
  {
    id: "m-001",
    clientId: "c-001",
    title: "Homepage direction review",
    date: "2026-05-28",
    time: "10:30 AM",
    duration: "45 min",
    channel: "Zoom",
    notes: "Walk through hero options, case-study flow, and booking CTA.",
  },
  {
    id: "m-002",
    clientId: "c-004",
    title: "Discovery call",
    date: "2026-05-29",
    time: "2:00 PM",
    duration: "60 min",
    channel: "Google Meet",
    notes: "Confirm sitemap, attorney profile needs, and launch timeline.",
  },
  {
    id: "m-003",
    clientId: "c-002",
    title: "Launch readiness check",
    date: "2026-06-01",
    time: "11:00 AM",
    duration: "30 min",
    channel: "Phone",
    notes: "Review QA list and final launch blockers.",
  },
  {
    id: "m-004",
    clientId: "c-003",
    title: "Care plan planning",
    date: "2026-06-03",
    time: "1:30 PM",
    duration: "45 min",
    channel: "Zoom",
    notes: "Pick June campaign priorities and menu update windows.",
  },
];

const documentFolders = [
  { id: "df-sales", name: "Sales" },
  { id: "df-offers-pricing", name: "Offers & Pricing" },
  { id: "df-contracts", name: "Contracts" },
  { id: "df-onboarding", name: "Onboarding" },
  { id: "df-delivery", name: "Delivery" },
  { id: "df-objections", name: "Objections" },
];

const documents = [
  {
    id: "d-sales-call-script",
    folderId: "df-sales",
    title: "Sales Call Script",
    type: "script",
    content: `# Sales Call Script

Goal:
Run a calm, helpful sales call that diagnoses the business problem first, then positions the website as a tool for more leads, trust, and easier sales.

Before the call:
- Review their current website, Google Business Profile, Instagram, and any ads.
- Write down 3 quick observations: confusing message, weak call to action, slow mobile experience, outdated design, missing service pages, poor local SEO, etc.
- Know the likely package before the call, but do not pitch too early.

Opening:
Hey [Name], thanks for taking the time today. I looked through your site and business a bit before this call. My goal is to understand what you need the website to do for the business, what is not working right now, and whether I can help. If it seems like a fit, I can walk you through the best option and send a clear proposal after.

Set the agenda:
- Quick context on the business
- What is working and not working with the current site
- Goals, timeline, and budget range
- Best-fit package and next steps

Positioning questions:
- What made you start looking for website help now?
- What would a successful website do for the business?
- Are you mainly trying to get more leads, look more professional, explain your services better, or support a launch?
- What kinds of customers do you want more of?

Mini audit section:
I noticed a few areas that may be costing you leads:
- The main headline could be clearer about who you help and what you do.
- The contact path could be more direct on mobile.
- The service information could answer more buyer questions before they call.

Transition to offer:
Based on what you shared, I think the site needs more than a visual refresh. It needs clearer messaging, a stronger page structure, and a smoother path for visitors to contact you.

Soft close:
The package I would recommend is [Package]. It includes [key deliverables], usually takes [timeline], and starts at [price]. If that sounds reasonable, I will send a proposal with the scope, payment schedule, and next steps.

End the call:
Thanks again. I will send the proposal by [time/day]. If everything looks good, the next step is signing the agreement and paying the deposit to reserve the project slot.`,
  },
  {
    id: "d-discovery-questions",
    folderId: "df-sales",
    title: "Discovery Questions",
    type: "script",
    content: `# Discovery Questions

Business context:
- What does your business sell, and who is your best customer?
- How do most customers currently find you?
- Which service or offer is most profitable?
- Are you trying to grow a specific service, location, or customer type?
- What makes people choose you instead of a competitor?

Current website:
- What do you like about the current site?
- What feels outdated, confusing, or hard to manage?
- Are visitors contacting you from the site right now?
- Do you know how many leads or bookings the site brings in each month?
- What pages or information are missing?

Customer behavior:
- What questions do prospects always ask before buying?
- What objections do they usually have?
- What proof helps them trust you? Reviews, photos, case studies, credentials, before and afters?
- What should a visitor do next: call, book, request a quote, visit the store, buy online?

Project scope:
- Do you need copywriting help, or will you provide the content?
- Do you already have photos, brand colors, logo files, and testimonials?
- Do you need integrations like booking, forms, payments, email signup, CRM, or analytics?
- Who will provide feedback and approve the final site?

Timeline and budget:
- Is there a launch date or event driving the timeline?
- What happens if the website is not improved in the next few months?
- Have you set aside a budget range for this?
- Are you looking for a one-time build, monthly support, or both?

Decision:
- Besides you, who needs to approve the project?
- What would make you feel confident moving forward?
- If the proposal matches what we discussed, when would you want to start?`,
  },
  {
    id: "d-closing-script",
    folderId: "df-sales",
    title: "Closing Script",
    type: "script",
    content: `# Closing Script

Purpose:
End the call by making the next step clear, professional, and low-pressure.

Recap the situation:
From what you shared, the main issue is not only that the website looks outdated. It is that potential customers may not quickly understand what you offer, why they should trust you, and what to do next.

Recap their goals:
You want the new site to:
- Make the business look more professional
- Explain your services clearly
- Help more local customers contact you
- Be easier to update and maintain
- Support [specific goal from call]

Recommend the offer:
The best fit is the [Package Name]. It would include:
- Strategy and sitemap
- Clear page structure
- Website design and development
- Mobile optimization
- Contact or booking flow
- Basic SEO setup
- Launch checklist

Price anchor:
For a project like this, the investment is [price]. I usually split that into [payment schedule], so you are not paying everything upfront.

Timeline:
Once the deposit and agreement are handled, the typical timeline is [timeline]. The biggest factor is how quickly we get content, photos, and feedback.

Close option 1 - proposal close:
If this sounds aligned, I will send a proposal today with the exact scope, timeline, and payment terms. You can review it, and if it feels good, we can reserve the start date.

Close option 2 - direct close:
Based on everything we discussed, do you feel comfortable moving forward with this package?

If yes:
Great. I will send the agreement and deposit invoice. Once those are complete, I will send the onboarding checklist and book the kickoff.

If maybe:
Totally fair. What part do you want to think through before making a decision?

If price hesitation:
I understand. The way I would look at it is this: the site should help you look more trustworthy, answer buyer questions faster, and turn more visitors into inquiries. If it brings even a few good customers, it can pay for itself pretty quickly.`,
  },
  {
    id: "d-website-packages",
    folderId: "df-offers-pricing",
    title: "Website Packages",
    type: "pricing",
    content: `# Website Packages

Use these as starter packages. Adjust prices based on scope, confidence, demand, and local market.

Starter Site - from $2,500 to $3,500
Best for:
- New local businesses
- Solo service providers
- Simple brochure sites
- Businesses that need credibility fast

Includes:
- 1 strategy call
- 4 core pages: Home, About, Services, Contact
- Mobile responsive design
- Contact form
- Basic on-page SEO setup
- Google Analytics or basic tracking
- Launch checklist
- 1 revision round

Timeline:
2 to 3 weeks after content is received.

Growth Site - from $4,500 to $6,500
Best for:
- Established local businesses
- Service businesses with multiple offers
- Businesses that need stronger lead generation

Includes:
- Strategy and sitemap
- 6 to 8 pages
- Service page structure
- Conversion-focused homepage
- Copy editing for clarity
- Contact or booking flow
- Testimonials and trust sections
- Basic local SEO structure
- Analytics setup
- 2 revision rounds
- Launch support

Timeline:
4 to 6 weeks.

Authority Site - from $7,500 to $10,000+
Best for:
- Higher-ticket service businesses
- Professional firms
- Businesses competing in a crowded local market
- Clients who need deeper strategy and stronger trust-building

Includes:
- Website strategy workshop
- Sitemap and messaging direction
- 8 to 12 pages
- Advanced service pages
- Case study or portfolio structure
- Lead capture flow
- Conversion copy support
- Local SEO foundation
- Analytics and event tracking
- Launch QA
- 30 days of post-launch support

Timeline:
6 to 8 weeks.

How to choose the package:
- If they need credibility: Starter
- If they need leads: Growth
- If they need strategy, trust, and authority: Authority`,
  },
  {
    id: "d-add-ons-monthly-fees",
    folderId: "df-offers-pricing",
    title: "Add-ons & Monthly Fees",
    type: "pricing",
    content: `# Add-ons & Monthly Fees

Project add-ons:
- Extra standard page: $350 to $750
- Extra landing page: $650 to $1,200
- Copywriting for one page: $300 to $600
- Full website copy support: $1,000 to $2,500
- Booking integration: $300 to $800
- Payment integration: $400 to $1,000
- Blog or resource setup: $500 to $1,200
- Portfolio or case study template: $500 to $1,000
- Before and after gallery: $300 to $700
- Email signup integration: $250 to $600
- Basic brand cleanup: $500 to $1,500
- Extra revision round: $300 to $750
- Rush timeline fee: 20 to 40 percent of project total

Monthly care plans:

Essential Care - $250 to $350 per month
Best for small businesses that want peace of mind.
- Software and plugin updates, if applicable
- Basic uptime checks
- Monthly backup check
- Small content updates up to 30 minutes
- Email support

Growth Care - $450 to $650 per month
Best for businesses actively improving the site.
- Everything in Essential
- Up to 2 hours of updates per month
- Monthly performance check
- Landing page or section tweaks
- Basic analytics review
- Priority support

Priority Partner - $800 to $1,200 per month
Best for businesses that treat the website as a sales channel.
- Everything in Growth
- Up to 4 hours of updates per month
- Conversion improvements
- Campaign landing page support
- Quarterly strategy call
- Faster turnaround

Positioning line:
The website is not finished forever after launch. The monthly plan keeps it healthy, current, and improving as the business grows.`,
  },
  {
    id: "d-generic-website-contract",
    folderId: "df-contracts",
    title: "Generic Website Contract",
    type: "contract",
    content: `# Generic Website Contract

Important note:
This is starter business content, not legal advice. Have a qualified lawyer review and adapt this agreement before using it with clients.

Parties:
This agreement is between [Freelancer Name] and [Client Business Name] for the website project described in the approved proposal.

Project scope:
The freelancer will design and develop the website described in the proposal. The proposal should list:
- Pages included
- Key features
- Integrations
- Timeline
- Revision rounds
- Deliverables
- Payment schedule

Client responsibilities:
The client agrees to provide required materials on time, including:
- Logo files
- Photos and videos
- Written content or content feedback
- Login access if needed
- Business information
- Timely feedback and approvals

Timeline:
The project timeline begins after the agreement is signed, deposit is paid, and required kickoff materials are received. Delays in client feedback, content, approvals, or access may delay the timeline.

Revisions:
The project includes [number] revision rounds. Revisions must relate to the approved scope. New pages, new features, major direction changes, or additional revision rounds may require a change order and additional fees.

Payment:
The client agrees to pay according to the payment schedule in the proposal. Work may pause if an invoice becomes overdue.

Changes to scope:
If the client requests work outside the approved scope, the freelancer will provide an estimate or change order before starting that additional work.

Client approvals:
Once a design, page, feature, or final website is approved, later changes may be treated as additional work.

Ownership:
After final payment is received, the client owns the final website deliverables created specifically for the project. The freelancer may retain ownership of pre-existing tools, processes, code snippets, frameworks, templates, and know-how used to create the work.

Portfolio use:
Unless agreed otherwise, the freelancer may display the completed project in a portfolio, case study, or social media post.

Cancellation:
Either party may end the project in writing. The client is responsible for payment for work completed up to the cancellation date. Deposits may be non-refundable depending on the terms in the proposal.

Limitation:
The freelancer is not responsible for lost revenue, third-party platform outages, search engine ranking changes, or issues caused by changes made by someone else after handoff.

Acceptance:
By signing, both parties agree to the scope, responsibilities, payment terms, and project process described in this agreement and the approved proposal.`,
  },
  {
    id: "d-payment-terms",
    folderId: "df-contracts",
    title: "Payment Terms",
    type: "contract",
    content: `# Payment Terms

Important note:
This is starter business content, not legal advice. Have a qualified lawyer review and adapt payment terms before using them with clients.

Default project payment schedule:
- 50 percent deposit to reserve the project slot
- 25 percent due after design approval or midpoint milestone
- 25 percent due before launch, migration, or final handoff

Smaller project option:
- 50 percent deposit
- 50 percent before launch or handoff

Monthly service terms:
- Monthly care plans are billed at the start of each month.
- Work begins after the monthly invoice is paid unless otherwise agreed.
- Unused monthly hours do not roll over unless stated in writing.

Late payments:
Invoices are due within 7 days unless the proposal states otherwise. If payment is late, project work may pause until the invoice is paid.

Launch and handoff:
The website will not be launched, transferred, or handed off until the final project invoice is paid in full.

Deposit:
The deposit reserves time on the freelancer's calendar and allows project planning to begin. The deposit may be non-refundable depending on the agreement.

Out-of-scope work:
Requests outside the approved scope will be quoted separately. Additional work may require payment before it is scheduled.

Client delays:
If the project is delayed because content, feedback, approvals, or access are not provided, the freelancer may adjust the timeline. If the delay is significant, a restart fee may apply.

Payment methods:
Accepted payment methods:
- Bank transfer
- Credit or debit card
- Online invoice payment
- Other: [list method]

Simple payment reminder:
To keep the project moving, invoices need to be paid on time. I will always communicate upcoming milestones clearly so there are no surprises.`,
  },
  {
    id: "d-new-client-checklist",
    folderId: "df-onboarding",
    title: "New Client Checklist",
    type: "checklist",
    content: `# New Client Checklist

Before accepting the project:
- Confirm the client has a real business need, not just a vague design preference.
- Confirm the budget range.
- Confirm timeline expectations.
- Confirm who gives feedback and who approves final decisions.
- Confirm the package and scope.

After proposal approval:
- Send agreement.
- Send deposit invoice.
- Confirm signed agreement.
- Confirm deposit payment.
- Send welcome email.
- Schedule kickoff call.

Set up workspace:
- Create client folder.
- Create project folder.
- Add client to ClientOS.
- Add project milestones.
- Add key tasks.
- Add kickoff meeting.

Request materials:
- Logo files
- Brand colors or style guide
- Photos and videos
- Existing website login
- Domain login
- Hosting login, if applicable
- Google Business Profile access, if needed
- Testimonials or reviews
- Service descriptions
- Team bios
- Contact information

Kickoff call agenda:
- Confirm business goals.
- Confirm target customers.
- Confirm pages and features.
- Confirm content responsibilities.
- Confirm feedback process.
- Confirm launch target.

After kickoff:
- Send recap email.
- List client homework.
- Confirm next milestone.
- Start sitemap, copy outline, or design direction.`,
  },
  {
    id: "d-website-launch-checklist",
    folderId: "df-delivery",
    title: "Website Launch Checklist",
    type: "checklist",
    content: `# Website Launch Checklist

Pre-launch content:
- Proofread all pages.
- Confirm business name, address, phone, and email.
- Confirm service descriptions.
- Confirm calls to action.
- Confirm testimonials and reviews.
- Confirm images are final and compressed.
- Check spelling of names, locations, and services.

Mobile and browser QA:
- Check homepage on mobile.
- Check service pages on mobile.
- Check contact page on mobile.
- Test navigation on desktop and mobile.
- Test in Chrome, Safari, and Edge if possible.
- Check buttons, spacing, and sticky elements.

Forms and conversions:
- Submit every form.
- Confirm form notifications arrive.
- Confirm thank-you message or redirect works.
- Test booking links.
- Test phone links on mobile.
- Test email links.
- Confirm social links.

SEO basics:
- Add page titles.
- Add meta descriptions.
- Check one H1 per main page.
- Add alt text to important images.
- Confirm sitemap is generated if applicable.
- Confirm robots settings are correct.
- Set social share image.

Tracking:
- Install analytics.
- Confirm analytics is receiving visits.
- Set up conversion events if needed.
- Add search console if included.

Technical:
- Run performance check.
- Check 404 page.
- Check redirects from old URLs.
- Confirm SSL is active.
- Confirm domain points correctly.
- Confirm backups or rollback plan.

Final client approval:
- Send preview link.
- Ask client to review core pages.
- Get written approval to launch.
- Confirm final invoice is paid.

After launch:
- Re-test forms on live domain.
- Re-test analytics.
- Submit sitemap if applicable.
- Send handoff email.
- Send care plan recommendation.
- Add 7-day post-launch check-in task.`,
  },
  {
    id: "d-common-objections",
    folderId: "df-objections",
    title: "Common Objections & Answers",
    type: "reference",
    content: `# Common Objections & Answers

Use these as calm responses. Do not argue. Ask questions, clarify value, and help the client make a good decision.

Objection: It is too expensive.
Response:
I understand. A website can feel like a big investment. The way I would think about it is whether a clearer, more trustworthy site can help bring in better inquiries and save you time explaining your services. If one or two good customers would make the project worthwhile, it may be a strong business investment.

Follow-up:
Is the concern the total price, the timing, or being unsure the website will help?

Objection: I found someone cheaper.
Response:
That makes sense. There will always be cheaper options. The difference is usually in strategy, communication, quality, and whether the site is built to support real business goals, not just exist online. If price is the only factor, I may not be the best fit. If you want the site to help build trust and generate better leads, I can help with that.

Objection: We just need something simple.
Response:
Simple is good. The important thing is making sure simple still works. A small site still needs clear messaging, strong calls to action, mobile polish, and the right information for customers to trust you.

Objection: We need to think about it.
Response:
Of course. What part do you want to think through: the price, timing, scope, or whether this is the right solution?

Follow-up:
Would it help if I sent a simpler option, or is the current package the right scope but not the right time?

Objection: Can you just refresh the homepage?
Response:
We can refresh the homepage, but I want to be honest: if the real issue is unclear services, weak calls to action, or missing trust signals, a homepage-only update may not solve the business problem. I can quote a smaller homepage project, but I would rather recommend what is most likely to work.

Objection: We can build it ourselves.
Response:
You can definitely do that, especially with modern website builders. The tradeoff is time, strategy, and polish. My role is to make the process faster, clearer, and more professional so you can stay focused on running the business.

Objection: We do not have content ready.
Response:
That is normal. I can either give you a content checklist or include copy support in the project. The important thing is not waiting forever for perfect content. We can start with a strong structure and improve from there.

Objection: We are not sure what we need.
Response:
That is exactly what the strategy part is for. You do not need to have the whole website figured out. My job is to help turn your business goals into a clear page plan and launch process.

Objection: Can we pay after launch?
Response:
I split payments by milestone so the project is fair for both sides. The deposit reserves the project slot, and the final payment is due before launch or handoff. That keeps the process clear and protects both of us.

Objection: How do we know this will work?
Response:
No one can honestly guarantee a specific number of leads, but we can improve the things that usually affect results: clear messaging, trust, mobile experience, calls to action, page structure, and tracking. The goal is to give your business a stronger sales tool, not just a nicer-looking site.`,
  },
];

async function main() {
  await prisma.document.deleteMany();
  await prisma.documentFolder.deleteMany();
  await prisma.meeting.deleteMany();
  await prisma.task.deleteMany();
  await prisma.client.deleteMany();

  await prisma.client.createMany({ data: clients });
  await prisma.task.createMany({ data: tasks });
  await prisma.meeting.createMany({ data: meetings });
  await prisma.documentFolder.createMany({ data: documentFolders });
  await prisma.document.createMany({ data: documents });
  await prisma.appSettings.upsert({
    where: { id: appSettings.id },
    update: {},
    create: appSettings,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
