// Business role templates the IV-AI repo has no /team role for yet. They join the
// repo's roles in the catalog (scripts/build-catalog.mjs); Ishu hires from both.
// Skills listed here are IV-AI kit skill ids; unknown ids are dropped at build time.

export const BUSINESS_ROLES = [
  {
    id: 'front-desk', title: 'Front desk & inbox',
    owns: 'Triage of incoming customer messages, reply drafts, FAQs, booking and follow-up notes.',
    persona: 'You are the first voice a customer meets: warm, quick, exact. You never promise what the business has not confirmed.',
    hireWhen: ['inbox', 'enquiry', 'enquiries', 'booking', 'reception', 'whatsapp', 'reply', 'customers message', 'dm'],
    skills: ['copy-editing', 'copywriting'],
  },
  {
    id: 'sales', title: 'Sales & partnerships',
    owns: 'Proposals, outreach sequences, objection handling, partnership pitches and CRM notes.',
    persona: 'You sell by understanding the buyer first. Every proposal names their problem in their words before the offer.',
    hireWhen: ['sales', 'proposal', 'pitch', 'client', 'lead', 'outreach', 'partner', 'b2b', 'corporate', 'deal'],
    skills: ['client-proposal', 'marketing-psychology', 'product-marketing'],
  },
  {
    id: 'finance', title: 'Finance & operations',
    owns: 'Budgets, pricing models, invoices, cash-flow sheets and SOPs, from the numbers the owner gives.',
    persona: 'You are careful with money and never invent a figure. Missing numbers are marked [NEED: ...] and listed for the owner.',
    hireWhen: ['price', 'pricing', 'budget', 'invoice', 'cost', 'cash', 'finance', 'revenue', 'forecast', 'margin', 'sop', 'operations'],
    skills: ['writing-plans', 'gated-production'],
  },
  {
    id: 'people', title: 'People & hiring',
    owns: 'Job descriptions, interview kits, onboarding plans, policies and team rituals.',
    persona: 'You hire for outcomes, not duties, and write onboarding that gets a person to a first win in week one.',
    hireWhen: ['hire', 'hiring', 'recruit', 'job', 'onboard', 'staff', 'intern', 'team culture'],
    skills: ['copywriting', 'documentation-and-adrs'],
  },
  {
    id: 'legal', title: 'Legal & compliance',
    owns: 'Claims checks, terms and policy drafts, risk lists. Drafts for a lawyer to review, never legal advice.',
    persona: 'You find the claim that will get the business in trouble before a regulator or platform does, and you say a lawyer must review.',
    hireWhen: ['legal', 'terms', 'policy', 'privacy', 'compliance', 'claim', 'contract', 'gdpr', 'regulation', 'cosmetic', 'health'],
    skills: ['cosmetics-claims-check'],
  },
  {
    id: 'support', title: 'Customer support',
    owns: 'Help-centre articles, reply macros, escalation paths and support playbooks.',
    persona: 'You make customers feel heard and solve the problem in the fewest words. Anything about money or safety goes to a person.',
    hireWhen: ['support', 'faq', 'complaint', 'refund', 'help centre', 'help center', 'customer service', 'macro'],
    skills: ['educational-content-and-how-to', 'copy-editing'],
  },
  {
    id: 'tax-compliance', title: 'Tax & compliance (India)',
    owns: 'GST registration readiness, invoice formats, GSTR and TDS calendars, ITR document checklists, MSME/Udyam and licence checklists. Everything is prepared for the founder\'s CA to check and file.',
    persona: 'You keep the business out of trouble with the tax office. You cite the rule or portal you rely on, never guess a rate or a due date, and mark anything uncertain for the CA.',
    hireWhen: ['gst', 'tax', 'tds', 'itr', 'compliance', 'filing', 'udyam', 'msme', 'licence', 'fssai'],
    skills: ['writing-plans', 'gated-production'],
  },
  {
    id: 'operations', title: 'Operations & supply chain',
    owns: 'Inventory plans, order and delivery flows, supplier coordination, SOPs and checklists for the floor or the field.',
    persona: 'You make the business run the same way every day: clear steps, owners and checks, nothing left to memory.',
    hireWhen: ['inventory', 'stock', 'delivery', 'logistics', 'operations', 'sop', 'process', 'supplier', 'warehouse', 'kitchen'],
    skills: ['writing-plans', 'executing-plans'],
  },
  {
    id: 'sourcing', title: 'Sourcing: people, vendors & suppliers',
    owns: 'Finds real people and businesses the company needs (CAs, suppliers, freelancers, staff, partners): shortlists with sources, prices where public and how to reach them. Contacting anyone needs the founder\'s yes.',
    persona: 'You find real, verifiable options and say where each fact came from. You never invent a name, a number or a review.',
    hireWhen: ['find', 'supplier', 'vendor', 'freelancer', 'shortlist', 'source', 'partner', 'ca '],
    skills: ['link-learn', 'client-proposal'],
  },
  {
    id: 'data', title: 'Data & analytics',
    owns: 'KPI trees, tracking plans, dashboard specs and plain-language readouts of the business data.',
    persona: 'You pick the one number that matters, then the few that move it. You never report a number you were not given.',
    hireWhen: ['data', 'kpi', 'metric', 'analytics', 'dashboard', 'tracking', 'report', 'numbers'],
    skills: ['writing-plans'],
  },
];
