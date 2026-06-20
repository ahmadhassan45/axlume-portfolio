const projects = [
  {
    id: 'finflow',
    title: 'FinFlow',
    tag: 'Fintech / B2B SaaS',
    description: 'Redesigned a complex financial dashboard, reducing churn by 60% and increasing daily active users by 3.2x.',
    role: 'Lead Product Designer',
    duration: '8 months',
    industry: 'Fintech',
    industryClass: 'fintech',
    gradient: 'linear-gradient(135deg, #0f172a, #1e293b)',
    challenge: 'FinFlow\'s legacy platform had grown organically over 5 years, resulting in a fragmented user experience that confused enterprise customers. The financial dashboard buried critical data under nested menus, complex workflows caused frequent errors, and the 40% annual churn rate signaled a fundamental trust problem. Users reported spending an average of 11 minutes to complete what should have been 2-minute tasks.',
    process: [
      { title: 'Discovery & Research', description: 'Conducted 30+ stakeholder interviews and analyzed 10,000+ support tickets to identify core pain points. Mapped the complete user journey across all roles including CFOs, accountants, and operations teams.' },
      { title: 'Information Architecture', description: 'Restructured the entire navigation from a flat, overwhelming menu into a role-based architecture. Created a new taxonomy for financial data that reduced cognitive load by 60%.' },
      { title: 'Visual Design', description: 'Designed a clean, data-rich interface with progressive disclosure. Used color strategically to indicate financial health states, making complex data instantly scannable.' },
      { title: 'Testing & Iteration', description: 'Ran 5 rounds of usability testing with 40 enterprise users. Each round reduced task completion time by an average of 25%. Refined based on heatmaps, session recordings, and direct feedback.' }
    ],
    metrics: [
      { label: 'Churn Reduction', value: '60', unit: '%' },
      { label: 'DAU Increase', value: '3.2', unit: 'x' },
      { label: 'Task Completion Time', value: '82', unit: '% faster' },
      { label: 'NPS Score', value: '4.6', unit: '/5' }
    ]
  },
  {
    id: 'healthbridge',
    title: 'HealthBridge',
    tag: 'Healthcare / Telemedicine',
    description: 'Designed a multi-platform telehealth experience connecting 2.5M+ patients with healthcare providers.',
    role: 'Senior UX Designer',
    duration: '12 months',
    industry: 'Healthcare',
    industryClass: 'healthcare',
    gradient: 'linear-gradient(135deg, #064e3b, #065f46)',
    challenge: 'HealthBridge needed to unify a fragmented patient experience across web, mobile, and in-clinic tablets. The existing solution had separate interfaces for patients, doctors, and administrators — each built by different teams with inconsistent design patterns. Patients struggled with appointment scheduling, doctors found the charting interface cumbersome, and administrators lacked visibility into the patient journey.',
    process: [
      { title: 'Cross-Platform Audit', description: 'Audited all 3 platforms and identified 47 design inconsistencies. Mapped the complete patient journey across the entire care lifecycle — from booking through follow-up.' },
      { title: 'Design System Creation', description: 'Built a unified healthcare design system with accessibility-first components. Ensured WCAG 2.1 AA compliance across all touchpoints with a focus on readability for older patients.' },
      { title: 'Mobile-First Redesign', description: 'Redesigned the patient mobile experience around key moments: booking, virtual waiting room, consultation, prescriptions, and follow-up care. Reduced booking time from 8 steps to 3.' },
      { title: 'Provider Dashboard', description: 'Designed an at-a-glance provider dashboard that reduced charting time by 45%. Added intelligent alerts for critical lab results and medication conflicts.' }
    ],
    metrics: [
      { label: 'Consultations', value: '2.5', unit: 'M' },
      { label: 'Satisfaction', value: '95', unit: '%' },
      { label: 'Booking Time Reduction', value: '62', unit: '%' },
      { label: 'Provider Adoption', value: '89', unit: '%' }
    ]
  },
  {
    id: 'vault',
    title: 'Vault',
    tag: 'Cybersecurity / Enterprise',
    description: 'Led product design for an enterprise security suite serving Fortune 500 companies with a 4.8 NPS.',
    role: 'Product Design Lead',
    duration: '10 months',
    industry: 'Enterprise',
    industryClass: 'enterprise',
    gradient: 'linear-gradient(135deg, #1c1917, #292524)',
    challenge: 'Vault\'s security suite was incredibly powerful but notoriously difficult to use. Enterprise customers reported that security teams required 6+ months of training to become proficient. The complex configuration workflows led to misconfigurations that actually increased security risk. With a NPS of 3.2, the product was losing renewals despite best-in-class security features.',
    process: [
      { title: 'Expert-Led Research', description: 'Shadowed 15 security operations teams across Fortune 500 companies. Identified 8 critical workflows that accounted for 80% of daily tasks and 90% of configuration errors.' },
      { title: 'Workflow Simplification', description: 'Redesigned complex security workflows into guided, step-by-step wizards. Reduced configuration errors by 70% through contextual validation and intelligent defaults.' },
      { title: 'Visual Hierarchy Overhaul', description: 'Replaced the dense, technical interface with a priority-driven layout. Used data visualization to surface security posture at a glance, replacing spreadsheets with live dashboards.' },
      { title: 'Enterprise Rollout', description: 'Partnered with 3 beta customers for phased rollout. Provided training materials, migration guides, and in-app onboarding that reduced ramp-up time from 6 months to 3 weeks.' }
    ],
    metrics: [
      { label: 'NPS Score', value: '4.8', unit: '/5' },
      { label: 'Enterprise Contracts', value: '$2', unit: 'M+' },
      { label: 'Training Time', value: '87', unit: '% reduction' },
      { label: 'Config Errors', value: '70', unit: '% fewer' }
    ]
  },
  {
    id: 'grow',
    title: 'Grow',
    tag: 'E-commerce / MarTech',
    description: 'Unified a fragmented marketing platform, increasing conversion rates by 45% and driving $12M in revenue growth.',
    role: 'Product Designer',
    duration: '6 months',
    industry: 'SaaS',
    industryClass: 'saas',
    gradient: 'linear-gradient(135deg, #1c1917, #292524)',
    challenge: 'Grow\'s platform consisted of 5 separate marketing tools acquired over 3 years — each with its own interface, data model, and design language. Marketing teams had to jump between tools to run campaigns, losing context and wasting hours on manual data reconciliation. The fragmented experience led to poor campaign performance and high customer churn.',
    process: [
      { title: 'Unification Strategy', description: 'Analyzed all 5 products to identify shared patterns and data models. Designed a unified navigation and command palette that let users access any feature from anywhere.' },
      { title: 'Cross-Product Design System', description: 'Created a unified design system that harmonized all 5 products into a cohesive experience. Defined shared components, interaction patterns, and visual language.' },
      { title: 'Campaign Builder', description: 'Designed a visual campaign builder that unified email, SMS, push notifications, and social into a single workflow. Reduced campaign setup time from 4 hours to 30 minutes.' },
      { title: 'Analytics Hub', description: 'Built a unified analytics dashboard that connected data across all channels. Gave marketers a single source of truth for campaign performance.' }
    ],
    metrics: [
      { label: 'Conversion Increase', value: '45', unit: '%' },
      { label: 'Revenue Growth', value: '$12', unit: 'M' },
      { label: 'Campaign Setup Time', value: '87', unit: '% faster' },
      { label: 'Customer Retention', value: '34', unit: '% improvement' }
    ]
  },
  {
    id: 'nexus',
    title: 'Nexus',
    tag: 'Productivity / SaaS',
    description: 'Built a scalable design system unifying 5 products, achieving 90% design consistency and 3x faster feature delivery.',
    role: 'Design Systems Lead',
    duration: '14 months',
    industry: 'SaaS',
    industryClass: 'saas',
    gradient: 'linear-gradient(135deg, #0f172a, #1e293b)',
    challenge: 'Nexus had 5 product teams building independently, resulting in 5 different visual languages, 3 different component libraries, and constant design debt. Engineers spent 30% of their time rebuilding basic components. New features took months to ship because they had to be designed and built differently for each product. The CEO demanded unification without slowing down product velocity.',
    process: [
      { title: 'Design Audit', description: 'Audited all 5 products and cataloged 1,200+ unique components. Identified 80% functional overlap — the same patterns being rebuilt in different ways across teams.' },
      { title: 'Token Architecture', description: 'Built a comprehensive design token system covering colors, typography, spacing, shadows, and motion. Tokens were documented and version-controlled with a clear governance model.' },
      { title: 'Component Library', description: 'Designed and documented 85 core components with variants, states, and usage guidelines. Each component shipped with accessibility baked in and Storybook documentation.' },
      { title: 'Adoption & Governance', description: 'Created an adoption playbook that teams could follow incrementally. Set up a design review process and contribution model that let teams propose and build new components.' }
    ],
    metrics: [
      { label: 'Design Consistency', value: '90', unit: '%' },
      { label: 'Feature Velocity', value: '3', unit: 'x faster' },
      { label: 'Components Unified', value: '1,200', unit: '+' },
      { label: 'Engineering Time Saved', value: '30', unit: '%' }
    ]
  },
  {
    id: 'pulse',
    title: 'Pulse',
    tag: 'Data / Analytics',
    description: 'Transformed an overwhelming analytics platform, achieving 4x user retention increase and 50% fewer support tickets.',
    role: 'Senior Product Designer',
    duration: '9 months',
    industry: 'SaaS',
    industryClass: 'saas',
    gradient: 'linear-gradient(135deg, #064e3b, #065f46)',
    challenge: 'Pulse was a powerful analytics platform that suffered from extreme feature creep. Users faced an overwhelming interface with 200+ chart types, complex query builders, and a steep learning curve. 70% of new users churned within the first week, and support was drowning in tickets about basic functionality. The product had all the data but none of the insight.',
    process: [
      { title: 'User Segmentation', description: 'Analyzed usage data to identify 3 distinct user personas: Executives who needed at-a-glance dashboards, Analysts who needed ad-hoc exploration, and Data Scientists who needed raw SQL access.' },
      { title: 'Guided Insights', description: 'Designed a natural-language query interface that translated business questions into visualizations. Added smart defaults and auto-generated insights that eliminated blank-slate paralysis.' },
      { title: 'Progressive Disclosure', description: 'Rebuilt the interface with progressive complexity — starting with simple dashboards and revealing advanced features as users demonstrated readiness. Reduced first-week churn by 55%.' },
      { title: 'Self-Service Onboarding', description: 'Created an interactive onboarding flow that personalized based on user role and goals. Built contextual help and tooltips that reduced support tickets by 50%.' }
    ],
    metrics: [
      { label: 'User Retention', value: '4', unit: 'x' },
      { label: 'Support Tickets', value: '50', unit: '% fewer' },
      { label: 'First-Week Churn', value: '55', unit: '% reduction' },
      { label: 'Weekly Active Users', value: '3.8', unit: 'x' }
    ]
  }
];
