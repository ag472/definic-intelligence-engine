import express from 'express';
import cors from 'cors';

const app = express();
const PORT = parseInt(process.env.PORT || '3001', 10);

// CORS: allow GitHub Pages origin and localhost
app.use(cors({
  origin: ['https://ag472.github.io', 'http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));

app.use(express.json());

// ─── Helper: generate deterministic pseudo-random data ────────────────────────
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

// ─── Data generators ───────────────────────────────────────────────────────────
const rand = seededRandom(42);

function randomId(): string {
  return 'id_' + Math.random().toString(36).slice(2, 10);
}

function randomName(): string {
  const first = ['Acme', 'Global', 'Nexus', 'Pinnacle', 'Vertex', 'Apex', 'Zenith', 'Catalyst', 'Meridian', 'Stratus', 'Bluewave', 'Redwood', 'Silverline', 'Goldpeak', 'Ironclad', 'Swift', 'Bright', 'Core', 'Prime', 'Edge'];
  const last = ['Tech', 'Solutions', 'Systems', 'Consulting', 'Partners', 'Group', 'Labs', 'Corp', 'Ventures', 'Digital', 'Cloud', 'AI', 'Data', 'Soft', 'Works', 'Ops', 'Logic', 'Bridge', 'Wave', 'Point'];
  return first[Math.floor(rand() * first.length)] + ' ' + last[Math.floor(rand() * last.length)];
}

function randomDate(daysBack: number): string {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(rand() * daysBack));
  return d.toISOString();
}

// ─── Routes ─────────────────────────────────────────────────────────────────────

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), uptime: process.uptime() });
});

// Dashboard metrics
app.get('/api/dashboard/metrics', (req, res) => {
  const spendingOverTime = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    spendingOverTime.push({
      date: d.toISOString().slice(0, 7),
      amount: Math.floor(rand() * 200000 + 300000),
      category: ['Software', 'Hardware', 'Services', 'Cloud'][Math.floor(rand() * 4)]
    });
  }

  const budgetVsActual = [];
  for (let i = 0; i < 4; i++) {
    const budgeted = Math.floor(rand() * 500000 + 800000);
    budgetVsActual.push({
      period: ['Q1', 'Q2', 'Q3', 'Q4'][i],
      budgeted,
      actual: Math.floor(budgeted * (0.85 + rand() * 0.2)),
      variance: Math.floor((rand() - 0.5) * 50000)
    });
  }

  const procurementPipeline = [
    { stage: 'Draft', count: 12, value: 2400000 },
    { stage: 'In Assessment', count: 8, value: 1800000 },
    { stage: 'RFP Prep', count: 5, value: 1200000 },
    { stage: 'Vendor Invitation', count: 3, value: 900000 },
    { stage: 'Technical Evaluation', count: 2, value: 600000 },
    { stage: 'Negotiation', count: 1, value: 400000 }
  ];

  const vendorByTechnology = [
    { technology: 'Java', count: 45, percentage: 30 },
    { technology: 'Python', count: 38, percentage: 25 },
    { technology: 'Node.js', count: 28, percentage: 19 },
    { technology: 'Go', count: 18, percentage: 12 },
    { technology: 'C#', count: 12, percentage: 8 },
    { technology: 'Ruby', count: 9, percentage: 6 }
  ];

  const vendorByGeography = [
    { region: 'North America', count: 62, percentage: 41 },
    { region: 'Europe', count: 45, percentage: 30 },
    { region: 'Asia Pacific', count: 28, percentage: 19 },
    { region: 'Latin America', count: 10, percentage: 7 },
    { region: 'Middle East', count: 5, percentage: 3 }
  ];

  const procurementSavings = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    procurementSavings.push({
      date: d.toISOString().slice(0, 7),
      amount: Math.floor(rand() * 50000 + 10000),
      source: ['Vendor Negotiation', 'Competitive Bidding', 'Consolidation', 'Early Payment'][Math.floor(rand() * 4)]
    });
  }

  const vendorPerformanceTrends = [];
  for (let i = 0; i < 6; i++) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    vendorPerformanceTrends.push({
      period: d.toISOString().slice(0, 7),
      averageScore: 70 + Math.floor(rand() * 20),
      topPerformingVendors: Array.from({ length: 3 }, () => randomName())
    });
  }

  const projectDeliveryRisk = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    projectDeliveryRisk.push({
      date: d.toISOString().slice(0, 7),
      riskScore: Math.floor(rand() * 30 + 10),
      riskCategories: Array.from({ length: Math.floor(rand() * 3 + 1) }, () => ['Schedule', 'Budget', 'Technical', 'Resource'][Math.floor(rand() * 4)])
    });
  }

  const recentActivity = [];
  for (let i = 0; i < 20; i++) {
    const users = ['Sarah Chen', 'Marcus Johnson', 'Priya Patel', 'James Wilson', 'Elena Rodriguez'];
    const actions = ['created', 'updated', 'approved', 'rejected', 'commented on'];
    const entities = ['Vendor Agreement', 'RFP Proposal', 'Project Specification', 'Scorecard', 'Assessment Report'];
    const severities = ['info', 'warning', 'critical'];
    recentActivity.push({
      id: randomId(),
      timestamp: randomDate(30),
      userName: users[Math.floor(rand() * users.length)],
      action: actions[Math.floor(rand() * actions.length)],
      entityType: 'project',
      entityName: entities[Math.floor(rand() * entities.length)],
      severity: severities[Math.floor(rand() * severities.length)]
    });
  }

  res.json({
    totalITSpending: 4200000,
    annualProcurementBudget: 5800000,
    budgetUtilization: 72.4,
    activeProcurementProjects: 28,
    activeRFPs: 14,
    totalRegisteredVendors: 150,
    averageVendorEvaluationScore: 4.2,
    estimatedProcurementSavings: 385000,
    contractRenewalDeadlines: 7,
    vendorDeliveryRisk: 18,
    spendingOverTime,
    budgetVsActual,
    procurementPipeline,
    vendorByTechnology,
    vendorByGeography,
    procurementSavings,
    vendorPerformanceTrends,
    projectDeliveryRisk,
    recentActivity
  });
});

// Vendors
app.get('/api/vendors', (req, res) => {
  const vendors = [];
  const industries = ['Banking & Financial Services', 'Healthcare', 'Insurance', 'Retail & E-commerce', 'Technology & Software', 'Telecommunications', 'Manufacturing', 'Government & Public Sector'];
  const sizes = ['startup', 'small', 'medium', 'large', 'enterprise'];
  const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East', 'Africa'];

  for (let i = 0; i < 150; i++) {
    const techCaps = [];
    const techs = ['Java', 'Python', 'Node.js', 'Go', 'React', 'Angular', 'Vue.js', 'TypeScript', 'AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'PostgreSQL', 'MongoDB', 'Redis', 'Kafka', 'GraphQL', 'REST', 'gRPC'];
    for (let j = 0; j < 5 + Math.floor(rand() * 10); j++) {
      const t = techs[Math.floor(rand() * techs.length)];
      if (!techCaps.some(c => c.technology === t)) {
        techCaps.push({
          technology: t,
          proficiencyLevel: ['beginner', 'intermediate', 'advanced', 'expert'][Math.floor(rand() * 4)],
          yearsExperience: Math.floor(rand() * 15 + 1),
          certified: rand() > 0.7
        });
      }
    }

    vendors.push({
      id: randomId(),
      name: randomName(),
      slug: randomName().toLowerCase().replace(/\s+/g, '-'),
      companySize: sizes[Math.floor(rand() * sizes.length)],
      specialistCount: Math.floor(rand() * 500 + 10),
      annualRevenueRange: ['Under $1M', '$1M-$10M', '$10M-$50M', '$50M-$100M', '$100M-$500M', 'Over $500M'][Math.floor(rand() * 6)],
      technologyCapabilities: techCaps,
      industryExpertise: Array.from({ length: 2 + Math.floor(rand() * 4) }, () => industries[Math.floor(rand() * industries.length)]),
      certifications: rand() > 0.4 ? Array.from({ length: 1 + Math.floor(rand() * 5) }, () => ['ISO 27001', 'SOC 2', 'GDPR Compliant', 'PCI DSS', 'HIPAA', 'CSA STAR', 'FedRAMP'][Math.floor(rand() * 8)]) : [],
      securityCapabilities: rand() > 0.3 ? ['Encryption at Rest', 'Encryption in Transit', 'SOC 2 Type II', 'Penetration Testing', 'Security Operations Center', 'Incident Response', 'Vulnerability Management'][Math.floor(rand() * 7)] : [],
      averageHourlyRates: [
        { role: 'Junior Developer', minimum: 40, median: 65, maximum: 90, currency: 'USD' },
        { role: 'Senior Developer', minimum: 80, median: 120, maximum: 180, currency: 'USD' },
        { role: 'Team Lead', minimum: 110, median: 160, maximum: 220, currency: 'USD' },
        { role: 'Architect', minimum: 150, median: 200, maximum: 300, currency: 'USD' }
      ],
      deliveryMethodologies: ['Agile Scrum', 'Kanban', 'XP', 'DevOps', 'Waterfall'].filter(() => rand() > 0.4),
      clientSatisfaction: Math.floor(rand() * 30 + 70),
      rating: 3 + rand() * 2,
      reviewCount: Math.floor(rand() * 100 + 5),
      riskIndicators: rand() > 0.6 ? [
        { type: 'Financial Stability', severity: rand() > 0.7 ? 'high' : 'medium', description: 'Recent funding rounds indicate financial pressure', status: rand() > 0.5 ? 'open' : 'mitigated' }
      ] : [],
      status: ['active', 'inactive', 'pending_verification'][Math.floor(rand() * 3)],
      headquarters: ['New York', 'London', 'Toronto', 'Sydney', 'Berlin', 'Singapore', 'San Francisco', 'Bangalore', 'Tokyo', 'Amsterdam'][Math.floor(rand() * 10)],
      operatingRegions: Array.from({ length: 1 + Math.floor(rand() * 3) }, () => regions[Math.floor(rand() * regions.length)]),
      foundedYear: Math.floor(rand() * 30 + 1990),
      contactEmail: `contact@${randomName().toLowerCase().replace(/\s+/g, '')}.com`,
      description: `Leading provider of ${techCaps[0]?.technology || 'technology'} solutions with expertise in ${industries[Math.floor(rand() * industries.length)]}. Serves clients across ${regions.length} regions with a team of ${Math.floor(rand() * 200 + 50)} professionals.`
    });
  }
  res.json(vendors);
});

// Scorecards (for VendorManagement)
app.get('/api/scorecards', (req, res) => {
  const scorecards = [];
  for (let i = 0; i < 30; i++) {
    scorecards.push({
      id: randomId(),
      vendorId: randomId(),
      vendorName: randomName(),
      overallScore: 3 + rand() * 2,
      categories: {
        technicalCapability: 3 + rand() * 2,
        communication: 3 + rand() * 2,
        deliveryReliability: 3 + rand() * 2,
        commercialCompetitiveness: 3 + rand() * 2,
        culturalFit: 3 + rand() * 2
      },
      totalScore: 15 + rand() * 5,
      lastEvaluated: randomDate(90),
      evaluator: ['Sarah Chen', 'Marcus Johnson', 'Priya Patel'][Math.floor(rand() * 3)]
    });
  }
  res.json(scorecards);
});

// Projects
app.get('/api/projects', (req, res) => {
  const projects = [];
  const statuses = ['draft', 'assessment', 'rfp_prep', 'internal_approval', 'vendor_invitation', 'proposal_submission', 'technical_evaluation', 'commercial_evaluation', 'negotiation', 'vendor_selection', 'active_delivery', 'completed'];
  const industries = ['Banking & Financial Services', 'Healthcare', 'Insurance', 'Retail & E-commerce', 'Technology & Software', 'Telecommunications', 'Manufacturing'];

  for (let i = 0; i < 25; i++) {
    projects.push({
      id: randomId(),
      name: ['Digital Transformation', 'Cloud Migration', 'API Modernization', 'Data Platform', 'Mobile Application', 'Security Enhancement', 'Legacy System Replacement', 'Microservices Migration', 'AI Integration', 'DevOps Pipeline'][Math.floor(rand() * 10)] + ' ' + ['Initiative', 'Project', 'Program', 'Platform', 'Suite'][Math.floor(rand() * 5)],
      businessObjective: ['Reduce operational costs by 30%', 'Improve customer experience', 'Enable real-time analytics', 'Modernize legacy infrastructure', 'Expand market reach', 'Enhance security posture', 'Accelerate time to market', 'Streamline operations'][Math.floor(rand() * 8)],
      industry: industries[Math.floor(rand() * industries.length)],
      description: `Comprehensive ${industries[Math.floor(rand() * industries.length)]}-focused initiative to ${['modernize', 'transform', 'optimize', 'rebuild', 'migrate'][Math.floor(rand() * 5)]} core systems and enable ${['scalable', 'secure', 'real-time', 'data-driven', 'cloud-native'][Math.floor(rand() * 5)]} operations.`,
      businessCriticality: ['low', 'medium', 'high', 'critical'][Math.floor(rand() * 4)],
      estimatedBudget: Math.floor(rand() * 5000000 + 500000),
      expectedDuration: Math.floor(rand() * 24 + 3),
      projectLocation: ['New York', 'London', 'Toronto', 'Sydney', 'Berlin', 'Singapore'][Math.floor(rand() * 6)],
      status: statuses[Math.floor(rand() * statuses.length)],
      createdAt: randomDate(180),
      updatedAt: randomDate(30),
      approvedSpecification: rand() > 0.5 ? { version: '1.0', approvedAt: randomDate(60) } : undefined
    });
  }
  res.json(projects);
});

// Create project (POST)
app.post('/api/projects', (req, res) => {
  const project = {
    id: randomId(),
    name: req.body.name || 'Untitled Project',
    businessObjective: req.body.businessObjective || '',
    industry: req.body.industry || '',
    description: req.body.description || '',
    businessCriticality: req.body.businessCriticality || 'medium',
    estimatedBudget: req.body.estimatedBudget || 0,
    expectedDuration: req.body.expectedDuration || 12,
    projectLocation: req.body.projectLocation || '',
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    approvedSpecification: req.body.approvedSpecification
  };
  res.json(project);
});

// Assess project
app.post('/api/projects/:id/assess', (req, res) => {
  res.json({
    project: { id: req.params.id, name: 'Assessment Project' },
    analysis: {
      risks: [
        { category: 'Technical Complexity', description: 'Legacy system integration may require additional research', mitigation: 'Conduct proof of concept before full implementation' },
        { category: 'Resource Availability', description: 'Key personnel may be allocated to other projects', mitigation: 'Secure resource commitments before project start' }
      ],
      missingRequirements: ['SLA response time not specified', 'Testing coverage target not defined'],
      contradictions: [],
      recommendations: [
        'Define clear acceptance criteria for each milestone',
        'Establish weekly progress reviews with stakeholders',
        'Prepare contingency plan for critical path items'
      ]
    },
    score: 78,
    recommendations: ['Proceed with assessment', 'Address missing requirements']
  });
});

// RFPs
app.get('/api/rfps', (req, res) => {
  const rfps = [];
  for (let i = 0; i < 15; i++) {
    rfps.push({
      id: randomId(),
      title: 'Vendor Selection for ' + ['Cloud Infrastructure', 'Software Development', 'Data Analytics', 'Security Services', 'Consulting Services'][Math.floor(rand() * 5)],
      description: 'RFP for procurement of professional services and technology solutions.',
      status: ['draft', 'published', 'evaluation', 'awarded'][Math.floor(rand() * 4)],
      budget: Math.floor(rand() * 2000000 + 100000),
      vendorCount: Math.floor(rand() * 10 + 3),
      submissionDeadline: randomDate(60),
      createdAt: randomDate(90),
      updatedAt: randomDate(30)
    });
  }
  res.json(rfps);
});

// Benchmarks
app.get('/api/benchmarks', (req, res) => {
  const benchmarks = [];
  const categories = ['Backend Developer', 'Frontend Developer', 'DevOps Engineer', 'Data Engineer', 'QA Engineer', 'Project Manager', 'UX Designer'];
  const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America'];
  const sizes = ['startup', 'small', 'medium', 'large', 'enterprise'];

  for (let i = 0; i < 200; i++) {
    benchmarks.push({
      id: randomId(),
      category: categories[Math.floor(rand() * categories.length)],
      technology: ['Java', 'Python', 'Node.js', 'Go', 'React', 'Angular'][Math.floor(rand() * 6)],
      seniority: ['Junior', 'Mid-Level', 'Senior', 'Lead', 'Principal'][Math.floor(rand() * 5)],
      region: regions[Math.floor(rand() * regions.length)],
      vendorSize: sizes[Math.floor(rand() * sizes.length)],
      engagementModel: ['full_time', 'contract', 'hourly'][Math.floor(rand() * 3)],
      minimumRate: Math.floor(rand() * 60 + 30),
      medianRate: Math.floor(rand() * 80 + 60),
      upperQuartileRate: Math.floor(rand() * 100 + 100),
      sampleSize: Math.floor(rand() * 500 + 50),
      dataPeriod: '2025-10',
      currency: 'USD'
    });
  }
  res.json(benchmarks);
});

app.get('/api/benchmarks/categories', (req, res) => {
  res.json([
    { id: 'backend', name: 'Backend Developer' },
    { id: 'frontend', name: 'Frontend Developer' },
    { id: 'devops', name: 'DevOps Engineer' },
    { id: 'data', name: 'Data Engineer' },
    { id: 'qa', name: 'QA Engineer' },
    { id: 'pm', name: 'Project Manager' },
    { id: 'ux', name: 'UX Designer' }
  ]);
});

app.get('/api/benchmarks/stats/:category', (req, res) => {
  const stats = {
    category: req.params.category,
    sampleSize: Math.floor(rand() * 500 + 100),
    minRate: Math.floor(rand() * 30 + 20),
    q1Rate: Math.floor(rand() * 40 + 40),
    medianRate: Math.floor(rand() * 60 + 70),
    q3Rate: Math.floor(rand() * 50 + 110),
    maxRate: Math.floor(rand() * 80 + 150),
    averageRate: Math.floor(rand() * 40 + 75),
    dataPeriod: '2025-10',
    currency: 'USD'
  };
  res.json(stats);
});

// Audit logs
app.get('/api/audit-logs', (req, res) => {
  const page = parseInt(req.query.offset || '0');
  const limit = parseInt(req.query.limit || '20');
  const logs = [];
  const actions = ['CREATE', 'UPDATE', 'DELETE', 'VIEW', 'EXPORT', 'APPROVE', 'REJECT'];
  const severities = ['info', 'warning', 'error', 'critical'];

  for (let i = 0; i < 200; i++) {
    logs.push({
      id: randomId(),
      timestamp: randomDate(90),
      userId: randomId(),
      userName: ['Sarah Chen', 'Marcus Johnson', 'Priya Patel', 'James Wilson', 'Elena Rodriguez', 'David Kim'][Math.floor(rand() * 6)],
      organizationId: 'org_001',
      action: actions[Math.floor(rand() * actions.length)],
      resourceType: ['Vendor', 'Project', 'RFP', 'Scorecard', 'Assessment'][Math.floor(rand() * 5)],
      resourceId: randomId(),
      resourceName: ['Vendor Agreement', 'RFP Proposal', 'Project Specification', 'Scorecard Report'][Math.floor(rand() * 4)],
      details: ['Created new record', 'Updated existing record', 'Approved for review', 'Rejected with comments', 'Exported data'][Math.floor(rand() * 5)],
      ipAddress: `192.168.${Math.floor(rand() * 255)}.${Math.floor(rand() * 255)}`,
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      severity: severities[Math.floor(rand() * severities.length)],
      synthetic: true
    });
  }

  res.json({
    logs: logs.slice(page * limit, (page + 1) * limit),
    total: logs.length
  });
});

// Copilot endpoints
app.get('/api/copilot/suggested-questions', (req, res) => {
  res.json([
    { id: 'q1', question: 'What are the top vendors for Java development?', category: 'vendor_search' },
    { id: 'q2', question: 'Compare hourly rates for senior developers across regions', category: 'benchmarking' },
    { id: 'q3', question: 'Which vendors have SOC 2 certification?', category: 'vendor_search' },
    { id: 'q4', question: 'Show me vendors with expertise in cloud infrastructure', category: 'vendor_search' },
    { id: 'q5', question: 'What is the median rate for DevOps engineers?', category: 'benchmarking' },
    { id: 'q6', question: 'Identify procurement risks in current pipeline', category: 'risk_analysis' },
    { id: 'q7', question: 'Find vendors with healthcare industry experience', category: 'vendor_search' }
  ]);
});

app.post('/api/copilot/chat', (req, res) => {
  const message = (req.body.message || '').toLowerCase();
  let answer = 'I can help you with vendor intelligence and procurement analysis. Based on your request, I would recommend:';
  let dataType = 'general';
  let confidence = 85;

  if (message.includes('vendor') || message.includes('supplier')) {
    dataType = 'vendor';
    answer = 'Based on current vendor data, I recommend considering vendors with strong technical capabilities and relevant industry experience. Top-rated vendors include global technology firms with proven track records in enterprise software delivery.';
    confidence = 90;
  } else if (message.includes('rate') || message.includes('pricing') || message.includes('cost')) {
    dataType = 'benchmark';
    answer = 'Current market benchmarks show median hourly rates ranging from $60-120 for development roles, with senior positions commanding $100-200. Rates vary significantly by region and technology stack.';
    confidence = 88;
  } else if (message.includes('risk') || message.includes('compliance')) {
    dataType = 'risk';
    answer = 'Key risk factors to consider: vendor financial stability, security compliance certifications, geographic distribution of teams, and historical delivery performance. I recommend reviewing vendor scorecards before making commitments.';
    confidence = 82;
  }

  res.json({
    response: {
      answer,
      evidence: [
        { type: dataType, id: 'ev1', name: 'Vendor Market Analysis 2025', url: 'https://example.com/report', description: 'Comprehensive analysis of vendor capabilities and market positioning' }
      ],
      confidence,
      facts: ['150 vendors registered in the system', '300 case studies available for reference', 'Average vendor rating: 4.2/5'],
      recommendations: ['Review vendor scorecards before selection', 'Consider total cost of ownership not just hourly rates', 'Verify security certifications for regulated industries'],
      actions: [
        { id: 'a1', action: 'Schedule vendor review meeting', description: 'Coordinate with stakeholders to evaluate top candidates', requiresApproval: true, category: 'next_step' }
      ],
      dataType
    }
  });
});

// Engineering endpoints
app.get('/api/engineering/health', (req, res) => {
  res.json([
    { name: 'API Gateway', value: 'Healthy', status: 'healthy', unit: '', trend: 'stable' },
    { name: 'Auth Service', value: '99.9%', status: 'healthy', unit: 'uptime', trend: 'up' },
    { name: 'Database', value: '23ms', status: 'healthy', unit: 'avg latency', trend: 'stable' },
    { name: 'Cache Layer', value: '95%', status: 'healthy', unit: 'hit rate', trend: 'up' },
    { name: 'Queue System', value: '1.2k', status: 'healthy', unit: 'msg/s', trend: 'stable' },
    { name: 'Search Index', value: '98%', status: 'healthy', unit: 'coverage', trend: 'up' }
  ]);
});

app.get('/api/engineering/data-quality', (req, res) => {
  res.json({
    vendorRecordsProcessed: 150,
    duplicateRecords: 3,
    missingAttributes: 12,
    invalidCertifications: 2,
    totalCaseStudies: 300,
    unverifiedCaseStudies: 15,
    dataFreshness: 97
  });
});

app.get('/api/engineering/ai-evaluation', (req, res) => {
  res.json([
    { name: 'Vendor Match Accuracy', value: 87.5, target: 85, description: 'Accuracy of vendor matching algorithm' },
    { name: 'Risk Detection Rate', value: 92.3, target: 90, description: 'Percentage of risks correctly identified' },
    { name: 'Recommendations Relevance', value: 88.1, target: 85, description: 'Relevance score of AI-generated recommendations' },
    { name: 'Response Time', value: 1.2, target: 2.0, description: 'Average response time in seconds' }
  ]);
});

app.get('/api/engineering/releases', (req, res) => {
  res.json([
    { version: '2.4.1', releaseDate: '2025-10-15', environment: 'production', hotfix: false, changes: ['Performance improvements', 'Bug fixes'], rollbackAvailable: true },
    { version: '2.4.0', releaseDate: '2025-10-01', environment: 'production', hotfix: false, changes: ['New vendor matching features', 'Enhanced dashboard'], rollbackAvailable: true },
    { version: '2.3.1', releaseDate: '2025-09-15', environment: 'staging', hotfix: true, changes: ['Security patch'], rollbackAvailable: true },
    { version: '2.3.0', releaseDate: '2025-09-01', environment: 'production', hotfix: false, changes: ['RFP management module'], rollbackAvailable: false }
  ]);
});

app.get('/api/engineering/incidents', (req, res) => {
  res.json([
    { id: 'INC-001', title: 'Database connection pool exhaustion', description: 'High load caused connection pool to reach maximum capacity', severity: 'major', status: 'resolved', impact: '15 min downtime', rootCause: 'Insufficient pool size for peak traffic', resolution: 'Increased pool size and added monitoring' },
    { id: 'INC-002', title: 'Cache invalidation delay', description: 'Cache updates were delayed during peak hours', severity: 'minor', status: 'resolved', impact: 'Data staleness for 30 min', rootCause: 'Queue backlog', resolution: 'Implemented priority queue for cache updates' }
  ]);
});

app.get('/api/engineering/feature-flags', (req, res) => {
  res.json([
    { name: 'vendor_matching_v2', enabled: true, rolloutPercentage: 100, description: 'New vendor matching algorithm', environments: ['production', 'staging'] },
    { name: 'dashboard_enhancements', enabled: true, rolloutPercentage: 100, description: 'Enhanced dashboard with new charts', environments: ['production'] },
    { name: 'rfp_automation', enabled: false, rolloutPercentage: 0, description: 'Automated RFP generation', environments: ['staging'] }
  ]);
});

app.get('/api/engineering/service-versions', (req, res) => {
  res.json([
    { service: 'API Gateway', version: '2.4.1', lastDeployed: '2025-10-15', healthStatus: 'Healthy' },
    { service: 'Auth Service', version: '2.3.0', lastDeployed: '2025-09-20', healthStatus: 'Healthy' },
    { service: 'Database', version: '14.2', lastDeployed: '2025-08-01', healthStatus: 'Healthy' },
    { service: 'Cache Layer', version: '7.1', lastDeployed: '2025-09-10', healthStatus: 'Healthy' },
    { service: 'Search Index', version: '8.0', lastDeployed: '2025-10-01', healthStatus: 'Healthy' }
  ]);
});

// ─── Start server ───────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Definic Intelligence Engine API running on http://localhost:${PORT}`);
});
