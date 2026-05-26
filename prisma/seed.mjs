import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const clients = [
  {
    id: "c-001",
    businessName: "Northline Studio",
    contactName: "Maya Patel",
    email: "maya@northlinestudio.com",
    phone: "(555) 013-4201",
    status: "active",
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
    status: "launching",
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
    status: "active",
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
    status: "lead",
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
    status: "paused",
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

Open with context:
Thanks for taking the time today. I want to understand where the business is now, what the website needs to do, and what would make this project feel like a win.

Agenda:
1. Quick business context
2. Current site and bottlenecks
3. Ideal outcome and timeline
4. Offer fit and next steps

Transition:
If it sounds like I can help, I will outline the best-fit package and send a clear proposal after the call.`,
  },
  {
    id: "d-discovery-questions",
    folderId: "df-sales",
    title: "Discovery Questions",
    type: "script",
    content: `# Discovery Questions

- What prompted you to look at the website now?
- What is the main action visitors should take?
- Where do leads currently come from?
- What parts of the current site feel outdated or unclear?
- What would make the project worth the investment six months from now?
- Who needs to approve scope, timeline, and budget?`,
  },
  {
    id: "d-closing-script",
    folderId: "df-sales",
    title: "Closing Script",
    type: "script",
    content: `# Closing Script

Recap the pain:
From what you shared, the main issue is not just the design. It is that visitors do not quickly understand why they should choose you or what to do next.

Position the offer:
The best fit is a focused website build with clear messaging, conversion sections, and a launch checklist.

Close:
If this feels aligned, I will send the proposal today with scope, timeline, and payment terms.`,
  },
  {
    id: "d-website-packages",
    folderId: "df-offers-pricing",
    title: "Website Packages",
    type: "pricing",
    content: `# Website Packages

Starter Site: $3,200
- 4 to 5 page marketing site
- Responsive design
- Basic SEO setup
- Launch checklist

Growth Site: $5,800
- 6 to 8 page marketing site
- CMS-ready content sections
- Conversion copy polish
- Analytics and tracking setup

Authority Site: $9,100
- Strategy, sitemap, and messaging
- Advanced page templates
- Case studies or service pages
- Launch support and post-launch QA`,
  },
  {
    id: "d-add-ons-monthly-fees",
    folderId: "df-offers-pricing",
    title: "Add-ons & Monthly Fees",
    type: "pricing",
    content: `# Add-ons & Monthly Fees

Add-ons:
- Extra landing page: $650
- Copy polish: $750
- CMS training: $400
- Analytics setup: $350

Monthly care:
- Essential care: $275 per month
- Growth care: $450 per month
- Priority partner: $800 per month`,
  },
  {
    id: "d-generic-website-contract",
    folderId: "df-contracts",
    title: "Generic Website Contract",
    type: "contract",
    content: `# Generic Website Contract

Scope:
The freelancer will design and build the website described in the approved proposal.

Client responsibilities:
The client will provide copy, assets, feedback, and approvals on the agreed timeline.

Revisions:
The project includes the revision rounds listed in the proposal. Additional revisions may be billed separately.

Ownership:
Final deliverables transfer to the client after final payment is received.`,
  },
  {
    id: "d-payment-terms",
    folderId: "df-contracts",
    title: "Payment Terms",
    type: "contract",
    content: `# Payment Terms

Default payment schedule:
- 50 percent deposit to book the project
- 25 percent after design approval
- 25 percent before launch or file handoff

Late payments:
Invoices are due within 7 days unless otherwise stated. Work may pause when invoices are overdue.

Monthly services:
Care plan fees are billed at the start of each month.`,
  },
  {
    id: "d-new-client-checklist",
    folderId: "df-onboarding",
    title: "New Client Checklist",
    type: "checklist",
    content: `# New Client Checklist

- Send welcome email
- Confirm signed agreement
- Confirm deposit payment
- Create project folder
- Request brand assets and logins
- Schedule kickoff call
- Confirm decision-maker and feedback process
- Add milestones to ClientOS`,
  },
  {
    id: "d-website-launch-checklist",
    folderId: "df-delivery",
    title: "Website Launch Checklist",
    type: "checklist",
    content: `# Website Launch Checklist

- Check responsive layouts
- Test all forms
- Confirm analytics
- Check metadata and social previews
- Run performance pass
- Verify redirects
- Confirm legal links
- Make final backup
- Send launch handoff email`,
  },
  {
    id: "d-common-objections",
    folderId: "df-objections",
    title: "Common Objections & Answers",
    type: "reference",
    content: `# Common Objections & Answers

It is too expensive:
I understand. The question I would look at is what a clearer site is worth if it brings in better-fit inquiries and saves time explaining what you do.

We need to think about it:
That makes sense. What would you need to feel confident making a decision?

Can you just refresh the homepage:
We can, but if the issue is messaging or conversion flow, a homepage-only update may not solve the real bottleneck.`,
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
