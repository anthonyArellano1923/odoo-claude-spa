export const en = {
  lang: 'en',

  nav: {
    brand: 'Odoo',
    brandAccent: '+ Claude',
    links: [
      { href: '#arquitectura',    label: 'Architecture' },
      { href: '#ediciones',       label: 'Editions' },
      { href: '#automatizacion',  label: 'Automation' },
      { href: '#studio',          label: 'Studio' },
      { href: '#ia-nativa',       label: 'Native AI' },
      { href: '#claude',          label: 'Claude' },
      { href: '#mcp',             label: 'MCP' },
    ],
    themeLabel:   'Toggle theme',
    langLabel:    'Language: English',
  },

  hero: {
    eyebrow:   'Technical report · Odoo 19 + Claude',
    title:     ['The ERP that learns', ' to think'],
    titleItalic: 'to think',
    subtitle:  "The convergence of the world's most adopted open-source ERP and agentic artificial intelligence redefines what is possible in enterprise automation.",
    chips: [
      '13 million users',
      'Python + PostgreSQL',
      'MCP · 197+ tools',
      'Claude Opus / Sonnet / Haiku',
    ],
    scrollLabel: 'Explore',
  },

  arquitectura: {
    label:    '01 · Architecture',
    title:    'Modular core on Python and PostgreSQL',
    subtitle: 'Odoo is structured as a stable core orchestrating over 30 native business applications, all sharing a single relational database and a unified ORM.',
    stats: [
      { value: '13M+',  label: 'Active users' },
      { value: '30+',   label: 'Native apps' },
      { value: '2005',  label: 'Year founded' },
      { value: '100%',  label: 'Open source (Community)' },
    ],
    body: "The unified data model eliminates information silos: a sales order triggers stock reservation, generates the delivery slip and creates the invoice — without external integrations. Odoo's ORM abstracts SQL operations, while PostgreSQL guarantees ACID consistency even under high concurrency. This design allows Claude to query and write on the same object graph used by human users.",
  },

  ediciones: {
    label:   '02 · Editions',
    title:   'Community vs Enterprise',
    subtitle: 'Odoo is distributed in two editions with distinct philosophies of access and capabilities.',
    rows: [
      {
        feature:     'License',
        community:   'LGPL v3 — open source',
        enterprise:  'Proprietary — source available under agreement',
      },
      {
        feature:     'Mobile app',
        community:   'Unofficial',
        enterprise:  'Native iOS / Android application',
      },
      {
        feature:     'Accounting',
        community:   'Basic module without localizations',
        enterprise:  'Full localization, EDI, SEPA, fiscal closings',
      },
      {
        feature:     'Advanced logistics',
        community:   'Basic routes',
        enterprise:  'Multi-warehouse, complex routes, barcodes',
      },
      {
        feature:     'No-code customization',
        community:   'Limited',
        enterprise:  'Full Odoo Studio: views, automations, reports',
      },
      {
        feature:     'Native AI (Odoo 19)',
        community:   'Partial',
        enterprise:  'Agents, vector tools, LLM integrations',
      },
      {
        feature:     'Support',
        community:   'Community (forums, GitHub)',
        enterprise:  'Guaranteed SLA + Success Pack',
      },
    ],
    colCommunity:  'Community',
    colEnterprise: 'Enterprise',
    colFeature:    'Feature',
  },

  automatizacion: {
    label:   '03 · Automation',
    title:   'Cross-cutting automation',
    subtitle: "Odoo connects business flows end-to-end. Claude's AI amplifies each node in the chain.",
    cards: [
      {
        tag:   'CRM & Sales',
        title: 'Intelligent pipeline',
        body:  'Opportunity tracking, automated emails, activity reminders and closing probability analysis. Claude can classify incoming leads and draft personalized proposals directly from the CRM.',
      },
      {
        tag:   'Supply chain',
        title: 'Automatic replenishment',
        body:  'Minimum stock rules and reorder points generate purchase orders without human intervention. Claude analyzes demand history and adjusts replenishment parameters with contextual recommendations.',
      },
      {
        tag:   'Accounting',
        title: 'Invoice OCR',
        body:  'The digitization module extracts vendor, amount, date and taxes from PDF or image invoices. Bank reconciliation and period closing are automated with configurable rules in Studio.',
      },
      {
        tag:   'HR',
        title: 'Payroll and absences',
        body:  'Leave approval flows, automatic payroll calculation according to agreement, and performance review management. Claude can answer employee queries about policies in natural language.',
      },
      {
        tag:   'Manufacturing',
        title: 'Adaptive MRP',
        body:  'The manufacturing resource planning module calculates production orders based on forecasted demand, workshop capacity and component availability — integrated with real-time inventory.',
      },
    ],
  },

  studio: {
    label:   '04 · Action engine',
    title:   'Action engine and Odoo Studio',
    subtitle: 'Studio allows creating business automations through four types of triggers, without coding. Claude can design and document these rules from natural language descriptions.',
    rows: [
      {
        trigger:  'On Save',
        when:     'Every time a record is created or updated',
        example:  'Send confirmation email when a sales order is confirmed',
        usecase:  'Notifications, field updates, webhook integrations',
      },
      {
        trigger:  'On UI Change',
        when:     'When modifying a field in the interface before saving',
        example:  'Recalculate total price when quantity or discount changes',
        usecase:  'Real-time calculations, form validations',
      },
      {
        trigger:  'Time condition',
        when:     'Based on date/time relative to a record field',
        example:  'Reminder 3 days before delivery date',
        usecase:  'Follow-ups, escalations, expiry reminders',
      },
      {
        trigger:  'On Delete',
        when:     'Before a record is deleted',
        example:  'Archive linked documents before deleting a contact',
        usecase:  'Audit, related data cleanup, deletion notification',
      },
    ],
    colTrigger:  'Trigger',
    colWhen:     'When it fires',
    colExample:  'Practical example',
    colUsecase:  'Use cases',
  },

  iaNativa: {
    label:   '05 · Odoo 19',
    title:   'Native AI in Odoo 19',
    subtitle: 'Version 19 integrates three fundamental pillars that turn Odoo into an AI-first platform, compatible with any language model.',
    pillars: [
      {
        number: '01',
        title:  'Vector store with pgvector',
        body:   'Odoo 19 incorporates pgvector directly into PostgreSQL. This allows storing embeddings of business records (products, customers, contracts) and performing semantic searches without additional infrastructure. Claude uses this store to answer questions with real company context.',
      },
      {
        number: '02',
        title:  'AI Agents',
        body:   'Odoo 19 agents are configurable entities that execute autonomous decision flows: they query order status, update records and escalate complex cases to human operators. Claude acts as the reasoning engine behind these agents.',
      },
      {
        number: '03',
        title:  'AI Tools',
        body:   "A catalog of tools exposes specific business functions (read stock, create invoice, find supplier) that agents can invoke. The design mirrors Claude's function calling: each tool has a name, description and parameter schema.",
      },
    ],
  },

  claude: {
    label:   '06 · Integration',
    title:   'Claude integration in Odoo',
    subtitle: "Modules available on the Odoo Apps Store connect Claude with Odoo's data graph via Anthropic API calls, with prompt caching to reduce latency and cost.",
    modules: [
      { name: 'ai_claude',         desc: 'Base integration module — credential management, model configuration and common functions shared by all Claude modules.' },
      { name: 'viavista_ai_claude', desc: 'Extended capabilities: document analysis, marketing content generation, support thread summarization and sales assistant.' },
    ],
    caching: {
      title:   'Prompt caching — ~90% cost reduction',
      body:    "The Odoo system context (module schema, business rules, assistant instructions) is kept in cache between calls. Claude recognizes the cached prefix and only charges tokens for the user's prompt, reducing operational cost by up to 90% in repetitive conversational flows.",
    },
    models: [
      {
        model:    'Claude Opus 4.5',
        tier:     'Deep reasoning',
        odoo:     'Complex financial analysis, process audits, automation design, technical documentation',
        context:  '200K tokens',
      },
      {
        model:    'Claude Sonnet 4.5',
        tier:     'Speed / quality balance',
        odoo:     'Order processing, customer responses, lead classification, report generation',
        context:  '200K tokens',
      },
      {
        model:    'Claude Haiku 4.5',
        tier:     'High speed',
        odoo:     'Field autocomplete, real-time validations, brief summaries, smart notifications',
        context:  '200K tokens',
      },
    ],
    colModel:   'Model',
    colTier:    'Profile',
    colOdoo:    'Use cases in Odoo',
    colContext:  'Context',
  },

  mcp: {
    label:   '07 · MCP & Governance',
    title:   'MCP as the Odoo ↔ Claude bridge',
    subtitle: 'The Model Context Protocol standardizes how Claude discovers and executes business operations on Odoo, without direct coupling to the API.',
    flowSteps: [
      { step: '1', label: 'User query', desc: 'The user formulates a request in natural language from any interface.' },
      { step: '2', label: 'Claude reasoning', desc: 'Claude interprets the intent, selects tools from the MCP catalog and plans execution.' },
      { step: '3', label: 'MCP translation', desc: 'The MCP server maps the tool call to the corresponding Odoo RPC or REST endpoint.' },
      { step: '4', label: 'Odoo execution', desc: 'Odoo validates permissions, executes the operation on PostgreSQL and returns the structured result.' },
    ],
    toolsCount: '197+',
    toolsLabel: 'MCP tools available',
    risks: [
      {
        risk:        'Business judgment',
        level:       'High',
        description: 'AI can execute actions requiring contextual judgment (approving credit, changing prices). Without oversight, the model may act technically correct but wrong for the business.',
        mitigation:  'Define human-in-the-loop flows for high-impact operations. Set authorization limits by role on MCP tools.',
      },
      {
        risk:        'Technical debt',
        level:       'Medium',
        description: 'Odoo customizations (proprietary modules, modified views) may create inconsistencies the model doesn\'t understand correctly, generating contextual hallucinations.',
        mitigation:  'Document the custom schema in the system context. Use pgvector so the model accesses real usage examples.',
      },
      {
        risk:        'Strategic dependency',
        level:       'Medium',
        description: 'Concentrating on a single LLM provider (Anthropic) creates continuity risk from price changes, usage policy or API availability.',
        mitigation:  'Design the integration layer with provider abstraction. Evaluate alternative models with the same interface (OpenAI API compatible).',
      },
    ],
    colRisk:        'Risk',
    colLevel:       'Level',
    colDesc:        'Description',
    colMitigation:  'Mitigation',
    conclusion: {
      quote: 'The combination of Odoo and Claude is not just a technical integration — it is a paradigm shift in how organizations interact with their operational data.',
      attr:  'Technical report: Odoo, Claude and Enterprise Automation',
    },
  },

  footer: {
    brand:   'Odoo',
    brandAccent: '+ Claude',
    tagline: "Technical analysis on the convergence of the world's most adopted open-source ERP with agentic artificial intelligence.",
    sectionsTitle: 'Sections',
    sections: [
      { href: '#arquitectura',   label: 'Architecture' },
      { href: '#ediciones',      label: 'Editions' },
      { href: '#automatizacion', label: 'Automation' },
      { href: '#studio',         label: 'Studio & Action engine' },
      { href: '#ia-nativa',      label: 'Native AI Odoo 19' },
      { href: '#claude',         label: 'Claude integration' },
      { href: '#mcp',            label: 'MCP & Governance' },
    ],
    refsTitle: 'References',
    refs: [
      { href: 'https://apps.odoo.com', label: 'Odoo Apps Store' },
      { href: 'https://www.odoo.com/documentation/19.0/', label: 'Odoo 19 Documentation' },
      { href: 'https://www.anthropic.com', label: 'Anthropic' },
      { href: 'https://www.anthropic.com/claude', label: 'Claude' },
      { href: 'https://modelcontextprotocol.io', label: 'Model Context Protocol' },
    ],
    credit:  'Based on the report: Odoo, Claude and Enterprise Automation',
    copy:    '© 2025 · Independent technical analysis',
  },
};
