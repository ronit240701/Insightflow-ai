import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting InsightFlow AI enterprise database seeding...");

  // Clean existing records
  await prisma.feedback.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.actionItem.deleteMany();
  await prisma.recommendation.deleteMany();
  await prisma.evidenceItem.deleteMany();
  await prisma.hypothesis.deleteMany();
  await prisma.investigation.deleteMany();
  await prisma.anomaly.deleteMany();
  await prisma.kpiMetric.deleteMany();
  await prisma.kpi.deleteMany();
  await prisma.user.deleteMany();
  await prisma.releaseEvent.deleteMany();
  await prisma.supportTicket.deleteMany();
  await prisma.crmRecord.deleteMany();
  await prisma.productAnalytic.deleteMany();
  await prisma.dataSource.deleteMany();

  // 1. Users
  const userAdmin = await prisma.user.create({
    data: {
      name: "Harit (Lead Architect)",
      email: "harit@enterprise.com",
      role: "ADMIN",
      department: "Data Architecture & AI",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces",
    },
  });

  await prisma.user.createMany({
    data: [
      {
        name: "Priya Sharma",
        email: "priya.sharma@enterprise.com",
        role: "ANALYST",
        department: "Growth Intelligence",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces",
      },
      {
        name: "Marcus Vance",
        email: "marcus.vance@enterprise.com",
        role: "EXECUTIVE",
        department: "Executive Leadership (SVP)",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
      },
      {
        name: "David Chen",
        email: "david.chen@enterprise.com",
        role: "OPERATOR",
        department: "Checkout & Platform Engineering",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces",
      },
    ],
  });

  // 2. Data Sources
  await prisma.dataSource.createMany({
    data: [
      {
        name: "Sales Enterprise Warehouse (Snowflake)",
        type: "SALES_WAREHOUSE",
        status: "CONNECTED",
        recordCount: 1420500,
        lastSyncAt: new Date(),
        configJson: JSON.stringify({ cluster: "prod-us-east-1", schema: "DW_COMMERCE_PROD" }),
      },
      {
        name: "Product Funnel Analytics (Mixpanel / GA4)",
        type: "PRODUCT_ANALYTICS",
        status: "CONNECTED",
        recordCount: 8940000,
        lastSyncAt: new Date(),
        configJson: JSON.stringify({ project: "enterprise-web-mobile-app" }),
      },
      {
        name: "Customer Support Desk (Zendesk)",
        type: "SUPPORT_TICKETS",
        status: "CONNECTED",
        recordCount: 48200,
        lastSyncAt: new Date(),
        configJson: JSON.stringify({ org: "global-enterprise-support" }),
      },
      {
        name: "Enterprise CRM (Salesforce)",
        type: "CRM",
        status: "CONNECTED",
        recordCount: 12500,
        lastSyncAt: new Date(),
        configJson: JSON.stringify({ instance: "na104.salesforce.com" }),
      },
      {
        name: "CI/CD Deployment Logs (GitHub Actions / ArgoCD)",
        type: "RELEASES",
        status: "CONNECTED",
        recordCount: 840,
        lastSyncAt: new Date(),
        configJson: JSON.stringify({ repo: "enterprise/checkout-service" }),
      },
    ],
  });

  // 3. Releases
  await prisma.releaseEvent.createMany({
    data: [
      {
        releaseId: "REL-2026-08-01",
        releaseName: "Checkout Service v4.2.0",
        deploymentTime: new Date("2026-08-22T08:15:00Z"),
        affectedComponent: "Payment Gateway & Mobile SDK",
        description: "Upgraded 3DS2 tokenization and mobile web payment adapter",
        deployedBy: "CI/CD Pipeline (prod-deploy)",
        status: "DEPLOYED",
      },
      {
        releaseId: "REL-2026-08-02",
        releaseName: "Catalog Search v3.8.1",
        deploymentTime: new Date("2026-08-21T14:30:00Z"),
        affectedComponent: "Elasticsearch Indexer",
        description: "Search relevance weight tuning for holiday categories",
        deployedBy: "CI/CD Pipeline (prod-deploy)",
        status: "DEPLOYED",
      },
      {
        releaseId: "REL-2026-08-03",
        releaseName: "User Auth & SSO v2.4.0",
        deploymentTime: new Date("2026-08-20T10:00:00Z"),
        affectedComponent: "OAuth2 Service",
        description: "Added biometric passkey support for iOS/Android apps",
        deployedBy: "CI/CD Pipeline (prod-deploy)",
        status: "DEPLOYED",
      },
    ],
  });

  // 4. Support Tickets
  await prisma.supportTicket.createMany({
    data: [
      {
        ticketId: "TCK-8831",
        timestamp: new Date("2026-08-22T09:12:00Z"),
        category: "PAYMENT",
        priority: "CRITICAL",
        customerSegment: "ENTERPRISE",
        region: "WEST",
        description: "Payment gateway times out on iOS app checkout screen during OTP submit",
        status: "OPEN",
        sentiment: "NEGATIVE",
      },
      {
        ticketId: "TCK-8832",
        timestamp: new Date("2026-08-22T09:20:00Z"),
        category: "CHECKOUT",
        priority: "HIGH",
        customerSegment: "MID_MARKET",
        region: "WEST",
        description: "Cards failing with error code ERR_3DS2_TOKEN_INVALID after update",
        status: "OPEN",
        sentiment: "NEGATIVE",
      },
      {
        ticketId: "TCK-8833",
        timestamp: new Date("2026-08-22T09:35:00Z"),
        category: "PAYMENT",
        priority: "CRITICAL",
        customerSegment: "ENTERPRISE",
        region: "WEST",
        description: "Bulk order purchase failed on mobile web. Corporate card declined with internal timeout",
        status: "OPEN",
        sentiment: "NEGATIVE",
      },
      {
        ticketId: "TCK-8834",
        timestamp: new Date("2026-08-22T09:48:00Z"),
        category: "PAYMENT",
        priority: "HIGH",
        customerSegment: "RETAIL",
        region: "SOUTH",
        description: "UPI Intent flow spinning indefinitely on Android checkout modal",
        status: "OPEN",
        sentiment: "NEGATIVE",
      },
      {
        ticketId: "TCK-8835",
        timestamp: new Date("2026-08-22T10:05:00Z"),
        category: "CHECKOUT",
        priority: "CRITICAL",
        customerSegment: "MID_MARKET",
        region: "WEST",
        description: "Mobile checkout button freezes after entering CVV on Safari",
        status: "OPEN",
        sentiment: "NEGATIVE",
      },
      {
        ticketId: "TCK-8836",
        timestamp: new Date("2026-08-22T10:14:00Z"),
        category: "PAYMENT",
        priority: "HIGH",
        customerSegment: "ENTERPRISE",
        region: "NORTH",
        description: "Payment failed notification received but bank account debited",
        status: "OPEN",
        sentiment: "NEGATIVE",
      },
      {
        ticketId: "TCK-8837",
        timestamp: new Date("2026-08-22T10:29:00Z"),
        category: "PAYMENT",
        priority: "CRITICAL",
        customerSegment: "RETAIL",
        region: "WEST",
        description: "Cannot complete purchase on iPhone. Getting 'Gateway Handshake Exception'",
        status: "OPEN",
        sentiment: "NEGATIVE",
      },
      {
        ticketId: "TCK-8839",
        timestamp: new Date("2026-08-22T11:02:00Z"),
        category: "PAYMENT",
        priority: "CRITICAL",
        customerSegment: "ENTERPRISE",
        region: "WEST",
        description: "VP of Procurement unable to renew subscription via mobile web portal",
        status: "OPEN",
        sentiment: "NEGATIVE",
      },
    ],
  });

  // 5. CRM Records
  await prisma.crmRecord.createMany({
    data: [
      {
        customerId: "CUST-1001",
        customerName: "Apex Global Tech",
        segment: "ENTERPRISE",
        region: "WEST",
        accountValue: 4500000,
        churnRisk: "HIGH",
        complaintCount: 3,
        lastContact: new Date("2026-08-22T09:40:00Z"),
        notes: "Reported checkout timeout on executive renewal order. Key account at risk.",
      },
      {
        customerId: "CUST-1002",
        customerName: "Zenith Logistics",
        segment: "ENTERPRISE",
        region: "WEST",
        accountValue: 3800000,
        churnRisk: "HIGH",
        complaintCount: 2,
        lastContact: new Date("2026-08-22T10:15:00Z"),
        notes: "Payment failed twice for fleet maintenance SaaS subscription. Escalated to TAM.",
      },
      {
        customerId: "CUST-1003",
        customerName: "Starlight Retailers",
        segment: "MID_MARKET",
        region: "WEST",
        accountValue: 1950000,
        churnRisk: "HIGH",
        complaintCount: 2,
        lastContact: new Date("2026-08-22T10:30:00Z"),
        notes: "Mobile checkout failure blocked scheduled inventory bulk buy.",
      },
      {
        customerId: "CUST-1005",
        customerName: "Nexus Financials",
        segment: "ENTERPRISE",
        region: "NORTH",
        accountValue: 5200000,
        churnRisk: "LOW",
        complaintCount: 0,
        lastContact: new Date("2026-08-21T16:00:00Z"),
        notes: "Annual contract successfully renewed on Desktop Web.",
      },
    ],
  });

  // 6. Product Analytics
  await prisma.productAnalytic.createMany({
    data: [
      {
        date: new Date("2026-08-22"),
        device: "MOBILE_IOS",
        channel: "PAID_SEARCH",
        sessions: 51900,
        conversions: 1390,
        conversionRate: 2.68,
        paymentAttempts: 2010,
        paymentFailures: 248,
        failureRate: 12.34,
      },
      {
        date: new Date("2026-08-22"),
        device: "MOBILE_ANDROID",
        channel: "PAID_SEARCH",
        sessions: 56100,
        conversions: 1470,
        conversionRate: 2.62,
        paymentAttempts: 2090,
        paymentFailures: 278,
        failureRate: 13.30,
      },
      {
        date: new Date("2026-08-22"),
        device: "DESKTOP_WEB",
        channel: "DIRECT",
        sessions: 69400,
        conversions: 3289,
        conversionRate: 4.74,
        paymentAttempts: 3440,
        paymentFailures: 82,
        failureRate: 2.38,
      },
    ],
  });

  // 7. KPIs
  const kpiRevenue = await prisma.kpi.create({
    data: {
      name: "Revenue",
      code: "REVENUE",
      description: "Net recognized enterprise revenue across all commercial channels",
      unit: "₹",
      format: "currency",
      category: "Financial",
      frequency: "daily",
      isMonitored: true,
      targetValue: 91500000, // ₹9.15 Cr
      currentValue: 84000000, // ₹8.40 Cr
      previousValue: 91500000, // ₹9.15 Cr
      changePercent: -8.2,
      currentAnomalyScore: 78.0,
      status: "CRITICAL",
    },
  });

  const kpiOrders = await prisma.kpi.create({
    data: {
      name: "Orders",
      code: "ORDERS",
      description: "Total completed customer transactions across web & mobile",
      unit: "count",
      format: "number",
      category: "Growth",
      frequency: "daily",
      isMonitored: true,
      targetValue: 36900,
      currentValue: 34200,
      previousValue: 36900,
      changePercent: -7.3,
      currentAnomalyScore: 68.0,
      status: "SIGNIFICANT",
    },
  });

  const kpiConversion = await prisma.kpi.create({
    data: {
      name: "Conversion Rate",
      code: "CONVERSION_RATE",
      description: "Ratio of checkout completions to total qualified visitor sessions",
      unit: "%",
      format: "percentage",
      category: "Product",
      frequency: "daily",
      isMonitored: true,
      targetValue: 3.52,
      currentValue: 3.12,
      previousValue: 3.52,
      changePercent: -11.4,
      currentAnomalyScore: 74.0,
      status: "SIGNIFICANT",
    },
  });

  await prisma.kpi.createMany({
    data: [
      {
        name: "Active Customers",
        code: "ACTIVE_CUSTOMERS",
        description: "Monthly active purchasing business accounts",
        unit: "count",
        format: "number",
        category: "Growth",
        frequency: "daily",
        isMonitored: true,
        targetValue: 186000,
        currentValue: 184500,
        previousValue: 186000,
        changePercent: -0.8,
        currentAnomalyScore: 18.0,
        status: "NORMAL",
      },
      {
        name: "Average Order Value",
        code: "AOV",
        description: "Average revenue generated per completed customer transaction",
        unit: "₹",
        format: "currency",
        category: "Financial",
        frequency: "daily",
        targetValue: 2480,
        currentValue: 2456,
        previousValue: 2480,
        changePercent: -0.9,
        currentAnomalyScore: 22.0,
        status: "NORMAL",
      },
      {
        name: "Payment Success Rate",
        code: "PAYMENT_SUCCESS_RATE",
        description: "Percentage of checkout authorization attempts resulting in successful capture",
        unit: "%",
        format: "percentage",
        category: "Operations",
        frequency: "hourly",
        targetValue: 96.8,
        currentValue: 87.2,
        previousValue: 96.8,
        changePercent: -9.9,
        currentAnomalyScore: 88.0,
        status: "CRITICAL",
      },
      {
        name: "Customer Complaints",
        code: "COMPLAINTS",
        description: "High and critical priority support escalations lodged per day",
        unit: "count",
        format: "number",
        category: "Operations",
        frequency: "daily",
        targetValue: 48,
        currentValue: 142,
        previousValue: 48,
        changePercent: 195.8,
        currentAnomalyScore: 85.0,
        status: "CRITICAL",
      },
    ],
  });

  // 8. Historical Metrics for Revenue (14 days)
  const revenueHistory = [
    { date: "2026-08-09", actual: 9.02, expected: 9.00, low: 8.70, high: 9.30, isAnomaly: false },
    { date: "2026-08-10", actual: 9.10, expected: 9.05, low: 8.75, high: 9.35, isAnomaly: false },
    { date: "2026-08-11", actual: 8.95, expected: 9.08, low: 8.78, high: 9.38, isAnomaly: false },
    { date: "2026-08-12", actual: 9.20, expected: 9.10, low: 8.80, high: 9.40, isAnomaly: false },
    { date: "2026-08-13", actual: 9.15, expected: 9.12, low: 8.82, high: 9.42, isAnomaly: false },
    { date: "2026-08-14", actual: 9.25, expected: 9.15, low: 8.85, high: 9.45, isAnomaly: false },
    { date: "2026-08-15", actual: 9.18, expected: 9.14, low: 8.84, high: 9.44, isAnomaly: false },
    { date: "2026-08-16", actual: 9.12, expected: 9.15, low: 8.85, high: 9.45, isAnomaly: false },
    { date: "2026-08-17", actual: 9.22, expected: 9.16, low: 8.86, high: 9.46, isAnomaly: false },
    { date: "2026-08-18", actual: 9.18, expected: 9.15, low: 8.85, high: 9.45, isAnomaly: false },
    { date: "2026-08-19", actual: 9.24, expected: 9.17, low: 8.87, high: 9.47, isAnomaly: false },
    { date: "2026-08-20", actual: 9.19, expected: 9.16, low: 8.86, high: 9.46, isAnomaly: false },
    { date: "2026-08-21", actual: 9.15, expected: 9.15, low: 8.85, high: 9.45, isAnomaly: false },
    { date: "2026-08-22", actual: 8.40, expected: 9.15, low: 8.85, high: 9.45, isAnomaly: true },
  ];

  for (const item of revenueHistory) {
    await prisma.kpiMetric.create({
      data: {
        kpiId: kpiRevenue.id,
        timestamp: new Date(item.date),
        actualValue: item.actual * 10000000, // In rupees (Cr)
        expectedValue: item.expected * 10000000,
        baselineLow: item.low * 10000000,
        baselineHigh: item.high * 10000000,
        deviationPercent: ((item.actual - item.expected) / item.expected) * 100,
        isAnomaly: item.isAnomaly,
        anomalyScore: item.isAnomaly ? 78.0 : 14.0,
      },
    });
  }

  // 9. Anomaly on Revenue
  const revenueAnomaly = await prisma.anomaly.create({
    data: {
      kpiId: kpiRevenue.id,
      detectedAt: new Date("2026-08-22T08:45:00Z"),
      title: "Revenue dropped 8.2% below expected baseline",
      description:
        "Actual revenue (₹8.40 Cr) deviated by -₹0.75 Cr from the expected baseline (₹9.15 Cr), exceeding the 3-sigma normal volatility envelope (z-score: 3.12, Anomaly Score: 78).",
      baselineValue: 91500000,
      actualValue: 84000000,
      differenceValue: -7500000,
      differencePercent: -8.2,
      severity: "CRITICAL",
      anomalyScore: 78.0,
      status: "ACTIVE",
    },
  });

  // 10. Investigation
  const investigation = await prisma.investigation.create({
    data: {
      anomalyId: revenueAnomaly.id,
      kpiId: kpiRevenue.id,
      title: "Deep-Dive Investigation: Revenue Decline & Mobile Payment Breakdown",
      status: "COMPLETED",
      summary:
        "Revenue experienced an anomalous decline of 8.2% below baseline. Dimensional decomposition isolated West Region (-4.2% contribution) and Mobile devices (-6.0% contribution). Cross-source correlation across Product Analytics, CI/CD Deployment logs, Zendesk support tickets, and CRM accounts confirms that Checkout Service v4.2.0 introduced a mobile 3DS2 payment failure surge (+41%), causing 480 dropped transactions.",
      leadingCause: "Checkout Release v4.2.0 Caused Mobile Payment Failures",
      confidenceScore: 87.0,
      uncertaintyNotes:
        "1. Third-party banking network latency during the 08:30-10:00 window cannot be fully excluded until gateway API logs are reviewed.\n2. Potential secondary impact from weekend batch catalog caching has a minor 12% probability.\n3. Long-term customer churn impact on enterprise accounts requires 30-day post-incident monitoring.",
      causalAssessment:
        "Strong multi-source temporal and dimensional correlation (Confidence: 87%). Note: In accordance with enterprise governance, causal attribution remains probabilistic until confirmed via engineering rollback verification or gateway log diagnostics.",
      startedAt: new Date("2026-08-22T08:46:00Z"),
      completedAt: new Date("2026-08-22T08:48:00Z"),
      analystName: "Harit (Lead Architect)",
    },
  });

  // 11. Hypotheses
  const h1 = await prisma.hypothesis.create({
    data: {
      investigationId: investigation.id,
      rank: 1,
      title: "Checkout Release v4.2.0 Triggered Mobile Payment Gateway Failures",
      description:
        "The deployment of Checkout Service v4.2.0 at 08:15 UTC introduced an invalid 3DS2 tokenization handshake on mobile web clients, causing mobile payment errors to surge +41% and direct revenue loss in West region.",
      confidenceScore: 87.0,
      evidenceStrength: 95.0,
      temporalAlignment: 96.0,
      metricCorrelation: 94.0,
      crossSourceScore: 92.0,
      contradictorySignals:
        "Desktop web transactions were unaffected because desktop uses a legacy v3.9 direct gateway connector.",
      affectedDimensions: JSON.stringify([
        "Region (West)",
        "Device (Mobile)",
        "Payment (Credit Card)",
      ]),
      status: "VALIDATED",
    },
  });

  const h2 = await prisma.hypothesis.create({
    data: {
      investigationId: investigation.id,
      rank: 2,
      title: "Mobile Funnel Conversion Rate Deterioration",
      description:
        "Conversion rate on mobile traffic fell by 24.7% (from 3.52% to 2.65%), leading to an estimated 480 dropped completed transactions across iOS and Android.",
      confidenceScore: 79.0,
      evidenceStrength: 86.0,
      temporalAlignment: 82.0,
      metricCorrelation: 88.0,
      crossSourceScore: 75.0,
      contradictorySignals:
        "Explains the symptom (lost orders), but does not independently explain why users failed specifically at the OTP / payment confirmation modal.",
      affectedDimensions: JSON.stringify([
        "Device (Mobile)",
        "Customer Segment (Enterprise & Mid-Market)",
      ]),
      status: "PLAUSIBLE",
    },
  });

  await prisma.hypothesis.createMany({
    data: [
      {
        investigationId: investigation.id,
        rank: 3,
        title: "Traffic Mix Shift From High-Value Marketing Campaigns",
        description:
          "Possibility that incoming traffic shifted to lower-intent marketing channels with inherently lower conversion power.",
        confidenceScore: 61.0,
        evidenceStrength: 62.0,
        temporalAlignment: 55.0,
        metricCorrelation: 58.0,
        crossSourceScore: 50.0,
        contradictorySignals:
          "Marketing analytics showed aggregate traffic volume and acquisition channels remained constant at 177.4k sessions.",
        affectedDimensions: JSON.stringify(["Marketing Source", "Customer Segment"]),
        status: "REJECTED",
      },
      {
        investigationId: investigation.id,
        rank: 4,
        title: "Normal Intra-Week Seasonal Variation",
        description:
          "Random day-of-week fluctuation within standard historical standard deviation bands.",
        confidenceScore: 28.0,
        evidenceStrength: 25.0,
        temporalAlignment: 20.0,
        metricCorrelation: 30.0,
        crossSourceScore: 25.0,
        contradictorySignals:
          "An 8.2% drop violates the 3-sigma historical threshold (z-score = 3.12, Anomaly Score = 78), making normal variance statistically improbable.",
        affectedDimensions: JSON.stringify(["Date / Time"]),
        status: "REJECTED",
      },
    ],
  });

  // 12. Evidence Items
  await prisma.evidenceItem.createMany({
    data: [
      {
        investigationId: investigation.id,
        hypothesisId: h1.id,
        source: "PRODUCT_ANALYTICS",
        title: "Mobile Payment Failure Rate Surged +41%",
        metricName: "Payment Failure Rate (Mobile)",
        metricChange: "3.1% → 12.8%",
        deltaPercent: 41.2,
        confidence: 94.0,
        timestamp: new Date("2026-08-22T08:30:00Z"),
        citationRef: "Analytics: Device=MOBILE_IOS/ANDROID, Metric=PaymentFailures",
        rawDataJson: JSON.stringify({ failureRate: 12.8, previousRate: 3.1, failedAttempts: 526 }),
      },
      {
        investigationId: investigation.id,
        hypothesisId: h1.id,
        source: "RELEASES",
        title: "Checkout Service v4.2.0 Deployed 2 Hours Prior",
        metricName: "Production Deployment",
        metricChange: "v4.1.8 → v4.2.0",
        deltaPercent: 0,
        confidence: 96.0,
        timestamp: new Date("2026-08-22T08:15:00Z"),
        citationRef: "ReleaseLog: REL-2026-08-01 (Component: Payment Gateway & Mobile SDK)",
        rawDataJson: JSON.stringify({ releaseId: "REL-2026-08-01", commit: "a7e891c" }),
      },
      {
        investigationId: investigation.id,
        hypothesisId: h1.id,
        source: "SUPPORT_TICKETS",
        title: "Customer Support Payment Tickets Surged +33%",
        metricName: "Payment Escalation Tickets",
        metricChange: "12/day → 16 in 2 hours",
        deltaPercent: 33.3,
        confidence: 88.0,
        timestamp: new Date("2026-08-22T09:12:00Z"),
        citationRef: "Zendesk: Category=PAYMENT, Priority=CRITICAL/HIGH (TCK-8831..8840)",
        rawDataJson: JSON.stringify({ surgeCount: 16, urgentCategory: "PAYMENT" }),
      },
      {
        investigationId: investigation.id,
        hypothesisId: h1.id,
        source: "CRM",
        title: "High Churn Risk Triggered on 3 Enterprise Accounts",
        metricName: "Enterprise Account Value at Risk",
        metricChange: "₹1.02 Cr at risk",
        deltaPercent: 85.0,
        confidence: 86.0,
        timestamp: new Date("2026-08-22T09:40:00Z"),
        citationRef: "Salesforce CRM: Accounts=Apex Global Tech, Zenith Logistics, Starlight Retailers",
        rawDataJson: JSON.stringify({ accountsAtRisk: 3, pipelineAtRisk: 10200000 }),
      },
      {
        investigationId: investigation.id,
        hypothesisId: h1.id,
        source: "WAREHOUSE",
        title: "West Region Credit Card Revenue Down ₹38.4 Lakh",
        metricName: "Regional Revenue (West)",
        metricChange: "₹3.23 Cr → ₹2.85 Cr",
        deltaPercent: -11.8,
        confidence: 95.0,
        timestamp: new Date("2026-08-22T10:00:00Z"),
        citationRef: "Warehouse: DB_SALES.transactions WHERE region='WEST' AND status='FAILED'",
        rawDataJson: JSON.stringify({ revenueDelta: -3840000, region: "WEST" }),
      },
      {
        investigationId: investigation.id,
        hypothesisId: h2.id,
        source: "PRODUCT_ANALYTICS",
        title: "Mobile Checkout Conversion Dropped -24%",
        metricName: "Mobile Conversion Rate",
        metricChange: "3.52% → 2.65%",
        deltaPercent: -24.7,
        confidence: 91.0,
        timestamp: new Date("2026-08-22T08:45:00Z"),
        citationRef: "Analytics: Funnel=Checkout_Complete, Segment=Mobile",
        rawDataJson: JSON.stringify({ conversionRate: 2.65, baselineRate: 3.52 }),
      },
    ],
  });

  // 13. Recommendations
  const rec1 = await prisma.recommendation.create({
    data: {
      investigationId: investigation.id,
      hypothesisId: h1.id,
      title: "Activate Payment Gateway Fallback & Revert Mobile 3DS2 Tokenizer",
      description:
        "Switch the mobile checkout tokenization adapter from v4.2.0 to the stable v4.1.8 fallback connector and enable secondary payment gateway routing for all iOS/Android clients.",
      priority: "CRITICAL",
      suggestedOwner: "Engineering (Checkout & Payments Team)",
      status: "PENDING_APPROVAL",
      rationale: "Stops active revenue leakage immediately without requiring full platform downtime.",
      estimatedImpact: "Estimated revenue recovery: +₹38.4 lakh / week (West Region)",
      estimatedValue: 3840000,
    },
  });

  const rec2 = await prisma.recommendation.create({
    data: {
      investigationId: investigation.id,
      hypothesisId: h1.id,
      title: "Dispatch Enterprise Customer Success Outreach to West Region Accounts",
      description:
        "Trigger proactive high-priority communication to 3 affected Enterprise accounts (Apex Global Tech, Zenith Logistics, Starlight Retailers) offering assisted checkout and waived transaction fees.",
      priority: "HIGH",
      suggestedOwner: "Customer Success / TAM Operations",
      status: "PENDING_APPROVAL",
      rationale:
        "Prevents churn on ₹1.02 Cr in annual enterprise subscription renewals flagged at risk in CRM.",
      estimatedImpact: "Protects ₹1.02 Cr enterprise account pipeline from churn",
      estimatedValue: 10200000,
    },
  });

  await prisma.recommendation.create({
    data: {
      investigationId: investigation.id,
      hypothesisId: h1.id,
      title: "Institute Automated Canary Deployments for Mobile Gateway Adapters",
      description:
        "Update deployment pipeline to enforce a 5% canary traffic phase with automated payment failure anomaly assertions before 100% rollout.",
      priority: "MEDIUM",
      suggestedOwner: "DevOps & Quality Engineering",
      status: "PROPOSED",
      rationale: "Eliminates repeat release-induced payment incidents across future sprint releases.",
      estimatedImpact: "Long-term operational risk reduction across all payment funnels",
      estimatedValue: 1500000,
    },
  });

  // 14. Action Items
  await prisma.actionItem.createMany({
    data: [
      {
        recommendationId: rec1.id,
        title: "Execute Hotfix Rollback for Mobile 3DS2 Tokenizer",
        description: "Deploy checkout hotfix build v4.2.1 reverting 3DS2 adapter to v4.1.8.",
        priority: "CRITICAL",
        ownerTeam: "Engineering (Checkout)",
        assignee: "David Chen (Lead Architect)",
        status: "PENDING_APPROVAL",
        kpiAffected: "Revenue (West / Mobile)",
      },
      {
        recommendationId: rec2.id,
        title: "Customer Success VIP Outreach for Failed Enterprise Orders",
        description: "Contact procurement leads at Apex Global Tech and Zenith Logistics with direct assisted links.",
        priority: "HIGH",
        ownerTeam: "Customer Success",
        assignee: "Priya Sharma (Senior TAM)",
        status: "PENDING_APPROVAL",
        kpiAffected: "Enterprise Churn Risk",
      },
    ],
  });

  // 15. Audit Logs
  await prisma.auditLog.createMany({
    data: [
      {
        investigationId: investigation.id,
        actionType: "ANOMALY_DETECTED",
        actor: "System (InsightFlow Engine)",
        timestamp: new Date("2026-08-22T08:45:12Z"),
        description: "Revenue anomaly detected: Actual ₹8.40 Cr vs Expected ₹9.15 Cr (-8.2%, Anomaly Score 78).",
      },
      {
        investigationId: investigation.id,
        actionType: "DECOMPOSITION_COMPLETED",
        actor: "System (Dimensional Engine)",
        timestamp: new Date("2026-08-22T08:45:30Z"),
        description: "Multi-dimensional decomposition completed across 5 dimensions. West Region (-4.2%) and Mobile (-6.0%) identified as primary drivers.",
      },
      {
        investigationId: investigation.id,
        actionType: "HYPOTHESES_GENERATED",
        actor: "System (Reasoning Engine)",
        timestamp: new Date("2026-08-22T08:46:00Z"),
        description: "4 candidate hypotheses generated and scored. Lead hypothesis ranked #1 with 87% confidence.",
      },
      {
        investigationId: investigation.id,
        actionType: "EVIDENCE_CORRELATED",
        actor: "System (Cross-Source Correlator)",
        timestamp: new Date("2026-08-22T08:46:45Z"),
        description: "Retrieved and verified 6 corroborating signals from Analytics, CI/CD Deploy Logs, Zendesk, CRM, and Warehouse.",
      },
      {
        investigationId: investigation.id,
        actionType: "RECOMMENDATION_DISPATCHED",
        actor: "System (Governance Engine)",
        timestamp: new Date("2026-08-22T08:47:00Z"),
        description: "Generated 3 actionable recommendations and awaiting human approval from Analyst / Executive.",
      },
    ],
  });

  console.log("✅ InsightFlow AI database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
