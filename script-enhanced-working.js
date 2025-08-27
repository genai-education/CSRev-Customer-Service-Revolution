// Enhanced Empathy-Powered Playbook Generator - JavaScript v2.0 (Fully Functional)

// Enhanced Data Model
const appState = {
    scenario: '',
    empathy: 5,
    urgency: 5,
    csTier: 'smb',
    values: [],
    mode: 'single',
    responseType: 'email',
    // Success Plan specific
    customerOutcome: '',
    planDuration: 60,
    communicationFrequency: 'standard',
    // Enhanced features
    aiEnabled: false,
    aiProvider: 'openai',
    apiKey: '',
    customScenarios: [],
    userPreferences: {},
    generatedPlaybooks: []
};

// Enhanced Focus Types
const enhancedValueFocus = {
    financial: {
        roi: { icon: '💰', label: 'ROI & Cost Savings', description: 'Financial impact and return on investment' },
        costOptimization: { icon: '📊', label: 'Cost Optimization', description: 'Reducing operational costs' },
        revenueGrowth: { icon: '📈', label: 'Revenue Growth', description: 'Increasing top-line revenue' }
    },
    operational: {
        efficiency: { icon: '⚡', label: 'Operational Efficiency', description: 'Streamlining processes and workflows' },
        automation: { icon: '🤖', label: 'Automation & AI', description: 'Reducing manual work through automation' },
        scalability: { icon: '📈', label: 'Scalability', description: 'Growing without proportional cost increases' }
    },
    experience: {
        satisfaction: { icon: '😊', label: 'Customer Satisfaction', description: 'Improving customer happiness scores' },
        retention: { icon: '🔄', label: 'Customer Retention', description: 'Keeping customers longer' },
        advocacy: { icon: '🌟', label: 'Customer Advocacy', description: 'Turning customers into promoters' }
    },
    technical: {
        integrations: { icon: '🔗', label: 'Integrations & APIs', description: 'Connecting with existing tools' },
        security: { icon: '🔒', label: 'Security & Compliance', description: 'Meeting security and regulatory requirements' },
        performance: { icon: '🚀', label: 'Performance & Reliability', description: 'Speed, uptime, and dependability' }
    },
    strategic: {
        competitiveAdvantage: { icon: '🥊', label: 'Competitive Advantage', description: 'Differentiation from competitors' },
        marketPosition: { icon: '🎯', label: 'Market Position', description: 'Strengthening market presence' },
        innovation: { icon: '💡', label: 'Innovation & Future-Proofing', description: 'Staying ahead of industry trends' }
    },
    support: {
        support: { icon: '🤝', label: 'Support & Success', description: 'Dedicated customer success support' },
        training: { icon: '🎓', label: 'Training & Education', description: 'Comprehensive training programs' },
        onboarding: { icon: '🚀', label: 'Onboarding & Adoption', description: 'Smooth customer onboarding' }
    }
};

// Export Formats
const exportFormats = {
    text: { label: '📄 Text File', extension: '.txt', mimeType: 'text/plain' },
    csv: { label: '📊 CSV Spreadsheet', extension: '.csv', mimeType: 'text/csv' },
    json: { label: '🔧 JSON Data', extension: '.json', mimeType: 'application/json' },
    pdf: { label: '📋 PDF Document', extension: '.pdf', mimeType: 'application/pdf' },
    html: { label: '🌐 HTML Email', extension: '.html', mimeType: 'text/html' }
};

// Interactive Icon Actions
const iconActions = {
    '📧': { action: 'copyEmail', tooltip: 'Copy email to clipboard', shortcut: 'Ctrl+E' },
    '📞': { action: 'copyCall', tooltip: 'Copy call script to clipboard', shortcut: 'Ctrl+C' },
    '💬': { action: 'copyNudge', tooltip: 'Copy nudge message to clipboard', shortcut: 'Ctrl+N' },
    '📋': { action: 'copyAll', tooltip: 'Copy all responses to clipboard', shortcut: 'Ctrl+A' },
    '💾': { action: 'downloadAll', tooltip: 'Download all responses', shortcut: 'Ctrl+D' },
    '📅': { action: 'addToCalendar', tooltip: 'Add to Google Calendar', shortcut: 'Ctrl+G' },
    '☁️': { action: 'uploadToDrive', tooltip: 'Upload to Google Drive', shortcut: 'Ctrl+U' },
    '🚀': { action: 'enhanceWithAI', tooltip: 'Enhance with ChatGPT Pro', shortcut: 'Ctrl+AI' }
};

// Customer Outcome Templates for Success Plans
const outcomeTemplates = {
    // Revenue & Growth
    'increase-retention': {
        title: 'Customer Retention Enhancement Plan',
        description: 'Strategic engagement to strengthen customer relationships and reduce churn',
        keyMetrics: ['Churn Rate', 'Customer Lifetime Value', 'Engagement Score'],
        category: 'revenue',
        phases: { discovery: 'Relationship Assessment', engagement: 'Value Reinforcement', optimization: 'Loyalty Building' }
    },
    'drive-upsells': {
        title: 'Revenue Expansion Strategy', 
        description: 'Data-driven approach to identify and capitalize on upsell opportunities',
        keyMetrics: ['Revenue Per Customer', 'Upsell Conversion Rate', 'Feature Utilization'],
        category: 'revenue',
        phases: { discovery: 'Opportunity Analysis', engagement: 'Value Demonstration', optimization: 'Implementation Support' }
    },
    'increase-referrals': {
        title: 'Customer Referral Program',
        description: 'Systematic approach to turning satisfied customers into brand advocates',
        keyMetrics: ['Referral Rate', 'Referral Quality Score', 'Advocate Engagement'],
        category: 'revenue',
        phases: { discovery: 'Advocate Identification', engagement: 'Referral Activation', optimization: 'Program Optimization' }
    },
    'expand-international': {
        title: 'International Market Expansion',
        description: 'Strategic guidance for customers expanding into new international markets',
        keyMetrics: ['Market Penetration', 'International Revenue', 'Localization Success'],
        category: 'revenue',
        phases: { discovery: 'Market Analysis', engagement: 'Expansion Planning', optimization: 'Growth Scaling' }
    },
    
    // Adoption & Engagement
    'enhance-adoption': {
        title: 'User Adoption Acceleration Plan',
        description: 'Comprehensive strategy to increase feature usage and platform engagement',
        keyMetrics: ['Feature Adoption Rate', 'Daily Active Users', 'Time to Value'],
        category: 'adoption',
        phases: { discovery: 'Usage Analysis', engagement: 'Targeted Training', optimization: 'Adoption Optimization' }
    },
    'maximize-engagement': {
        title: 'Customer Engagement Maximization',
        description: 'Multi-channel approach to boost customer participation and platform usage',
        keyMetrics: ['Engagement Score', 'Session Duration', 'Feature Usage Depth'],
        category: 'adoption',
        phases: { discovery: 'Engagement Assessment', engagement: 'Activation Campaigns', optimization: 'Sustained Engagement' }
    },
    'effective-onboarding': {
        title: 'Onboarding Excellence Program',
        description: 'Structured approach to accelerate new customer success and time-to-value',
        keyMetrics: ['Time to First Value', 'Onboarding Completion Rate', 'Early Engagement'],
        category: 'adoption',
        phases: { discovery: 'Welcome & Setup', engagement: 'Core Training', optimization: 'Success Optimization' }
    },
    'reduce-onboarding-time': {
        title: 'Rapid Onboarding Initiative',
        description: 'Streamlined process to minimize time from signup to value realization',
        keyMetrics: ['Onboarding Duration', 'Setup Completion Rate', 'Time to First Success'],
        category: 'adoption',
        phases: { discovery: 'Process Analysis', engagement: 'Streamlined Setup', optimization: 'Continuous Improvement' }
    },
    'shorten-time-to-value': {
        title: 'Accelerated Value Delivery',
        description: 'Fast-track approach to help customers realize immediate benefits',
        keyMetrics: ['Time to First Value', 'Quick Win Rate', 'Early Success Metrics'],
        category: 'adoption',
        phases: { discovery: 'Value Mapping', engagement: 'Quick Win Implementation', optimization: 'Value Expansion' }
    },
    
    // Satisfaction & Experience  
    'enhance-satisfaction': {
        title: 'Customer Satisfaction Enhancement',
        description: 'Proactive approach to improve overall customer experience and satisfaction',
        keyMetrics: ['CSAT Score', 'Support Ticket Volume', 'Response Time'],
        category: 'satisfaction',
        phases: { discovery: 'Experience Assessment', engagement: 'Experience Enhancement', optimization: 'Continuous Monitoring' }
    },
    'increase-nps': {
        title: 'Net Promoter Score Improvement',
        description: 'Strategic initiative to increase customer advocacy and recommendation likelihood',
        keyMetrics: ['NPS Score', 'Promoter Percentage', 'Detractor Reduction'],
        category: 'satisfaction',
        phases: { discovery: 'NPS Analysis', engagement: 'Experience Optimization', optimization: 'Advocacy Development' }
    },
    'optimize-journey': {
        title: 'Customer Journey Optimization',
        description: 'End-to-end journey mapping and improvement for seamless experiences',
        keyMetrics: ['Journey Completion Rate', 'Friction Points', 'Satisfaction by Stage'],
        category: 'satisfaction',
        phases: { discovery: 'Journey Mapping', engagement: 'Friction Removal', optimization: 'Experience Refinement' }
    },
    'improve-self-service': {
        title: 'Self-Service Experience Enhancement',
        description: 'Empowering customers with tools and resources for independent success',
        keyMetrics: ['Self-Service Usage', 'Resolution Rate', 'Customer Effort Score'],
        category: 'satisfaction',
        phases: { discovery: 'Needs Assessment', engagement: 'Resource Development', optimization: 'Usage Optimization' }
    },
    
    // Operational Excellence
    'mitigate-churn': {
        title: 'Churn Prevention Strategy',
        description: 'Proactive intervention to identify and prevent customer churn',
        keyMetrics: ['Churn Risk Score', 'Health Score Improvement', 'Retention Rate'],
        category: 'operational',
        phases: { discovery: 'Risk Identification', engagement: 'Proactive Intervention', optimization: 'Relationship Stabilization' }
    },
    'reduce-resolution-time': {
        title: 'Support Efficiency Enhancement',
        description: 'Systematic approach to faster issue resolution and improved support experience',
        keyMetrics: ['Average Resolution Time', 'First Contact Resolution', 'Customer Effort Score'],
        category: 'operational',
        phases: { discovery: 'Process Analysis', engagement: 'Efficiency Implementation', optimization: 'Continuous Improvement' }
    },
    'minimize-support-backlog': {
        title: 'Support Backlog Reduction',
        description: 'Strategic initiative to reduce support ticket volume and improve efficiency',
        keyMetrics: ['Ticket Volume', 'Backlog Size', 'Resolution Rate'],
        category: 'operational',
        phases: { discovery: 'Backlog Analysis', engagement: 'Prevention Strategies', optimization: 'Sustainable Solutions' }
    },
    'improve-health-metrics': {
        title: 'Customer Health Score Optimization',
        description: 'Comprehensive approach to improve customer health indicators and predictive metrics',
        keyMetrics: ['Health Score', 'Risk Indicators', 'Engagement Trends'],
        category: 'operational',
        phases: { discovery: 'Health Assessment', engagement: 'Improvement Actions', optimization: 'Ongoing Monitoring' }
    },
    
    // Education & Advocacy
    'expand-education': {
        title: 'Customer Education Program',
        description: 'Comprehensive educational initiative to maximize customer platform proficiency',
        keyMetrics: ['Training Completion Rate', 'Certification Achievement', 'Knowledge Application'],
        category: 'education',
        phases: { discovery: 'Learning Needs Assessment', engagement: 'Educational Content Delivery', optimization: 'Knowledge Reinforcement' }
    },
    'foster-advocacy': {
        title: 'Customer Advocacy Development',
        description: 'Strategic program to cultivate passionate customer advocates and brand champions',
        keyMetrics: ['Advocacy Score', 'Testimonial Participation', 'Reference Willingness'],
        category: 'education',
        phases: { discovery: 'Advocate Identification', engagement: 'Advocacy Activation', optimization: 'Community Building' }
    },
    'strengthen-community': {
        title: 'Customer Community Enhancement',
        description: 'Building and nurturing a vibrant customer community for peer learning and support',
        keyMetrics: ['Community Engagement', 'Peer Interactions', 'Knowledge Sharing'],
        category: 'education',
        phases: { discovery: 'Community Assessment', engagement: 'Engagement Strategies', optimization: 'Self-Sustaining Growth' }
    },
    'create-feedback-loop': {
        title: 'Customer Feedback System',
        description: 'Systematic approach to collecting, analyzing, and acting on customer feedback',
        keyMetrics: ['Feedback Volume', 'Response Rate', 'Implementation Rate'],
        category: 'education',
        phases: { discovery: 'Feedback Mechanism Design', engagement: 'Collection & Analysis', optimization: 'Continuous Improvement' }
    },
    
    // Digital & Technical
    'enhance-mobile-engagement': {
        title: 'Mobile Experience Optimization',
        description: 'Strategic enhancement of mobile app engagement and user experience',
        keyMetrics: ['Mobile Usage Rate', 'App Session Duration', 'Mobile Feature Adoption'],
        category: 'technical',
        phases: { discovery: 'Mobile Usage Analysis', engagement: 'Experience Enhancement', optimization: 'Engagement Optimization' }
    },
    'optimize-mobile-ux': {
        title: 'Mobile User Experience Enhancement',
        description: 'Comprehensive mobile UX improvement for better customer satisfaction',
        keyMetrics: ['Mobile CSAT', 'App Store Rating', 'Task Completion Rate'],
        category: 'technical',
        phases: { discovery: 'UX Assessment', engagement: 'Interface Optimization', optimization: 'Performance Monitoring' }
    },
    'enhance-data-analytics': {
        title: 'Data Analytics Adoption Program',
        description: 'Enabling customers to leverage data analytics for better business decisions',
        keyMetrics: ['Analytics Usage', 'Report Generation', 'Data-Driven Decisions'],
        category: 'technical',
        phases: { discovery: 'Analytics Needs Assessment', engagement: 'Training & Implementation', optimization: 'Advanced Analytics' }
    },
    'optimize-cloud-infrastructure': {
        title: 'Cloud Infrastructure Optimization',
        description: 'Strategic guidance for optimal cloud resource usage and cost efficiency',
        keyMetrics: ['Resource Utilization', 'Cost Efficiency', 'Performance Metrics'],
        category: 'technical',
        phases: { discovery: 'Infrastructure Assessment', engagement: 'Optimization Implementation', optimization: 'Ongoing Monitoring' }
    }
};

// Success Plan Sequence Templates - Enhanced for all outcomes and communication styles
const sequenceTemplates = {
    // Revenue & Growth Outcomes
    'increase-retention': {
        light: {
            30: [
                { day: 3, type: 'email', phase: 'discovery', subject: 'Partnership Health Check', focus: 'relationship-building' },
                { day: 10, type: 'nudge', phase: 'engagement', subject: 'Value Reminder', focus: 'value-reminder' },  
                { day: 20, type: 'call', phase: 'optimization', subject: 'Partnership Review', focus: 'loyalty-check' },
                { day: 28, type: 'email', phase: 'optimization', subject: 'Future Planning', focus: 'future-planning' }
            ],
            60: [
                { day: 3, type: 'email', phase: 'discovery', subject: 'Partnership Assessment', focus: 'relationship-building' },
                { day: 10, type: 'nudge', phase: 'discovery', subject: 'Engagement Boost', focus: 'engagement-boost' },
                { day: 20, type: 'call', phase: 'engagement', subject: 'Value Discussion', focus: 'value-discussion' },
                { day: 30, type: 'email', phase: 'engagement', subject: 'Success Stories', focus: 'success-stories' },
                { day: 45, type: 'nudge', phase: 'optimization', subject: 'Loyalty Program Invitation', focus: 'loyalty-program' },
                { day: 55, type: 'call', phase: 'optimization', subject: 'Long-term Planning', focus: 'long-term-planning' }
            ],
            90: [
                { day: 5, type: 'email', phase: 'discovery', subject: 'Partnership Health Check', focus: 'relationship-building' },
                { day: 15, type: 'nudge', phase: 'discovery', subject: 'Engagement Enhancement', focus: 'engagement-boost' },
                { day: 25, type: 'call', phase: 'engagement', subject: 'Value Alignment Call', focus: 'value-discussion' },
                { day: 40, type: 'email', phase: 'engagement', subject: 'Customer Success Stories', focus: 'success-stories' },
                { day: 55, type: 'nudge', phase: 'engagement', subject: 'Community Invitation', focus: 'community-invitation' },
                { day: 70, type: 'call', phase: 'optimization', subject: 'Loyalty Program Discussion', focus: 'loyalty-program' },
                { day: 85, type: 'email', phase: 'optimization', subject: 'Strategic Planning Session', focus: 'future-planning' }
            ],
            120: [
                { day: 7, type: 'email', phase: 'discovery', subject: 'Partnership Health Assessment', focus: 'relationship-building' },
                { day: 20, type: 'nudge', phase: 'discovery', subject: 'Engagement Boost', focus: 'engagement-boost' },
                { day: 35, type: 'call', phase: 'engagement', subject: 'Value Discussion', focus: 'value-discussion' },
                { day: 50, type: 'email', phase: 'engagement', subject: 'Success Stories & Best Practices', focus: 'success-stories' },
                { day: 70, type: 'nudge', phase: 'engagement', subject: 'Community & Resources', focus: 'community-invitation' },
                { day: 90, type: 'call', phase: 'optimization', subject: 'Loyalty & Advocacy Program', focus: 'loyalty-program' },
                { day: 105, type: 'email', phase: 'optimization', subject: 'Future Partnership Planning', focus: 'future-planning' },
                { day: 115, type: 'nudge', phase: 'optimization', subject: 'Advocacy Opportunities', focus: 'advocacy-invitation' }
            ]
        },
        standard: {
            30: [
                { day: 2, type: 'email', phase: 'discovery', subject: 'Partnership Health Assessment', focus: 'relationship-building' },
                { day: 7, type: 'call', phase: 'discovery', subject: 'Needs Assessment Call', focus: 'needs-assessment' },
                { day: 12, type: 'nudge', phase: 'engagement', subject: 'Value Reminder', focus: 'value-reminder' },
                { day: 18, type: 'email', phase: 'engagement', subject: 'Success Stories', focus: 'success-stories' },
                { day: 25, type: 'call', phase: 'optimization', subject: 'Partnership Review', focus: 'loyalty-check' }
            ],
            60: [
                { day: 2, type: 'email', phase: 'discovery', subject: 'Partnership Health Check', focus: 'relationship-building' },
                { day: 8, type: 'call', phase: 'discovery', subject: 'Strategic Assessment', focus: 'needs-assessment' },
                { day: 16, type: 'nudge', phase: 'engagement', subject: 'Value Reinforcement', focus: 'value-reminder' },
                { day: 25, type: 'email', phase: 'engagement', subject: 'Customer Success Stories', focus: 'success-stories' },
                { day: 35, type: 'call', phase: 'engagement', subject: 'Value Alignment Discussion', focus: 'value-discussion' },
                { day: 45, type: 'nudge', phase: 'optimization', subject: 'Loyalty Program', focus: 'loyalty-program' },
                { day: 55, type: 'email', phase: 'optimization', subject: 'Future Planning & Strategy', focus: 'future-planning' }
            ]
        },
        intensive: {
            30: [
                { day: 1, type: 'email', phase: 'discovery', subject: 'Immediate Partnership Assessment', focus: 'relationship-building' },
                { day: 3, type: 'call', phase: 'discovery', subject: 'Urgent Needs Assessment', focus: 'needs-assessment' },
                { day: 6, type: 'nudge', phase: 'discovery', subject: 'Engagement Acceleration', focus: 'engagement-boost' },
                { day: 10, type: 'email', phase: 'engagement', subject: 'Critical Value Reminder', focus: 'value-reminder' },
                { day: 14, type: 'call', phase: 'engagement', subject: 'Success Strategy Session', focus: 'success-stories' },
                { day: 18, type: 'nudge', phase: 'engagement', subject: 'Community & Support Access', focus: 'community-invitation' },
                { day: 22, type: 'email', phase: 'optimization', subject: 'Loyalty Program Enrollment', focus: 'loyalty-program' },
                { day: 26, type: 'call', phase: 'optimization', subject: 'Strategic Future Planning', focus: 'future-planning' }
            ]
        }
    },
    
    'drive-upsells': {
        milestone: {
            60: [
                { day: 10, type: 'email', phase: 'discovery', subject: 'Growth Opportunity Analysis', focus: 'opportunity-analysis' },
                { day: 25, type: 'call', phase: 'engagement', subject: 'Value Demonstration Session', focus: 'value-demonstration' },
                { day: 40, type: 'nudge', phase: 'engagement', subject: 'ROI Calculator & Benefits', focus: 'roi-calculation' },
                { day: 55, type: 'email', phase: 'optimization', subject: 'Implementation Support', focus: 'implementation-support' }
            ],
            90: [
                { day: 5, type: 'email', phase: 'discovery', subject: 'Expansion Opportunity Assessment', focus: 'opportunity-analysis' },
                { day: 15, type: 'call', phase: 'discovery', subject: 'Growth Needs Analysis', focus: 'needs-expansion' },
                { day: 30, type: 'nudge', phase: 'engagement', subject: 'Premium Feature Demo', focus: 'value-demonstration' },
                { day: 45, type: 'email', phase: 'engagement', subject: 'ROI Analysis & Proposal', focus: 'roi-calculation' },
                { day: 60, type: 'call', phase: 'engagement', subject: 'Proposal Discussion', focus: 'proposal-discussion' },
                { day: 75, type: 'email', phase: 'optimization', subject: 'Implementation Roadmap', focus: 'implementation-support' },
                { day: 90, type: 'call', phase: 'optimization', subject: 'Success Measurement & Review', focus: 'success-measurement' }
            ],
            120: [
                { day: 7, type: 'email', phase: 'discovery', subject: 'Growth Strategy Assessment', focus: 'opportunity-analysis' },
                { day: 20, type: 'call', phase: 'discovery', subject: 'Expansion Planning Call', focus: 'needs-expansion' },
                { day: 35, type: 'nudge', phase: 'discovery', subject: 'Advanced Features Preview', focus: 'feature-preview' },
                { day: 50, type: 'email', phase: 'engagement', subject: 'Custom Value Demonstration', focus: 'value-demonstration' },
                { day: 65, type: 'call', phase: 'engagement', subject: 'ROI & Business Case Review', focus: 'roi-calculation' },
                { day: 80, type: 'nudge', phase: 'engagement', subject: 'Limited-Time Expansion Offer', focus: 'special-offer' },
                { day: 95, type: 'email', phase: 'optimization', subject: 'Implementation Planning', focus: 'implementation-support' },
                { day: 110, type: 'call', phase: 'optimization', subject: 'Launch Support & Measurement', focus: 'success-measurement' }
            ]
        }
    },
    
    // Adoption & Engagement Outcomes
    'enhance-adoption': {
        intensive: {
            30: [
                { day: 1, type: 'email', phase: 'discovery', subject: 'Usage Analytics Review', focus: 'usage-analysis' },
                { day: 3, type: 'call', phase: 'discovery', subject: 'Adoption Barrier Analysis', focus: 'barrier-identification' },
                { day: 7, type: 'nudge', phase: 'engagement', subject: 'Feature Training Invitation', focus: 'training-invitation' },
                { day: 10, type: 'email', phase: 'engagement', subject: 'Quick Wins Implementation', focus: 'quick-wins' },
                { day: 14, type: 'call', phase: 'engagement', subject: 'Progress Check & Guidance', focus: 'progress-check' },
                { day: 18, type: 'nudge', phase: 'optimization', subject: 'Advanced Features Unlock', focus: 'advanced-features' },
                { day: 22, type: 'email', phase: 'optimization', subject: 'Best Practices Guide', focus: 'best-practices' },
                { day: 28, type: 'call', phase: 'optimization', subject: 'Adoption Success Review', focus: 'adoption-measurement' }
            ],
            60: [
                { day: 2, type: 'email', phase: 'discovery', subject: 'Comprehensive Usage Analysis', focus: 'usage-analysis' },
                { day: 5, type: 'call', phase: 'discovery', subject: 'Adoption Strategy Planning', focus: 'barrier-identification' },
                { day: 10, type: 'nudge', phase: 'discovery', subject: 'Feature Exploration Guide', focus: 'feature-exploration' },
                { day: 15, type: 'email', phase: 'engagement', subject: 'Personalized Training Plan', focus: 'training-invitation' },
                { day: 22, type: 'call', phase: 'engagement', subject: 'Quick Wins Workshop', focus: 'quick-wins' },
                { day: 30, type: 'nudge', phase: 'engagement', subject: 'Progress Milestone Check', focus: 'progress-check' },
                { day: 38, type: 'email', phase: 'engagement', subject: 'Advanced Feature Mastery', focus: 'advanced-features' },
                { day: 45, type: 'call', phase: 'optimization', subject: 'Best Practices Implementation', focus: 'best-practices' },
                { day: 52, type: 'nudge', phase: 'optimization', subject: 'Community Success Sharing', focus: 'community-sharing' },
                { day: 58, type: 'email', phase: 'optimization', subject: 'Adoption Excellence Report', focus: 'adoption-measurement' }
            ]
        }
    },
    
    // Satisfaction & Experience Outcomes
    'enhance-satisfaction': {
        standard: {
            30: [
                { day: 3, type: 'email', phase: 'discovery', subject: 'Experience Assessment Survey', focus: 'experience-assessment' },
                { day: 10, type: 'call', phase: 'discovery', subject: 'Feedback Collection Call', focus: 'feedback-collection' },
                { day: 17, type: 'nudge', phase: 'engagement', subject: 'Improvement Updates', focus: 'improvement-notification' },
                { day: 24, type: 'email', phase: 'optimization', subject: 'Satisfaction Follow-up', focus: 'satisfaction-survey' }
            ],
            60: [
                { day: 5, type: 'email', phase: 'discovery', subject: 'Comprehensive Experience Review', focus: 'experience-assessment' },
                { day: 12, type: 'call', phase: 'discovery', subject: 'Detailed Feedback Session', focus: 'feedback-collection' },
                { day: 20, type: 'nudge', phase: 'engagement', subject: 'Experience Enhancement Updates', focus: 'improvement-notification' },
                { day: 30, type: 'email', phase: 'engagement', subject: 'Satisfaction Progress Report', focus: 'satisfaction-survey' },
                { day: 45, type: 'call', phase: 'optimization', subject: 'Experience Optimization Review', focus: 'experience-optimization' },
                { day: 55, type: 'email', phase: 'optimization', subject: 'Final Satisfaction Assessment', focus: 'final-assessment' }
            ]
        }
    }
};

// Enhanced Template System (Backward Compatible)
const templates = {
    'upset-pricing': {
        email: {
            subject: {
                low: "Re: Pricing Information",
                medium: "Re: Your Pricing Concerns - Let's Discuss",
                high: "Re: Your Pricing Concerns - I'm Here to Help"
            },
            greeting: {
                low: "Hello [Customer],",
                medium: "Dear [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you have concerns about our pricing structure.",
                medium: "I completely understand your concerns about pricing - it's such an important consideration for any business decision.",
                high: "I really appreciate you taking the time to share your concerns with me. Pricing discussions can be challenging, and I genuinely want to make sure we address your specific situation with the care and attention it deserves."
            },
            acknowledgment: {
                low: "",
                medium: "Your feedback is valuable to us, and I want to ensure you have all the information you need.",
                high: "I can only imagine how frustrating this must be, especially when you're trying to make the best decision for your business. Your concerns are completely valid, and I'm here to help work through them together."
            },
            valueConnection: "As [tierDescription], I know that [valueProposition] is crucial for your success.",
            urgency: {
                low: "When you have a moment, I'd be happy to discuss how our solution delivers measurable value for organizations like yours.",
                medium: "I'd like to schedule a brief call this week to walk through a personalized ROI calculation for your specific use case.",
                high: "Given the potential impact on your business operations, I'd recommend we address this immediately. Can we schedule a 15-minute call today to discuss your specific situation and find a solution?"
            },
            closing: {
                low: "Please feel free to reach out with any questions.\n\nBest regards,",
                medium: "I'm here to help and look forward to hearing from you.\n\nWarm regards,",
                high: "I'm personally committed to making this right and ensuring you feel confident in your decision.\n\nWith sincere regards,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling regarding your pricing inquiry.",
                medium: "Hi [Customer], thanks for sharing your pricing concerns with us. I'd like to walk through this together.",
                high: "Hi [Customer], I want to personally thank you for your honest feedback about pricing. I really value your perspective and I'm here to make sure we find the best solution for your needs."
            },
            acknowledgment: {
                low: "I understand you have questions about our pricing structure.",
                medium: "I completely understand that pricing is a critical factor in your decision-making process.",
                high: "I can really appreciate how important it is to get the pricing right for your business, and I want you to feel completely confident in any decision you make."
            },
            valueDiscussion: "Let me walk you through how [valueProposition] translates into real value for [tierDescription] like yours.",
            urgency: {
                low: "I wanted to see if we could explore some options that might work better for your budget.",
                medium: "I think there are some solutions we haven't discussed yet that could address your specific concerns.",
                high: "I'm calling right away because I believe we can find a solution today that will demonstrate clear ROI for your business."
            },
            nextSteps: {
                low: "Would you like me to send over some additional information, or would you prefer to continue this conversation over email?",
                medium: "I'd love to schedule a follow-up call this week to dive deeper into the numbers. What works best for your schedule?",
                high: "Can we set up a 15-minute call today to review a customized pricing proposal? I have some time slots available this afternoon."
            }
        },
        nudge: {
            title: {
                low: "Pricing Questions?",
                medium: "Let's Talk Pricing",
                high: "We're Here to Help with Pricing"
            },
            message: {
                low: "Have questions about our pricing? Let's connect.",
                medium: "We understand pricing is important. Let's find the right solution for you.",
                high: "We're committed to helping you make the best decision for your business. Let's discuss your specific pricing needs."
            },
            cta: {
                low: "Schedule a consultation",
                medium: "Book a pricing call this week",
                high: "Speak with our team today"
            }
        }
    },
    
    'inactive-onboarding': {
        email: {
            subject: {
                low: "Getting Started with [Product]",
                medium: "Let's Complete Your Setup - We're Here to Help",
                high: "Your Success Matters to Us - Let's Get You Started"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I noticed you haven't completed your onboarding process yet.",
                medium: "I wanted to check in and see how your onboarding experience has been going so far.",
                high: "I hope you're doing well! I noticed you started your journey with us, and I wanted to personally reach out because I genuinely care about making sure your experience is as smooth and successful as possible."
            },
            acknowledgment: {
                low: "Getting started with new software can take time.",
                medium: "I understand that getting started with new tools can sometimes feel overwhelming, and that's completely normal.",
                high: "I completely understand that onboarding can sometimes feel like a lot to take in, especially when you're juggling so many other priorities. Many of our most successful customers felt the same way when they first started."
            },
            valueConnection: "I want to make sure you're able to experience the [valueProposition] that [tierDescription] like yours typically see within the first few weeks.",
            urgency: {
                low: "When you're ready, I've prepared some resources to help you get the most out of your investment.",
                medium: "I'd love to help you get the most value from your investment. Could we schedule a quick 15-minute setup call this week?",
                high: "To ensure you start seeing results immediately, I'd like to schedule a priority onboarding session within the next 24 hours. I have some time slots available tomorrow."
            },
            closing: {
                low: "Feel free to reach out if you need any assistance.\n\nBest regards,",
                medium: "I'm here to help make this as easy as possible for you.\n\nWarm regards,",
                high: "I'm personally committed to your success and I'm here to support you every step of the way.\n\nWith dedication to your success,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling to check on your onboarding progress.",
                medium: "Hi [Customer], I wanted to personally check in on how your onboarding experience has been going.",
                high: "Hi [Customer], I hope you're having a wonderful day! I wanted to reach out personally because I genuinely care about making sure your experience with us is exceptional from day one."
            },
            acknowledgment: {
                low: "I understand getting started with new software takes time.",
                medium: "I know that diving into a new platform can feel like a lot at first, and that's totally understandable.",
                high: "I completely get that onboarding can sometimes feel overwhelming, especially when you have so much else on your plate. You're definitely not alone in feeling this way."
            },
            valueDiscussion: "I want to make sure you're positioned to see the [valueProposition] that other [tierDescription] experience within their first month.",
            urgency: {
                low: "I wanted to offer some personalized guidance to help you get the most out of the platform.",
                medium: "I'd like to help you complete your setup so you can start seeing the benefits as quickly as possible.",
                high: "I'm calling today because I want to make sure you're up and running immediately so you don't miss out on any of the value you're paying for."
            },
            nextSteps: {
                low: "Would you prefer a quick call to walk through the setup, or would you like me to send you some personalized resources?",
                medium: "What would work better for you - a screen share session this week, or should I send you a customized setup guide?",
                high: "I'd love to jump on a screen share with you today if possible. Do you have 15 minutes this afternoon to get everything configured?"
            }
        },
        nudge: {
            title: {
                low: "Complete Your Setup",
                medium: "Let's Get You Started",
                high: "Your Success is Our Priority"
            },
            message: {
                low: "Finish your onboarding to unlock all features.",
                medium: "We're here to help you succeed. Let's complete your personalized setup.",
                high: "Your success truly matters to us. Let's finish your setup together and get you seeing results."
            },
            cta: {
                low: "Resume setup",
                medium: "Complete onboarding this week",
                high: "Get started today"
            }
        }
    },

    'confused-feature': {
        email: {
            subject: {
                low: "Re: Feature Question",
                medium: "Let's Clarify That Feature - I'm Here to Help",
                high: "Making Sure You Get the Most from Our Features"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you have questions about one of our features.",
                medium: "I completely understand that some features can be confusing at first - you're definitely not alone in this.",
                high: "Thank you so much for reaching out with your question! I really appreciate that you took the time to ask, because understanding our features fully is so important for your success."
            },
            acknowledgment: {
                low: "Feature questions are common and I'm here to help clarify.",
                medium: "It's completely normal to have questions about features - that's exactly what I'm here for.",
                high: "I want you to know that asking questions shows you're engaged and want to get the most value possible, which I absolutely love to see. Let me make sure you have complete clarity."
            },
            valueConnection: "I want to ensure you can fully leverage [valueProposition] that [tierDescription] like yours find most valuable.",
            urgency: {
                low: "I'd be happy to walk you through the feature when you have time.",
                medium: "Let me schedule a quick demo this week to show you exactly how this feature works.",
                high: "I'd love to jump on a call today to walk you through this feature step-by-step so you can start using it immediately."
            },
            closing: {
                low: "Feel free to reach out with any other questions.\n\nBest regards,",
                medium: "I'm always here to help clarify anything you need.\n\nWarm regards,",
                high: "I'm committed to making sure you feel completely confident with every feature.\n\nWith dedication to your success,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling about your feature question.",
                medium: "Hi [Customer], I wanted to personally help clarify that feature question you had.",
                high: "Hi [Customer], thank you so much for your question! I love when customers want to understand our features deeply because it means you're really engaged with getting value."
            },
            acknowledgment: {
                low: "I understand you need clarification on how this feature works.",
                medium: "I totally get that some features can seem complex at first - that's completely normal.",
                high: "I really appreciate you asking about this because it shows you want to get the most out of your investment, and that's exactly what I want to help you achieve."
            },
            valueDiscussion: "Let me show you exactly how this feature delivers [valueProposition] for [tierDescription] like yours.",
            urgency: {
                low: "I wanted to walk you through the feature so you can use it effectively.",
                medium: "I'd like to do a quick screen share to show you exactly how this works.",
                high: "I'm calling right away because I want to make sure you can start using this feature today to get immediate value."
            },
            nextSteps: {
                low: "Would you like me to send you some documentation, or would you prefer a quick demo?",
                medium: "Should we do a screen share now, or would you prefer I schedule a dedicated training session?",
                high: "Can we do a quick screen share right now? I can show you exactly how to use this feature in just 10 minutes."
            }
        },
        nudge: {
            title: {
                low: "Feature Help Available",
                medium: "Let's Clarify That Feature",
                high: "We're Here to Help You Succeed"
            },
            message: {
                low: "Need help with a feature? We're here to assist.",
                medium: "Let's make sure you understand every feature completely.",
                high: "Your success with our features is our priority. Let's get you the clarity you need."
            },
            cta: {
                low: "Get feature help",
                medium: "Schedule a feature demo",
                high: "Get instant feature support"
            }
        }
    },

    'ready-upsell': {
        email: {
            subject: {
                low: "Expansion Opportunity",
                medium: "Ready to Take the Next Step? Let's Explore Options",
                high: "Exciting Growth Opportunity - Let's Discuss Your Success"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I can see you're getting great value from our platform.",
                medium: "It's wonderful to see how successfully you've been using our platform - your results are impressive!",
                high: "I'm absolutely thrilled to see the incredible success you've been having! Your growth and achievements with our platform have been truly inspiring to watch."
            },
            acknowledgment: {
                low: "Your success shows you're ready for the next level.",
                medium: "Based on your usage patterns and success metrics, it looks like you might be ready to explore additional capabilities.",
                high: "Your outstanding results tell me that you've not only mastered what you have, but you're also positioned perfectly to take advantage of even more powerful features that could accelerate your success even further."
            },
            valueConnection: "I believe expanding your access could deliver even greater [valueProposition] for [tierDescription] like yours.",
            urgency: {
                low: "When you're ready, I'd like to discuss some additional options that might interest you.",
                medium: "I'd love to schedule a call this week to show you some exciting possibilities for expansion.",
                high: "Given your current momentum, I'd recommend we discuss expansion opportunities immediately so you can capitalize on your success trajectory."
            },
            closing: {
                low: "Let me know if you'd like to explore additional options.\n\nBest regards,",
                medium: "I'm excited to help you achieve even greater success.\n\nWarm regards,",
                high: "I'm personally committed to helping you reach new heights of success.\n\nWith excitement for your continued growth,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I wanted to discuss some expansion opportunities with you.",
                medium: "Hi [Customer], I've been watching your success with our platform and I'm excited to talk about some growth opportunities.",
                high: "Hi [Customer], I had to call you personally because I'm so impressed with your results! Your success has been absolutely outstanding, and I'm excited to talk about how we can help you achieve even more."
            },
            acknowledgment: {
                low: "I can see you're getting strong results from our current solution.",
                medium: "Your success metrics show you're really maximizing the value of what you have, which is fantastic.",
                high: "I'm genuinely excited about the incredible results you've been achieving. You've clearly mastered the platform and you're seeing the kind of success that makes me love what I do."
            },
            valueDiscussion: "Based on your success, I believe you're perfectly positioned to leverage [valueProposition] at an even higher level for [tierDescription] like yours.",
            urgency: {
                low: "I wanted to explore some additional capabilities that might align with your goals.",
                medium: "I think there are some exciting opportunities we should discuss while your momentum is strong.",
                high: "I'm calling today because your current success trajectory is the perfect time to expand - we can help you capitalize on this momentum immediately."
            },
            nextSteps: {
                low: "Would you be interested in learning about some additional features that might benefit you?",
                medium: "I'd love to show you some advanced capabilities. Do you have time for a demo this week?",
                high: "Can we schedule a strategic growth session this week? I have some exciting possibilities to show you that could accelerate your success even further."
            }
        },
        nudge: {
            title: {
                low: "Ready to Expand?",
                medium: "Growth Opportunities Available",
                high: "Accelerate Your Success"
            },
            message: {
                low: "Your success shows you're ready for more advanced features.",
                medium: "Based on your results, you're positioned perfectly for our advanced capabilities.",
                high: "Your outstanding success has unlocked exciting growth opportunities. Let's explore what's possible."
            },
            cta: {
                low: "Explore expansion options",
                medium: "Discover growth opportunities",
                high: "Accelerate your success today"
            }
        }
    },

    'negative-feedback': {
        email: {
            subject: {
                low: "Re: Your Feedback",
                medium: "Thank You for Your Honest Feedback - Let's Make This Right",
                high: "Your Feedback Matters Deeply to Us - I'm Here to Help"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Dear [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "Thank you for sharing your feedback with us.",
                medium: "I want to sincerely thank you for taking the time to share your honest feedback - it takes courage to speak up when things aren't meeting expectations.",
                high: "First, I want to express my heartfelt gratitude for your honesty and for giving us the opportunity to make this right. Your feedback is incredibly valuable, and I can only imagine how frustrating this experience must have been for you."
            },
            acknowledgment: {
                low: "I understand you've had some concerns with your experience.",
                medium: "I completely understand your frustration, and I want you to know that your concerns are completely valid and important to us.",
                high: "I want to acknowledge that we clearly haven't met the standards you rightfully expected from us, and I take full responsibility for ensuring we address every aspect of your concerns. Your experience matters deeply to me personally."
            },
            valueConnection: "You deserve to experience the [valueProposition] that [tierDescription] like yours should expect from us.",
            urgency: {
                low: "I'd like to discuss how we can improve your experience.",
                medium: "I'd like to schedule a call this week to understand your concerns fully and create a plan to address them.",
                high: "I want to address this immediately and personally ensure we not only resolve these issues but exceed your expectations going forward. Can we schedule a priority call today?"
            },
            closing: {
                low: "I'm committed to making this right.\n\nBest regards,",
                medium: "I'm personally committed to turning this experience around for you.\n\nWith sincere regards,",
                high: "I'm personally invested in not just resolving this, but in making sure you become one of our most satisfied customers.\n\nWith my personal commitment to your success,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling regarding the feedback you shared with us.",
                medium: "Hi [Customer], thank you for your honest feedback. I wanted to reach out personally to discuss your concerns.",
                high: "Hi [Customer], I want to personally thank you for your feedback and for giving us the chance to make this right. Your experience is incredibly important to me, and I'm calling because I'm committed to turning this around completely."
            },
            acknowledgment: {
                low: "I understand you've had some issues with your experience.",
                medium: "I completely understand your frustration, and I want you to know that your concerns are absolutely valid.",
                high: "I want to start by acknowledging that we've clearly fallen short of the experience you deserve, and I take that very seriously. Your frustration is completely understandable and justified."
            },
            valueDiscussion: "You should be experiencing [valueProposition] that [tierDescription] like yours deserve, and I'm committed to making sure that happens.",
            urgency: {
                low: "I wanted to understand your concerns better and see how we can improve things.",
                medium: "I'd like to work with you to create a plan that addresses your concerns and gets you the results you're looking for.",
                high: "I'm calling immediately because I want to personally ensure we not only fix these issues today but also put measures in place to prevent this from happening again."
            },
            nextSteps: {
                low: "Can you help me understand what specific areas we need to improve?",
                medium: "I'd like to create an action plan with you. What would you need to see to feel confident in our partnership again?",
                high: "I want to create a comprehensive recovery plan with you right now. What are the most critical issues we need to address immediately?"
            }
        },
        nudge: {
            title: {
                low: "We're Here to Help",
                medium: "Let's Make This Right",
                high: "Your Experience Matters to Us"
            },
            message: {
                low: "Your feedback is important. Let's discuss how we can improve.",
                medium: "We take your concerns seriously and want to make things right.",
                high: "Your feedback is invaluable to us. We're committed to exceeding your expectations."
            },
            cta: {
                low: "Share your concerns",
                medium: "Let's resolve this together",
                high: "Get immediate support"
            }
        }
    },

    'technical-issue': {
        email: {
            subject: {
                low: "Re: Technical Issue",
                medium: "Technical Support - We're Here to Help",
                high: "Priority Technical Support - Let's Resolve This Immediately"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you're experiencing a technical issue.",
                medium: "I completely understand how frustrating technical issues can be, especially when they impact your workflow.",
                high: "I want to sincerely apologize for the technical difficulties you're experiencing. I know how disruptive this must be to your work, and I'm personally committed to getting this resolved as quickly as possible."
            },
            acknowledgment: {
                low: "Technical issues can be disruptive to your work.",
                medium: "I know that when technology doesn't work as expected, it can really impact your productivity and cause stress.",
                high: "I completely understand that this technical issue is not just an inconvenience - it's affecting your ability to do your job effectively, and that's absolutely unacceptable. Your time is valuable, and we need to fix this right away."
            },
            valueConnection: "I want to ensure you can get back to experiencing the [valueProposition] that [tierDescription] like yours depend on.",
            urgency: {
                low: "I'd like to help you resolve this issue when you have time.",
                medium: "I'd like to schedule a troubleshooting session this week to get this resolved quickly.",
                high: "This is my top priority right now. I want to get on a call immediately to diagnose and fix this issue so you can get back to work without any further delays."
            },
            closing: {
                low: "Please let me know if you need any technical assistance.\n\nBest regards,",
                medium: "I'm here to provide whatever technical support you need.\n\nWarm regards,",
                high: "I'm personally committed to resolving this and ensuring it doesn't happen again.\n\nWith urgent attention to your needs,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling about the technical issue you reported.",
                medium: "Hi [Customer], I wanted to personally help you with the technical issue you're experiencing.",
                high: "Hi [Customer], I'm calling immediately because I know this technical issue is impacting your work, and that's completely unacceptable. I'm here to get this fixed right now."
            },
            acknowledgment: {
                low: "I understand you're having some technical difficulties.",
                medium: "I know technical issues can be really frustrating, especially when you're trying to get work done.",
                high: "I want to acknowledge that this technical problem is causing real disruption to your work, and I take full responsibility for getting it resolved immediately."
            },
            valueDiscussion: "Let me get you back to the reliable [valueProposition] that [tierDescription] like yours need to operate effectively.",
            urgency: {
                low: "I'd like to walk through some troubleshooting steps with you.",
                medium: "I want to diagnose this issue quickly so we can get you back up and running.",
                high: "I'm treating this as a priority issue. Let's diagnose and fix this right now so you can get back to work immediately."
            },
            nextSteps: {
                low: "Can you describe what you're experiencing so I can help troubleshoot?",
                medium: "Let me screen share with you so we can diagnose this together. Do you have a few minutes now?",
                high: "I want to screen share with you right now to fix this immediately. Can we start troubleshooting this second?"
            }
        },
        nudge: {
            title: {
                low: "Technical Support Available",
                medium: "Let's Fix This Issue",
                high: "Priority Technical Support"
            },
            message: {
                low: "Experiencing technical difficulties? We're here to help.",
                medium: "Technical issues are frustrating. Let's get this resolved quickly.",
                high: "Technical problems need immediate attention. We're here to fix this right now."
            },
            cta: {
                low: "Get technical support",
                medium: "Resolve issue this week",
                high: "Get immediate technical help"
            }
        }
    },

    'integration-question': {
        email: {
            subject: {
                low: "Re: Integration Question",
                medium: "Integration Support - Let's Get You Connected",
                high: "Priority Integration Support - Seamless Connections Await"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you have questions about integrations.",
                medium: "I completely understand that getting integrations right is crucial for your workflow - it's one of the most important aspects of any platform.",
                high: "Thank you for reaching out about integrations! I know how critical it is to have all your tools working together seamlessly, and I'm excited to help you create the perfect connected workflow."
            },
            acknowledgment: {
                low: "Integration questions are common and important.",
                medium: "Integration setup can sometimes feel complex, but I'm here to make it as smooth as possible for you.",
                high: "I want you to know that asking about integrations shows you're thinking strategically about your workflow, which I absolutely love to see. Let me help you create a seamlessly connected experience."
            },
            valueConnection: "I want to ensure you can fully leverage [valueProposition] through seamless integrations that [tierDescription] like yours find most valuable.",
            urgency: {
                low: "I'd be happy to help you with your integration questions when you're ready.",
                medium: "I'd like to schedule a call this week to walk through your integration options and get you set up.",
                high: "I'd love to jump on a call today to map out your integration strategy and get you connected immediately so you can start seeing the benefits right away."
            },
            closing: {
                low: "Feel free to reach out with any integration questions.\n\nBest regards,",
                medium: "I'm here to make your integrations work perfectly for you.\n\nWarm regards,",
                high: "I'm committed to creating a seamlessly integrated experience for you.\n\nWith dedication to your connected success,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling about your integration questions.",
                medium: "Hi [Customer], I wanted to personally help you with your integration needs.",
                high: "Hi [Customer], I'm excited to help you create the perfect integration setup! I love helping customers connect all their tools for maximum efficiency."
            },
            acknowledgment: {
                low: "I understand you need help with integrations.",
                medium: "I know that getting integrations right is really important for your workflow efficiency.",
                high: "I completely understand that integrations are crucial for your success - when everything works together seamlessly, it's like magic for your productivity."
            },
            valueDiscussion: "Let me show you how our integrations can enhance [valueProposition] for [tierDescription] like yours.",
            urgency: {
                low: "I wanted to walk you through your integration options.",
                medium: "I'd like to help you map out the best integration strategy for your needs.",
                high: "I'm calling today because I want to get your integrations set up immediately so you can start experiencing the full power of a connected workflow."
            },
            nextSteps: {
                low: "What tools are you looking to integrate with?",
                medium: "Should we do a screen share to set up your key integrations this week?",
                high: "Can we do a live integration setup session right now? I can have you connected and running in just 15 minutes."
            }
        },
        nudge: {
            title: {
                low: "Integration Help Available",
                medium: "Let's Connect Your Tools",
                high: "Seamless Integrations Await"
            },
            message: {
                low: "Need help with integrations? We're here to connect your tools.",
                medium: "Let's create seamless connections between all your favorite tools.",
                high: "Your perfect integrated workflow is just one call away. Let's connect everything."
            },
            cta: {
                low: "Get integration help",
                medium: "Set up integrations this week",
                high: "Connect your tools today"
            }
        }
    },

    'performance-concern': {
        email: {
            subject: {
                low: "Re: Performance Question",
                medium: "Performance Optimization - Let's Speed Things Up",
                high: "Priority Performance Support - Maximum Speed Ahead"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you have concerns about performance.",
                medium: "I completely understand your performance concerns - when things run slowly, it can really impact your productivity and experience.",
                high: "Thank you for bringing up your performance concerns! I know how frustrating it can be when things don't run as fast as you need them to, and I'm personally committed to getting you the lightning-fast experience you deserve."
            },
            acknowledgment: {
                low: "Performance is important for your productivity.",
                medium: "I know that performance issues can be really frustrating and can slow down your important work.",
                high: "I want to acknowledge that performance issues aren't just technical problems - they directly impact your ability to be productive and successful, and that's something I take very seriously."
            },
            valueConnection: "You should be experiencing the fast, reliable [valueProposition] that [tierDescription] like yours need to operate at peak efficiency.",
            urgency: {
                low: "I'd like to help optimize your performance when you have time.",
                medium: "I'd like to schedule a performance review this week to identify and resolve any bottlenecks.",
                high: "Performance issues need immediate attention. I want to jump on a call today to diagnose and optimize your setup so you can get back to maximum speed."
            },
            closing: {
                low: "Please let me know if you need any performance assistance.\n\nBest regards,",
                medium: "I'm here to ensure you get the best possible performance.\n\nWarm regards,",
                high: "I'm personally committed to getting you the fastest, most reliable experience possible.\n\nWith dedication to your peak performance,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling about your performance concerns.",
                medium: "Hi [Customer], I wanted to personally address the performance issues you've been experiencing.",
                high: "Hi [Customer], I'm calling immediately because performance issues are never acceptable, and I want to get you running at maximum speed right away."
            },
            acknowledgment: {
                low: "I understand you're experiencing some performance issues.",
                medium: "I know performance problems can be really frustrating when you're trying to get work done efficiently.",
                high: "I want to acknowledge that slow performance is incredibly frustrating and impacts your ability to be productive. That's completely unacceptable, and I'm here to fix it."
            },
            valueDiscussion: "Let me ensure you're getting the fast, reliable [valueProposition] that [tierDescription] like yours need for optimal productivity.",
            urgency: {
                low: "I'd like to review your setup and see how we can improve performance.",
                medium: "I want to do a performance audit to identify and resolve any issues quickly.",
                high: "I'm treating this as a priority. Let's diagnose your performance issues right now and get you running at full speed immediately."
            },
            nextSteps: {
                low: "Can you tell me more about the performance issues you're experiencing?",
                medium: "Should we do a performance review session this week to optimize everything?",
                high: "Can we do a live performance diagnostic right now? I can identify and fix issues in real-time."
            }
        },
        nudge: {
            title: {
                low: "Performance Help Available",
                medium: "Let's Speed Things Up",
                high: "Maximum Performance Awaits"
            },
            message: {
                low: "Experiencing slow performance? We can help optimize your setup.",
                medium: "Performance issues are frustrating. Let's get you running at full speed.",
                high: "You deserve lightning-fast performance. Let's optimize everything right now."
            },
            cta: {
                low: "Get performance help",
                medium: "Optimize performance this week",
                high: "Boost performance today"
            }
        }
    },

    'renewal-discussion': {
        email: {
            subject: {
                low: "Contract Renewal Discussion",
                medium: "Let's Plan Your Renewal - Continued Success Ahead",
                high: "Excited About Your Renewal - Let's Celebrate Your Success"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I wanted to reach out regarding your upcoming renewal.",
                medium: "I hope you've been having a great experience with us! As your renewal approaches, I wanted to personally connect with you.",
                high: "I'm so excited to reach out because your renewal is coming up, and it gives me a perfect opportunity to celebrate all the success you've achieved with us!"
            },
            acknowledgment: {
                low: "Renewal discussions are an important time to review your experience.",
                medium: "I know renewal time is a great opportunity to reflect on what's working well and what we can improve.",
                high: "I want to acknowledge what an incredible journey it's been watching your success grow. Your renewal isn't just a contract discussion - it's a celebration of everything you've accomplished."
            },
            valueConnection: "I want to ensure you continue experiencing the [valueProposition] that [tierDescription] like yours have come to depend on.",
            urgency: {
                low: "When you're ready, I'd like to discuss your renewal options.",
                medium: "I'd love to schedule a renewal planning session this week to discuss your continued success.",
                high: "I'm excited to discuss your renewal immediately because I have some fantastic ideas for how we can make your next year even more successful than this one."
            },
            closing: {
                low: "Please let me know when you'd like to discuss your renewal.\n\nBest regards,",
                medium: "I'm looking forward to planning your continued success together.\n\nWarm regards,",
                high: "I'm personally excited about the amazing things we'll accomplish together in your next term.\n\nWith enthusiasm for your continued success,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling to discuss your upcoming renewal.",
                medium: "Hi [Customer], I wanted to personally connect about your renewal and celebrate your success with us.",
                high: "Hi [Customer], I'm so excited to talk with you about your renewal! This has been such an incredible year watching your success, and I can't wait to discuss what's ahead."
            },
            acknowledgment: {
                low: "I understand renewal time is important for planning your future.",
                medium: "I know renewal discussions are a great time to reflect on your experience and plan for continued growth.",
                high: "I want to start by acknowledging what an amazing year you've had. Your success has been incredible to watch, and your renewal is really a celebration of everything you've achieved."
            },
            valueDiscussion: "Let's discuss how we can continue delivering the [valueProposition] that has made [tierDescription] like yours so successful.",
            urgency: {
                low: "I wanted to discuss your renewal options and answer any questions you might have.",
                medium: "I'd like to create a renewal plan that sets you up for even greater success in the coming year.",
                high: "I'm calling today because I'm genuinely excited about the possibilities for your next year, and I want to make sure we have the perfect plan in place."
            },
            nextSteps: {
                low: "What questions do you have about your renewal options?",
                medium: "Should we schedule a renewal planning session to map out your continued success?",
                high: "Can we schedule a strategic planning session this week? I have some exciting ideas for making your next year even more successful."
            }
        },
        nudge: {
            title: {
                low: "Renewal Time",
                medium: "Let's Plan Your Renewal",
                high: "Celebrate Your Success"
            },
            message: {
                low: "Your renewal is approaching. Let's discuss your options.",
                medium: "Time to plan your continued success. Let's discuss your renewal.",
                high: "Your incredible success deserves celebration. Let's plan an amazing next year."
            },
            cta: {
                low: "Discuss renewal options",
                medium: "Plan your renewal this week",
                high: "Celebrate and renew today"
            }
        }
    },

    'billing-inquiry': {
        email: {
            subject: {
                low: "Re: Billing Question",
                medium: "Billing Support - Let's Clear This Up",
                high: "Priority Billing Support - We're Here to Help"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you have a question about your billing.",
                medium: "I completely understand that billing questions can be concerning - I want to make sure we get this cleared up for you quickly.",
                high: "Thank you for reaching out about your billing question. I know that billing issues can be stressful and confusing, and I'm personally committed to making this as clear and easy as possible for you."
            },
            acknowledgment: {
                low: "Billing questions are important and I'm here to help clarify.",
                medium: "I know that billing transparency is crucial, and I want to make sure you have complete clarity on everything.",
                high: "I want to acknowledge that billing should always be crystal clear and transparent. If there's any confusion, that's on us to fix, and I'm here to make sure you have complete understanding and confidence."
            },
            valueConnection: "I want to ensure you have complete transparency about the [valueProposition] you're receiving as [tierDescription].",
            urgency: {
                low: "I'd be happy to review your billing details when you have time.",
                medium: "I'd like to schedule a call this week to review your billing and answer any questions you have.",
                high: "Billing questions need immediate attention. I want to review your account today and ensure you have complete clarity and confidence in your billing."
            },
            closing: {
                low: "Please let me know if you need any billing assistance.\n\nBest regards,",
                medium: "I'm here to ensure complete billing transparency for you.\n\nWarm regards,",
                high: "I'm personally committed to making sure your billing is completely clear and fair.\n\nWith dedication to your peace of mind,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling about your billing question.",
                medium: "Hi [Customer], I wanted to personally help you with your billing inquiry.",
                high: "Hi [Customer], I'm calling immediately about your billing question because I want to make sure you have complete clarity and confidence in your account."
            },
            acknowledgment: {
                low: "I understand you have questions about your billing.",
                medium: "I know billing questions can be concerning, and I want to make sure we address everything clearly.",
                high: "I want to acknowledge that any billing confusion is frustrating, and I take full responsibility for making sure you have complete transparency and understanding."
            },
            valueDiscussion: "Let me ensure you have complete clarity about the [valueProposition] you're receiving and how it's reflected in your billing.",
            urgency: {
                low: "I'd like to review your billing details and answer any questions you have.",
                medium: "I want to go through your billing with you to ensure everything is clear and accurate.",
                high: "I'm treating this as a priority. Let's review your billing right now and make sure everything is perfectly clear and accurate."
            },
            nextSteps: {
                low: "What specific billing questions can I help clarify for you?",
                medium: "Should we do a detailed billing review to make sure everything is clear?",
                high: "Can we review your billing line by line right now? I want to ensure you have complete confidence in every charge."
            }
        },
        nudge: {
            title: {
                low: "Billing Support Available",
                medium: "Let's Clarify Your Billing",
                high: "Complete Billing Transparency"
            },
            message: {
                low: "Have billing questions? We're here to help clarify everything.",
                medium: "Billing should be crystal clear. Let's review everything together.",
                high: "You deserve complete billing transparency. Let's ensure everything is perfectly clear."
            },
            cta: {
                low: "Get billing help",
                medium: "Clarify billing this week",
                high: "Get billing clarity today"
            }
        }
    },

    'data-migration': {
        email: {
            subject: {
                low: "Data Migration Support",
                medium: "Seamless Data Migration - We're Here to Help",
                high: "Priority Data Migration - Your Data is Safe With Us"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you need help with data migration.",
                medium: "I completely understand that data migration can feel overwhelming - your data is incredibly important, and I want to make this process as smooth as possible.",
                high: "I know that data migration can be one of the most stressful parts of any transition because your data is so valuable and irreplaceable. I want to personally assure you that we'll handle this with the utmost care and expertise."
            },
            acknowledgment: {
                low: "Data migration is an important process that requires careful attention.",
                medium: "I know that moving your data safely and accurately is crucial for your business continuity.",
                high: "I want to acknowledge that your data represents years of hard work and valuable business insights. Moving it safely isn't just a technical task - it's protecting what matters most to your business."
            },
            valueConnection: "I want to ensure your data migration enables you to fully experience [valueProposition] that [tierDescription] like yours depend on.",
            urgency: {
                low: "I'd be happy to help plan your data migration when you're ready.",
                medium: "I'd like to schedule a migration planning session this week to map out the safest, most efficient approach.",
                high: "Data migration requires immediate expert attention. I want to create a comprehensive migration plan today to ensure your data is moved safely and quickly."
            },
            closing: {
                low: "Please let me know when you'd like to discuss your data migration.\n\nBest regards,",
                medium: "I'm here to ensure your data migration is seamless and secure.\n\nWarm regards,",
                high: "I'm personally committed to making your data migration flawless and stress-free.\n\nWith dedication to your data security,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling about your data migration needs.",
                medium: "Hi [Customer], I wanted to personally help you plan your data migration.",
                high: "Hi [Customer], I'm calling because data migration is so critical, and I want to personally ensure we handle your valuable data with the expertise and care it deserves."
            },
            acknowledgment: {
                low: "I understand you need assistance with migrating your data.",
                medium: "I know data migration can feel complex, but I'm here to make it as straightforward as possible.",
                high: "I completely understand that data migration can be stressful because your data is so valuable. I want to assure you that we have extensive experience making these transitions seamless."
            },
            valueDiscussion: "Let me ensure your data migration sets you up to fully leverage [valueProposition] that [tierDescription] like yours need.",
            urgency: {
                low: "I'd like to walk you through our data migration process and timeline.",
                medium: "I want to create a detailed migration plan that ensures your data is moved safely and efficiently.",
                high: "I'm calling today because I want to start your migration planning immediately. The sooner we plan, the smoother and faster your migration will be."
            },
            nextSteps: {
                low: "What type of data are you looking to migrate?",
                medium: "Should we schedule a migration planning session to map out the entire process?",
                high: "Can we do a data assessment right now? I want to create your migration plan today so we can get started immediately."
            }
        },
        nudge: {
            title: {
                low: "Data Migration Help",
                medium: "Seamless Data Migration",
                high: "Expert Data Migration"
            },
            message: {
                low: "Need help migrating your data? We're here to assist.",
                medium: "Your data migration should be seamless. Let's plan it together.",
                high: "Your valuable data deserves expert migration. Let's ensure it's handled perfectly."
            },
            cta: {
                low: "Get migration help",
                medium: "Plan migration this week",
                high: "Start migration planning today"
            }
        }
    },

    'api-documentation': {
        email: {
            subject: {
                low: "API Documentation Help",
                medium: "API Support - Let's Get You Integrated",
                high: "Priority API Support - Seamless Integration Awaits"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you need help with our API documentation.",
                medium: "I completely understand that API documentation can sometimes be complex - I want to make sure you have everything you need to integrate successfully.",
                high: "Thank you for reaching out about our API! I know that working with APIs can sometimes feel overwhelming, and I'm genuinely excited to help you create a seamless integration that will unlock incredible value for your business."
            },
            acknowledgment: {
                low: "API questions are common and I'm here to help clarify.",
                medium: "I know that clear API documentation is crucial for successful integration, and I want to ensure you have everything you need.",
                high: "I want to acknowledge that good API documentation should make integration feel effortless, and if you're having questions, that means we need to provide better support. I'm here to give you that personal guidance."
            },
            valueConnection: "I want to ensure you can fully leverage our API to deliver [valueProposition] that [tierDescription] like yours need for seamless integration.",
            urgency: {
                low: "I'd be happy to help you with API documentation when you have time.",
                medium: "I'd like to schedule an API walkthrough this week to get you integrated successfully.",
                high: "API integration is critical for your success. I want to provide personal API guidance today so you can start building immediately."
            },
            closing: {
                low: "Please let me know if you need any API assistance.\n\nBest regards,",
                medium: "I'm here to make your API integration as smooth as possible.\n\nWarm regards,",
                high: "I'm personally committed to making your API integration seamless and powerful.\n\nWith dedication to your integration success,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling about your API documentation questions.",
                medium: "Hi [Customer], I wanted to personally help you with our API integration.",
                high: "Hi [Customer], I'm excited to help you with our API! I love helping developers create amazing integrations, and I want to make sure you have everything you need."
            },
            acknowledgment: {
                low: "I understand you need help with our API documentation.",
                medium: "I know that API integration can sometimes feel complex, but I'm here to make it straightforward.",
                high: "I completely understand that APIs can feel overwhelming at first, but I want to assure you that our API is designed to be powerful yet easy to use, and I'm here to guide you through it."
            },
            valueDiscussion: "Let me show you how our API can deliver [valueProposition] for [tierDescription] like yours through seamless integration.",
            urgency: {
                low: "I'd like to walk you through our API documentation and answer your questions.",
                medium: "I want to do a live API walkthrough to show you exactly how to integrate successfully.",
                high: "I'm calling today because I want to get you integrated immediately. Let's do a live API demo and get you building right away."
            },
            nextSteps: {
                low: "What specific API functionality are you looking to implement?",
                medium: "Should we do a screen share API walkthrough this week?",
                high: "Can we do a live API demo right now? I can show you exactly how to integrate and get you started immediately."
            }
        },
        nudge: {
            title: {
                low: "API Help Available",
                medium: "Let's Integrate Your API",
                high: "Seamless API Integration"
            },
            message: {
                low: "Need API documentation help? We're here to guide you.",
                medium: "API integration should be seamless. Let's get you connected.",
                high: "Your perfect API integration is just one call away. Let's build something amazing."
            },
            cta: {
                low: "Get API help",
                medium: "Schedule API walkthrough",
                high: "Start API integration today"
            }
        }
    },

    'competitive-concern': {
        email: {
            subject: {
                low: "Re: Competitive Comparison",
                medium: "Let's Discuss Your Options - We're Confident in Our Value",
                high: "Competitive Analysis - Why We're the Right Choice for You"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you're evaluating different options.",
                medium: "I completely understand that you want to make sure you're choosing the best solution - that's exactly what any smart business leader should do.",
                high: "I really appreciate that you're doing your due diligence in evaluating all your options. It shows you care deeply about making the right decision for your business, and I respect that thorough approach."
            },
            acknowledgment: {
                low: "Comparing solutions is an important part of your decision process.",
                medium: "I know that competitive evaluations can feel overwhelming with so many factors to consider.",
                high: "I want to acknowledge that choosing between competitive solutions is one of the most important decisions you'll make, and I'm honored that you're considering us as part of that evaluation."
            },
            valueConnection: "I'd love to show you exactly how we deliver [valueProposition] that [tierDescription] like yours find superior to other options.",
            urgency: {
                low: "When you're ready, I'd be happy to discuss how we compare to other solutions.",
                medium: "I'd like to schedule a competitive comparison session this week to show you our unique advantages.",
                high: "I'm confident in our competitive advantages and would love to demonstrate them immediately. Can we schedule a comparison call today?"
            },
            closing: {
                low: "Please let me know if you'd like to discuss our competitive advantages.\n\nBest regards,",
                medium: "I'm confident you'll see why we're the best choice for your needs.\n\nWarm regards,",
                high: "I'm excited to show you why so many customers choose us over the competition.\n\nWith confidence in our superior value,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I understand you're evaluating competitive options.",
                medium: "Hi [Customer], I wanted to personally discuss how we compare to other solutions you're considering.",
                high: "Hi [Customer], I'm excited to talk with you about your competitive evaluation! I'm confident that when you see our unique advantages, you'll understand why so many customers choose us."
            },
            acknowledgment: {
                low: "I understand you want to make sure you're choosing the best solution.",
                medium: "I completely respect that you're doing thorough competitive research - that's exactly what smart buyers do.",
                high: "I want to acknowledge that you're being incredibly thorough in your evaluation, which I absolutely respect. It shows you're committed to making the best decision for your business."
            },
            valueDiscussion: "Let me show you exactly how we deliver superior [valueProposition] compared to other options for [tierDescription] like yours.",
            urgency: {
                low: "I'd like to walk you through our competitive advantages.",
                medium: "I want to do a side-by-side comparison to show you why we're the best choice.",
                high: "I'm calling today because I'm confident in our competitive advantages, and I want to demonstrate them immediately so you can make an informed decision."
            },
            nextSteps: {
                low: "What specific competitors are you evaluating?",
                medium: "Should we do a detailed competitive comparison this week?",
                high: "Can we do a live competitive demo right now? I can show you exactly why we're superior to any alternative."
            }
        },
        nudge: {
            title: {
                low: "Competitive Comparison",
                medium: "Why We're Different",
                high: "We're Confidently Superior"
            },
            message: {
                low: "Evaluating competitors? Let's show you our advantages.",
                medium: "We're confident in our competitive advantages. Let's compare.",
                high: "We're the superior choice. Let's prove it with a side-by-side comparison."
            },
            cta: {
                low: "Compare solutions",
                medium: "See our advantages this week",
                high: "Discover our superiority today"
            }
        }
    },

    'compliance-requirement': {
        email: {
            subject: {
                low: "Compliance Support Available",
                medium: "Compliance Requirements - We've Got You Covered",
                high: "Priority Compliance Support - Full Regulatory Confidence"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you have compliance requirements to meet.",
                medium: "I completely understand how important compliance is for your business - regulatory requirements can be complex and stressful to navigate.",
                high: "Thank you for reaching out about compliance! I know that regulatory requirements can feel overwhelming and that compliance isn't just a checkbox - it's critical for your business security and reputation."
            },
            acknowledgment: {
                low: "Compliance requirements are important and we're here to help.",
                medium: "I know that meeting compliance standards is crucial for your business operations and peace of mind.",
                high: "I want to acknowledge that compliance isn't just about meeting requirements - it's about protecting your business, your customers, and your reputation. We take that responsibility very seriously."
            },
            valueConnection: "I want to ensure you have complete confidence in how we support [valueProposition] while meeting all compliance requirements that [tierDescription] like yours need.",
            urgency: {
                low: "I'd be happy to discuss our compliance capabilities when you're ready.",
                medium: "I'd like to schedule a compliance review this week to ensure you have everything you need.",
                high: "Compliance requirements need immediate attention. I want to provide a comprehensive compliance overview today so you have complete confidence and documentation."
            },
            closing: {
                low: "Please let me know if you need any compliance assistance.\n\nBest regards,",
                medium: "I'm here to ensure you have complete compliance confidence.\n\nWarm regards,",
                high: "I'm personally committed to ensuring your complete compliance success and peace of mind.\n\nWith dedication to your regulatory confidence,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling about your compliance requirements.",
                medium: "Hi [Customer], I wanted to personally address your compliance needs.",
                high: "Hi [Customer], I'm calling because compliance is so critical, and I want to personally ensure you have complete confidence in our regulatory capabilities."
            },
            acknowledgment: {
                low: "I understand you need to ensure we meet your compliance requirements.",
                medium: "I know that compliance is crucial for your business, and I want to make sure you have complete confidence.",
                high: "I completely understand that compliance isn't optional - it's essential for your business security and reputation, and I want to give you absolute confidence in our capabilities."
            },
            valueDiscussion: "Let me show you exactly how we ensure [valueProposition] while maintaining the highest compliance standards that [tierDescription] like yours require.",
            urgency: {
                low: "I'd like to review our compliance capabilities and documentation with you.",
                medium: "I want to do a comprehensive compliance review to address all your requirements.",
                high: "I'm calling today because compliance needs immediate attention. Let's review all our certifications and capabilities right now."
            },
            nextSteps: {
                low: "What specific compliance requirements do you need to meet?",
                medium: "Should we schedule a detailed compliance review this week?",
                high: "Can we do a complete compliance audit right now? I can provide all documentation and certifications immediately."
            }
        },
        nudge: {
            title: {
                low: "Compliance Support",
                medium: "We Meet All Requirements",
                high: "Complete Compliance Confidence"
            },
            message: {
                low: "Need compliance support? We meet all major regulatory requirements.",
                medium: "Compliance is critical. We have all certifications and documentation you need.",
                high: "Your compliance requirements are fully covered. Let's provide complete documentation."
            },
            cta: {
                low: "Review compliance",
                medium: "Get compliance documentation",
                high: "Ensure compliance today"
            }
        }
    },

    'training-request': {
        email: {
            subject: {
                low: "Training Support Available",
                medium: "Comprehensive Training - Let's Maximize Your Success",
                high: "Priority Training Support - Unlock Your Full Potential"
            },
            greeting: {
                low: "Hi [Customer],",
                medium: "Hello [Customer],",
                high: "Dear [Customer],"
            },
            empathy: {
                low: "I understand you're looking for training support.",
                medium: "I'm excited that you're interested in training! It shows you're committed to getting the maximum value from your investment.",
                high: "I'm absolutely thrilled that you're interested in training! It shows you're serious about success, and I love working with customers who want to unlock their full potential."
            },
            acknowledgment: {
                low: "Training is important for getting the most value from our platform.",
                medium: "I know that proper training is crucial for maximizing your results and ensuring your team feels confident.",
                high: "I want to acknowledge that investing in training shows real leadership and commitment to your team's success. Training isn't just about learning features - it's about transforming how you work."
            },
            valueConnection: "I want to ensure your training enables you to fully realize [valueProposition] that [tierDescription] like yours achieve through expert knowledge.",
            urgency: {
                low: "I'd be happy to discuss our training options when you're ready.",
                medium: "I'd like to schedule a training consultation this week to design the perfect program for your needs.",
                high: "Training is most effective when it's timely. I want to design a comprehensive training program today so your team can start seeing results immediately."
            },
            closing: {
                low: "Please let me know what training support you need.\n\nBest regards,",
                medium: "I'm excited to help design the perfect training program for your success.\n\nWarm regards,",
                high: "I'm personally committed to creating a training experience that transforms your team's capabilities.\n\nWith dedication to your training success,"
            }
        },
        call: {
            opening: {
                low: "Hi [Customer], I'm calling about your training request.",
                medium: "Hi [Customer], I'm excited to help design a training program for your team.",
                high: "Hi [Customer], I'm so excited about your training request! I love helping teams unlock their full potential, and I can't wait to design something amazing for you."
            },
            acknowledgment: {
                low: "I understand you're looking for training support for your team.",
                medium: "I know that investing in training shows you're committed to your team's success, which I absolutely love to see.",
                high: "I want to acknowledge that requesting training shows incredible leadership and commitment to your team's growth. That's exactly the kind of forward-thinking approach that leads to amazing results."
            },
            valueDiscussion: "Let me design a training program that ensures your team can fully leverage [valueProposition] that [tierDescription] like yours achieve through expert knowledge.",
            urgency: {
                low: "I'd like to understand your training needs and design an appropriate program.",
                medium: "I want to create a customized training plan that fits your team's specific needs and schedule.",
                high: "I'm calling today because I want to design your training program immediately. The sooner we start, the faster your team will see transformational results."
            },
            nextSteps: {
                low: "What specific areas would you like training on?",
                medium: "Should we design a comprehensive training curriculum this week?",
                high: "Can we design your complete training program right now? I want to get your team started on their success journey immediately."
            }
        },
        nudge: {
            title: {
                low: "Training Available",
                medium: "Unlock Your Potential",
                high: "Transform Your Team"
            },
            message: {
                low: "Need training support? We offer comprehensive programs.",
                medium: "Training unlocks your full potential. Let's design the perfect program.",
                high: "Your team's transformation awaits. Let's create an amazing training experience."
            },
            cta: {
                low: "Request training",
                medium: "Design training program",
                high: "Transform your team today"
            }
        }
    }
};

// Enhanced Value focus templates (expanded to match enhancedValueFocus)
const valueTemplates = {
    // Financial
    roi: {
        smb: "cost savings and increased efficiency",
        'mid-market': "measurable ROI and operational improvements",
        enterprise: "strategic value and enterprise-scale cost optimization"
    },
    costOptimization: {
        smb: "reduced operational costs and streamlined expenses",
        'mid-market': "comprehensive cost optimization and budget efficiency",
        enterprise: "enterprise-wide cost reduction and financial optimization"
    },
    revenueGrowth: {
        smb: "increased revenue and business growth",
        'mid-market': "accelerated revenue growth and market expansion",
        enterprise: "strategic revenue optimization and market leadership"
    },

    // Operational
    efficiency: {
        smb: "streamlined operations and improved productivity",
        'mid-market': "operational excellence and process optimization",
        enterprise: "enterprise-scale efficiency and operational transformation"
    },
    automation: {
        smb: "automated workflows and reduced manual work",
        'mid-market': "intelligent automation and process digitization",
        enterprise: "enterprise automation and AI-driven optimization"
    },
    scalability: {
        smb: "scalable growth without proportional cost increases",
        'mid-market': "scalable infrastructure and sustainable growth",
        enterprise: "enterprise scalability and unlimited growth potential"
    },

    // Experience
    satisfaction: {
        smb: "improved customer satisfaction and loyalty",
        'mid-market': "enhanced customer experience and satisfaction scores",
        enterprise: "enterprise-grade customer experience and satisfaction excellence"
    },
    retention: {
        smb: "stronger customer relationships and retention",
        'mid-market': "strategic customer retention and loyalty programs",
        enterprise: "enterprise customer retention and lifetime value optimization"
    },
    advocacy: {
        smb: "customer advocacy and positive word-of-mouth",
        'mid-market': "customer advocacy programs and brand ambassadors",
        enterprise: "strategic customer advocacy and market influence"
    },

    // Technical
    integrations: {
        smb: "seamless integrations with your existing tools",
        'mid-market': "robust integration capabilities and workflow optimization",
        enterprise: "enterprise-grade integrations and system architecture"
    },
    security: {
        smb: "secure operations and data protection",
        'mid-market': "comprehensive security and compliance management",
        enterprise: "enterprise security and regulatory compliance excellence"
    },
    performance: {
        smb: "reliable performance and system uptime",
        'mid-market': "optimized performance and scalable infrastructure",
        enterprise: "enterprise performance optimization and reliability assurance"
    },

    // Strategic
    competitiveAdvantage: {
        smb: "competitive differentiation and market positioning",
        'mid-market': "strategic competitive advantage and market leadership",
        enterprise: "enterprise competitive dominance and market innovation"
    },
    marketPosition: {
        smb: "stronger market presence and brand recognition",
        'mid-market': "strategic market positioning and industry leadership",
        enterprise: "enterprise market dominance and industry transformation"
    },
    innovation: {
        smb: "innovative solutions and future-ready technology",
        'mid-market': "strategic innovation and technology leadership",
        enterprise: "enterprise innovation and industry disruption"
    },

    // Support
    support: {
        smb: "dedicated support and guidance",
        'mid-market': "comprehensive success partnership",
        enterprise: "white-glove support and strategic consultation"
    },
    training: {
        smb: "comprehensive training and skill development",
        'mid-market': "strategic training programs and team enablement",
        enterprise: "enterprise training excellence and organizational transformation"
    },
    onboarding: {
        smb: "smooth onboarding and quick time-to-value",
        'mid-market': "strategic onboarding and accelerated adoption",
        enterprise: "enterprise onboarding excellence and organizational alignment"
    },

    // Legacy support for backward compatibility
    simplicity: {
        smb: "user-friendly solutions that just work",
        'mid-market': "streamlined processes and reduced complexity",
        enterprise: "enterprise-grade simplicity and ease of adoption"
    }
};

// Enhanced Classes

// ChatGPT Pro Integration - Updated for GPT-4o
class ChatGPTProIntegration {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.openai.com/v1/chat/completions';
        this.model = 'gpt-4o';
    }
    
    async enhanceContent(content, context) {
        const prompt = this.buildEnhancementPrompt(content, context);

        try {
            const response = await fetch(this.baseUrl, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: [
                        {
                            role: 'system',
                            content: 'You are an expert customer success professional. Enhance the provided content to be more empathetic, professional, and effective while maintaining the original tone and structure.'
                        },
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    temperature: 0.7,
                    max_tokens: 1500,
                    top_p: 1,
                    frequency_penalty: 0,
                    presence_penalty: 0
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`API Error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
            }

            const data = await response.json();

            if (!data.choices || !data.choices[0] || !data.choices[0].message) {
                throw new Error('Invalid response format from OpenAI API');
            }

            return data.choices[0].message.content;
        } catch (error) {
            console.error('AI Enhancement Error:', error);
            throw error; // Re-throw to allow proper error handling
        }
    }
    
    buildEnhancementPrompt(content, context) {
        return `
Enhance the following customer success content:

Original Content:
${content}

Context:
- Scenario: ${context.scenario}
- Empathy Level: ${context.empathy}/10
- Urgency Level: ${context.urgency}/10
- Customer Segment: ${context.csTier}
- Value Focus: ${context.values.join(', ')}

Requirements:
1. Maintain the original tone and empathy level
2. Improve clarity and professionalism
3. Add specific value propositions where appropriate
4. Ensure actionable next steps
5. Keep the same structure and format

Enhanced version:
        `.trim();
    }
    
    async generateVariations(content, count = 3) {
        const variations = [];
        
        for (let i = 0; i < count; i++) {
            const variation = await this.enhanceContent(content, {
                variation: i + 1,
                style: ['direct', 'conversational', 'professional'][i]
            });
            variations.push(variation);
        }
        
        return variations;
    }
}

// Google Drive Integration
class GoogleDriveExporter {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.clientId = 'your-client-id.apps.googleusercontent.com';
        this.scope = 'https://www.googleapis.com/auth/drive.file';
    }
    
    async authenticate() {
        return new Promise((resolve, reject) => {
            if (typeof gapi === 'undefined') {
                reject(new Error('Google API not loaded'));
                return;
            }
            
            gapi.load('auth2', () => {
                gapi.auth2.init({
                    client_id: this.clientId,
                    scope: this.scope
                }).then(auth2 => {
                    auth2.signIn().then(resolve).catch(reject);
                });
            });
        });
    }
    
    async uploadFile(content, filename, mimeType) {
        try {
            const file = new Blob([content], { type: mimeType });
            const metadata = {
                name: filename,
                mimeType: mimeType
            };
            
            const form = new FormData();
            form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
            form.append('file', file);
            
            const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${gapi.auth.getToken().access_token}`
                },
                body: form
            });
            
            return response.json();
        } catch (error) {
            console.error('Google Drive Upload Error:', error);
            throw error;
        }
    }
}

// AWS S3 Integration
class S3Exporter {
    constructor(accessKeyId, secretAccessKey, region, bucket) {
        this.accessKeyId = accessKeyId;
        this.secretAccessKey = secretAccessKey;
        this.region = region;
        this.bucket = bucket;
    }
    
    async uploadFile(content, filename, contentType) {
        try {
            if (typeof AWS === 'undefined') {
                throw new Error('AWS SDK not loaded');
            }
            
            const s3 = new AWS.S3({
                accessKeyId: this.accessKeyId,
                secretAccessKey: this.secretAccessKey,
                region: this.region
            });
            
            const params = {
                Bucket: this.bucket,
                Key: `playbooks/${filename}`,
                Body: content,
                ContentType: contentType,
                Metadata: {
                    'generated-by': 'empathy-playbook-generator',
                    'generated-date': new Date().toISOString()
                }
            };
            
            return s3.upload(params).promise();
        } catch (error) {
            console.error('S3 Upload Error:', error);
            throw error;
        }
    }
}

// Google Calendar Integration
class GoogleCalendarIntegration {
    constructor() {
        this.calendarId = 'primary';
        this.apiKey = 'your-google-calendar-api-key';
    }
    
    async createCalendarEvent(playbookData) {
        try {
            const event = {
                summary: `Customer Success: ${playbookData.scenario}`,
                description: this.formatPlaybookForCalendar(playbookData),
                start: {
                    dateTime: new Date().toISOString(),
                    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
                },
                end: {
                    dateTime: new Date(Date.now() + 30 * 60000).toISOString(),
                    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
                },
                reminders: {
                    useDefault: false,
                    overrides: [
                        { method: 'email', minutes: 24 * 60 },
                        { method: 'popup', minutes: 10 }
                    ]
                }
            };
            
            const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${this.calendarId}/events`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.getAccessToken()}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(event)
            });
            
            return response.json();
        } catch (error) {
            console.error('Google Calendar Error:', error);
            throw error;
        }
    }
    
    formatPlaybookForCalendar(playbookData) {
        return `
🎯 Customer Success Playbook

Scenario: ${playbookData.scenario}
Empathy Level: ${playbookData.empathy}/10
Urgency Level: ${playbookData.urgency}/10
Customer Segment: ${playbookData.csTier}

Key Points:
${playbookData.emailContent}

Next Steps:
- Review generated content
- Customize for specific customer
- Schedule follow-up actions
        `.trim();
    }
    
    getAccessToken() {
        return localStorage.getItem('google_access_token');
    }
}

// Data Portability System
class DataPortability {
    exportCompleteData() {
        return {
            version: '2.0.0',
            exportDate: new Date().toISOString(),
            appState: appState,
            customScenarios: this.getCustomScenarios(),
            userPreferences: this.getUserPreferences(),
            generatedPlaybooks: this.getGeneratedPlaybooks(),
            templates: this.getCustomTemplates()
        };
    }
    
    importCompleteData(data) {
        if (!this.validateImportData(data)) {
            throw new Error('Invalid import data format');
        }
        
        this.restoreAppState(data.appState);
        this.restoreCustomScenarios(data.customScenarios);
        this.restoreUserPreferences(data.userPreferences);
        this.restoreGeneratedPlaybooks(data.generatedPlaybooks);
        this.restoreCustomTemplates(data.templates);
        
        return true;
    }
    
    validateImportData(data) {
        const requiredFields = ['version', 'exportDate', 'appState'];
        return requiredFields.every(field => data.hasOwnProperty(field));
    }
    
    getCustomScenarios() {
        return JSON.parse(localStorage.getItem('customScenarios') || '[]');
    }
    
    getUserPreferences() {
        return JSON.parse(localStorage.getItem('userPreferences') || '{}');
    }
    
    getGeneratedPlaybooks() {
        return JSON.parse(localStorage.getItem('generatedPlaybooks') || '[]');
    }
    
    getCustomTemplates() {
        return JSON.parse(localStorage.getItem('customTemplates') || '{}');
    }
    
    restoreAppState(state) {
        Object.assign(appState, state);
        updateState();
    }
    
    restoreCustomScenarios(scenarios) {
        localStorage.setItem('customScenarios', JSON.stringify(scenarios));
        loadCustomScenarios();
    }
    
    restoreUserPreferences(preferences) {
        localStorage.setItem('userPreferences', JSON.stringify(preferences));
    }
    
    restoreGeneratedPlaybooks(playbooks) {
        localStorage.setItem('generatedPlaybooks', JSON.stringify(playbooks));
    }
    
    restoreCustomTemplates(templates) {
        localStorage.setItem('customTemplates', JSON.stringify(templates));
    }
}

// Enhanced Utility Functions

// CSV Export Function
function exportToCSV(data, filename) {
    const csvContent = convertToCSV(data);
    downloadTextAsFile(csvContent, filename, 'CSV exported successfully!');
}

function convertToCSV(data) {
    if (Array.isArray(data)) {
        if (data.length === 0) return '';
        
        const headers = Object.keys(data[0]);
        const csvRows = [headers.join(',')];
        
        for (const row of data) {
            const values = headers.map(header => {
                const value = row[header];
                return `"${String(value).replace(/"/g, '""')}"`;
            });
            csvRows.push(values.join(','));
        }
        
        return csvRows.join('\n');
    }
    
    // For single object
    const headers = Object.keys(data);
    const values = headers.map(header => {
        const value = data[header];
        return `"${String(value).replace(/"/g, '""')}"`;
    });
    
    return [headers.join(','), values.join(',')].join('\n');
}

// Enhanced Focus Type Management
function initializeEnhancedFocusTypes() {
    const focusOptions = document.getElementById('focusOptions');
    if (!focusOptions) return;
    
    // Show financial category by default
    showFocusCategory('financial');
    
    // Add event listeners to category tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;
            showFocusCategory(category);
            
            // Update active tab
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
}

function showFocusCategory(category) {
    const focusOptions = document.getElementById('focusOptions');
    if (!focusOptions) return;
    
    const categoryData = enhancedValueFocus[category];
    if (!categoryData) return;
    
    focusOptions.innerHTML = '';
    
    Object.entries(categoryData).forEach(([key, value]) => {
        const option = document.createElement('div');
        option.className = 'focus-option';
        option.dataset.value = key;
        option.innerHTML = `
            <span class="icon">${value.icon}</span>
            <div>
                <div class="focus-label">${value.label}</div>
                <div class="focus-description">${value.description}</div>
            </div>
        `;
        
        option.addEventListener('click', () => {
            toggleFocusOption(option, key);
        });
        
        focusOptions.appendChild(option);
    });
}

function toggleFocusOption(option, value) {
    const isSelected = option.classList.contains('selected');
    
    if (isSelected) {
        option.classList.remove('selected');
        const index = appState.values.indexOf(value);
        if (index > -1) {
            appState.values.splice(index, 1);
        }
    } else {
        option.classList.add('selected');
        if (!appState.values.includes(value)) {
            appState.values.push(value);
        }
    }
    
    updateState();
}

// Enhanced Export Functions
async function exportToGoogleDrive(content, filename, mimeType) {
    try {
        const driveExporter = new GoogleDriveExporter();
        await driveExporter.authenticate();
        const result = await driveExporter.uploadFile(content, filename, mimeType);
        showNotification('File uploaded to Google Drive successfully!');
        return result;
    } catch (error) {
        console.error('Google Drive Export Error:', error);
        showNotification('Failed to upload to Google Drive. Please check your settings.', 'error');
    }
}

async function exportToS3(content, filename, contentType) {
    try {
        const settings = getUserSettings();
        const s3Exporter = new S3Exporter(
            settings.awsAccessKey,
            settings.awsSecretKey,
            settings.awsRegion || 'us-east-1',
            settings.s3Bucket
        );
        
        const result = await s3Exporter.uploadFile(content, filename, contentType);
        showNotification('File uploaded to S3 successfully!');
        return result;
    } catch (error) {
        console.error('S3 Export Error:', error);
        showNotification('Failed to upload to S3. Please check your settings.', 'error');
    }
}

async function addToGoogleCalendar(playbookData) {
    try {
        const calendarIntegration = new GoogleCalendarIntegration();
        const result = await calendarIntegration.createCalendarEvent(playbookData);
        showNotification('Event added to Google Calendar successfully!');
        return result;
    } catch (error) {
        console.error('Google Calendar Error:', error);
        showNotification('Failed to add to Google Calendar. Please check your settings.', 'error');
    }
}

// AI Enhancement Functions - Updated for GPT-4o
async function enhanceWithAI(content, context) {
    const apiKey = localStorage.getItem('openai_api_key');
    if (!apiKey) {
        showNotification('Please provide an OpenAI API key in settings.', 'warning');
        return content;
    }

    try {
        showNotification('Enhancing content with GPT-4o...', 'info');
        const aiIntegration = new ChatGPTProIntegration(apiKey);
        const enhancedContent = await aiIntegration.enhanceContent(content, context);
        showNotification('Content enhanced with GPT-4o successfully!', 'success');
        return enhancedContent;
    } catch (error) {
        console.error('AI Enhancement Error:', error);
        let errorMessage = 'Failed to enhance content with AI.';

        if (error.message.includes('401')) {
            errorMessage = 'Invalid API key. Please check your OpenAI API key.';
        } else if (error.message.includes('429')) {
            errorMessage = 'Rate limit exceeded. Please try again later.';
        } else if (error.message.includes('insufficient_quota')) {
            errorMessage = 'Insufficient quota. Please check your OpenAI account.';
        } else if (error.message.includes('model_not_found')) {
            errorMessage = 'GPT-4o model not available. Please check your API access.';
        }

        showNotification(errorMessage, 'error');
        return content;
    }
}

// Settings Management
function getUserSettings() {
    return JSON.parse(localStorage.getItem('userSettings') || '{}');
}

function saveUserSettings(settings) {
    localStorage.setItem('userSettings', JSON.stringify(settings));
}

// Custom Scenario Management
function loadCustomScenarios() {
    const customScenarios = JSON.parse(localStorage.getItem('customScenarios') || '[]');
    const customGroup = document.getElementById('customScenariosGroup');
    
    if (customGroup) {
        customGroup.innerHTML = '';
        
        customScenarios.forEach(scenario => {
            const option = document.createElement('option');
            option.value = `custom-${scenario.id}`;
            option.textContent = scenario.name;
            customGroup.appendChild(option);
        });
    }
}

function saveCustomScenario(scenarioData) {
    const customScenarios = JSON.parse(localStorage.getItem('customScenarios') || '[]');
    const newScenario = {
        id: Date.now().toString(),
        ...scenarioData,
        createdAt: new Date().toISOString()
    };
    
    customScenarios.push(newScenario);
    localStorage.setItem('customScenarios', JSON.stringify(customScenarios));
    
    // Add to templates
    templates[`custom-${newScenario.id}`] = {
        email: { content: scenarioData.emailTemplate },
        call: { content: scenarioData.callTemplate },
        nudge: { content: scenarioData.nudgeTemplate }
    };
    
    loadCustomScenarios();
    showNotification('Custom scenario saved successfully!');
}

// Modal Management
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('show');
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        modal.classList.add('hidden');
    }
}

// Enhanced Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--error-color)' : 'var(--warning-color)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Enhanced Event Handlers
function setupEnhancedEventListeners() {
    // Setup core functionality first
    setupCoreEventListeners();

    // Quick action buttons
    document.querySelectorAll('.quick-action-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const action = e.currentTarget.dataset.action;
            handleQuickAction(action);
        });
    });
    
    // AI enhancement buttons
    document.querySelectorAll('[id^="enhance"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mode = e.currentTarget.id.replace('enhance', '').toLowerCase();
            handleAIEnhancement(mode);
        });
    });
    
    // Export buttons
    document.querySelectorAll('[id^="uploadTo"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const service = e.currentTarget.id.replace('uploadTo', '').toLowerCase();
            handleCloudUpload(service);
        });
    });
    
    // Calendar button
    const addToCalendarBtn = document.getElementById('addToCalendar');
    if (addToCalendarBtn) {
        addToCalendarBtn.addEventListener('click', () => {
            handleAddToCalendar();
        });
    }
    
    // Settings button
    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            showModal('settingsModal');
        });
    }
    
    // Import button
    const importBtn = document.getElementById('importBtn');
    if (importBtn) {
        importBtn.addEventListener('click', () => {
            handleDataImport();
        });
    }
    
    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.currentTarget.closest('.modal');
            if (modal) {
                hideModal(modal.id);
            }
        });
    });
    
    // AI enhance button
    const aiEnhanceBtn = document.getElementById('aiEnhanceBtn');
    if (aiEnhanceBtn) {
        aiEnhanceBtn.addEventListener('click', () => {
            showModal('aiEnhanceModal');
        });
    }
    
    // Save scenario button
    const saveScenarioBtn = document.getElementById('saveScenario');
    if (saveScenarioBtn) {
        saveScenarioBtn.addEventListener('click', () => {
            handleSaveScenario();
        });
    }
    
    // Save settings button
    const saveSettingsBtn = document.getElementById('saveSettings');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', () => {
            handleSaveSettings();
        });
    }
    
    // Enhance content button
    const enhanceContentBtn = document.getElementById('enhanceContent');
    if (enhanceContentBtn) {
        enhanceContentBtn.addEventListener('click', () => {
            handleEnhanceContent();
        });
    }
    
    // Copy buttons
    document.querySelectorAll('[id^="copy"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mode = e.currentTarget.id.replace('copy', '').toLowerCase();
            handleCopy(mode);
        });
    });
    
    // Download buttons
    document.querySelectorAll('[id^="download"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mode = e.currentTarget.id.replace('download', '').toLowerCase();
            handleDownload(mode);
        });
    });
    
    // Export to CSV button
    const exportToCSVBtn = document.getElementById('exportToCSV');
    if (exportToCSVBtn) {
        exportToCSVBtn.addEventListener('click', () => {
            handleExportToCSV();
        });
    }
    
    // Upload to S3 button
    const uploadToS3Btn = document.getElementById('uploadToS3');
    if (uploadToS3Btn) {
        uploadToS3Btn.addEventListener('click', () => {
            handleUploadToS3();
        });
    }
    
    // Success Plan Mode Toggle
    const successPlanOptions = document.querySelectorAll('.success-plan-options');
    const customerOutcomeSelect = document.getElementById('customerOutcome');
    const planDurationSelect = document.getElementById('planDuration');
    const communicationFrequencySelect = document.getElementById('communicationFrequency');
    
    if (customerOutcomeSelect) {
        customerOutcomeSelect.addEventListener('change', (e) => {
            appState.customerOutcome = e.target.value;
            if (appState.customerOutcome) {
                successPlanOptions.forEach(option => option.classList.remove('hidden'));
            } else {
                successPlanOptions.forEach(option => option.classList.add('hidden'));
            }
        });
    }
    
    if (planDurationSelect) {
        planDurationSelect.addEventListener('change', (e) => {
            appState.planDuration = parseInt(e.target.value);
        });
    }
    
    if (communicationFrequencySelect) {
        communicationFrequencySelect.addEventListener('change', (e) => {
            appState.communicationFrequency = e.target.value;
        });
    }
    
    // Output Mode Tabs
    const outputTabs = document.querySelectorAll('.tab-btn');
    outputTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const mode = e.target.dataset.mode;
            switchOutputMode(mode);
        });
    });
    
    // Generate Button
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            if (appState.customerOutcome) {
                generateSuccessPlan();
            } else {
                generateResponse();
            }
        });
    }
    
    // Copy Plan Button
    const copyPlanBtn = document.getElementById('copyPlan');
    if (copyPlanBtn) {
        copyPlanBtn.addEventListener('click', () => {
            copySuccessPlan();
        });
    }
    
    // Download Plan Button
    const downloadPlanBtn = document.getElementById('downloadPlan');
    if (downloadPlanBtn) {
        downloadPlanBtn.addEventListener('click', () => {
            downloadSuccessPlan();
        });
    }
    
    // Preview Timeline Button
    const previewTimelineBtn = document.getElementById('previewTimeline');
    if (previewTimelineBtn) {
        previewTimelineBtn.addEventListener('click', () => {
            previewTimeline();
        });
    }
    
    // Slider event listeners
    const empathySlider = document.getElementById('empathy');
    const urgencySlider = document.getElementById('urgency');
    
    if (empathySlider) {
        empathySlider.addEventListener('input', () => {
            updateSliderValues();
            updateState();
        });
    }
    
    if (urgencySlider) {
        urgencySlider.addEventListener('input', () => {
            updateSliderValues();
            updateState();
        });
    }
    
    // Form element event listeners
    const csTierSelect = document.getElementById('csTier');
    const scenarioSelect = document.getElementById('scenario');
    
    if (csTierSelect) {
        csTierSelect.addEventListener('change', () => {
            updateState();
        });
    }
    
    if (scenarioSelect) {
        scenarioSelect.addEventListener('change', () => {
            updateState();
        });
    }
    
    // Response tab buttons
    const responseTabButtons = document.querySelectorAll('.response-tab-btn');
    responseTabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all buttons
            responseTabButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            e.target.classList.add('active');
            
            // Hide all response sections
            document.querySelectorAll('.response-section').forEach(section => {
                section.classList.add('hidden');
            });
            
            // Show selected response section
            const responseType = e.target.dataset.response;
            const targetSection = document.getElementById(`${responseType}-section`);
            if (targetSection) {
                targetSection.classList.remove('hidden');
            }
        });
    });
    
    // Reset button
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            resetAll();
        });
    }
    
    // Export all button
    const exportAllBtn = document.getElementById('exportAllBtn');
    if (exportAllBtn) {
        exportAllBtn.addEventListener('click', () => {
            exportAll();
        });
    }
    
    // Import button (already handled above)
    
    // Settings button (already handled above)
}

// Core Event Listeners Setup
function setupCoreEventListeners() {
    // Generate button
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            if (appState.mode === 'sequence') {
                generateSuccessPlan();
            } else {
                generateResponse();
            }
        });
    }

    // Scenario selector
    const scenarioSelect = document.getElementById('scenario');
    if (scenarioSelect) {
        scenarioSelect.addEventListener('change', (e) => {
            appState.scenario = e.target.value;
            updateState();
        });
    }

    // Empathy slider
    const empathySlider = document.getElementById('empathy');
    if (empathySlider) {
        empathySlider.addEventListener('input', (e) => {
            appState.empathy = parseInt(e.target.value);
            updateSliderValues();
            updateState();
        });
    }

    // Urgency slider
    const urgencySlider = document.getElementById('urgency');
    if (urgencySlider) {
        urgencySlider.addEventListener('input', (e) => {
            appState.urgency = parseInt(e.target.value);
            updateSliderValues();
            updateState();
        });
    }

    // Customer tier selector
    const csTierSelect = document.getElementById('csTier');
    if (csTierSelect) {
        csTierSelect.addEventListener('change', (e) => {
            appState.csTier = e.target.value;
            updateState();
        });
    }

    // Customer outcome selector
    const customerOutcomeSelect = document.getElementById('customerOutcome');
    if (customerOutcomeSelect) {
        customerOutcomeSelect.addEventListener('change', (e) => {
            appState.customerOutcome = e.target.value;
            updateState();
        });
    }

    // Plan duration selector
    const planDurationSelect = document.getElementById('planDuration');
    if (planDurationSelect) {
        planDurationSelect.addEventListener('change', (e) => {
            appState.planDuration = parseInt(e.target.value);
            updateState();
        });
    }

    // Communication frequency selector
    const communicationFrequencySelect = document.getElementById('communicationFrequency');
    if (communicationFrequencySelect) {
        communicationFrequencySelect.addEventListener('change', (e) => {
            appState.communicationFrequency = e.target.value;
            updateState();
        });
    }

    // Output mode tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mode = e.target.dataset.mode;
            switchOutputMode(mode);

            // Show/hide success plan options
            const successPlanOptions = document.querySelectorAll('.success-plan-options');
            if (mode === 'sequence') {
                successPlanOptions.forEach(option => option.classList.remove('hidden'));
                const btnText = document.querySelector('.btn-text');
                const btnSuccessText = document.querySelector('.btn-success-text');
                if (btnText) btnText.classList.add('hidden');
                if (btnSuccessText) btnSuccessText.classList.remove('hidden');
            } else {
                successPlanOptions.forEach(option => option.classList.add('hidden'));
                const btnText = document.querySelector('.btn-text');
                const btnSuccessText = document.querySelector('.btn-success-text');
                if (btnText) btnText.classList.remove('hidden');
                if (btnSuccessText) btnSuccessText.classList.add('hidden');
            }
        });
    });

    // Response type tabs
    document.querySelectorAll('.response-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const responseType = e.target.dataset.response;
            switchResponseType(responseType);
        });
    });

    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            toggleTheme();
        });
    }

    // Copy buttons
    document.getElementById('copyEmail')?.addEventListener('click', () => copyResponse('email'));
    document.getElementById('copyCall')?.addEventListener('click', () => copyResponse('call'));
    document.getElementById('copyNudge')?.addEventListener('click', () => copyResponse('nudge'));
    document.getElementById('copyPlan')?.addEventListener('click', () => copySuccessPlan());

    // Download buttons
    document.getElementById('downloadEmail')?.addEventListener('click', () => downloadResponse('email'));
    document.getElementById('downloadCall')?.addEventListener('click', () => downloadResponse('call'));
    document.getElementById('downloadNudge')?.addEventListener('click', () => downloadResponse('nudge'));
    document.getElementById('downloadPlan')?.addEventListener('click', () => downloadSuccessPlan());

    // Footer buttons
    document.getElementById('resetBtn')?.addEventListener('click', () => resetAll());
    document.getElementById('exportAllBtn')?.addEventListener('click', () => exportAll());
}

// Quick Action Handlers
function handleQuickAction(action) {
    switch (action) {
        case 'newScenario':
            showModal('scenarioBuilderModal');
            break;
        case 'importData':
            handleDataImport();
            break;
        case 'exportData':
            handleDataExport();
            break;
        default:
            console.log('Unknown quick action:', action);
    }
}

function handleAIEnhancement(mode) {
    const content = getCurrentContent(mode);
    if (!content) {
        showNotification('No content to enhance.', 'warning');
        return;
    }
    
    const context = {
        scenario: appState.scenario,
        empathy: appState.empathy,
        urgency: appState.urgency,
        csTier: appState.csTier,
        values: appState.values
    };
    
    enhanceWithAI(content, context).then(enhancedContent => {
        setCurrentContent(mode, enhancedContent);
    });
}

function handleCloudUpload(service) {
    const content = getCurrentContent();
    if (!content) {
        showNotification('No content to upload.', 'warning');
        return;
    }
    
    const filename = `${getScenarioName()}_${Date.now()}.txt`;
    
    switch (service) {
        case 'drive':
            exportToGoogleDrive(content, filename, 'text/plain');
            break;
        case 's3':
            exportToS3(content, filename, 'text/plain');
            break;
        default:
            console.log('Unknown upload service:', service);
    }
}

function handleAddToCalendar() {
    const playbookData = {
        scenario: appState.scenario,
        empathy: appState.empathy,
        urgency: appState.urgency,
        csTier: appState.csTier,
        emailContent: getCurrentContent('email')
    };
    
    addToGoogleCalendar(playbookData);
}

function handleDataImport() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.csv';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    const dataPortability = new DataPortability();
                    dataPortability.importCompleteData(data);
                    showNotification('Data imported successfully!');
                } catch (error) {
                    showNotification('Failed to import data. Please check the file format.', 'error');
                }
            };
            reader.readAsText(file);
        }
    };
    
    input.click();
}

function handleDataExport() {
    const dataPortability = new DataPortability();
    const data = dataPortability.exportCompleteData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `empathy-playbook-data-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('Data exported successfully!');
}

function handleSaveScenario() {
    const scenarioName = document.getElementById('scenarioName').value;
    const scenarioCategory = document.getElementById('scenarioCategory').value;
    const scenarioDescription = document.getElementById('scenarioDescription').value;
    const emailTemplate = document.getElementById('emailTemplate').value;
    const callTemplate = document.getElementById('callTemplate').value;
    const nudgeTemplate = document.getElementById('nudgeTemplate').value;
    
    if (!scenarioName) {
        showNotification('Please enter a scenario name.', 'warning');
        return;
    }
    
    const scenarioData = {
        name: scenarioName,
        category: scenarioCategory,
        description: scenarioDescription,
        emailTemplate,
        callTemplate,
        nudgeTemplate
    };
    
    saveCustomScenario(scenarioData);
    hideModal('scenarioBuilderModal');
}

function handleSaveSettings() {
    const openaiKey = document.getElementById('openaiKey').value;
    const googleClientId = document.getElementById('googleClientId').value;
    const awsAccessKey = document.getElementById('awsAccessKey').value;
    const awsSecretKey = document.getElementById('awsSecretKey').value;
    const s3Bucket = document.getElementById('s3Bucket').value;
    const defaultTheme = document.getElementById('defaultTheme').value;
    const autoSave = document.getElementById('autoSave').checked;
    const enableAnalytics = document.getElementById('enableAnalytics').checked;
    
    const settings = {
        openaiKey,
        googleClientId,
        awsAccessKey,
        awsSecretKey,
        s3Bucket,
        defaultTheme,
        autoSave,
        enableAnalytics
    };
    
    saveUserSettings(settings);
    showNotification('Settings saved successfully!');
    hideModal('settingsModal');
}

function handleEnhanceContent() {
    const enhancementType = document.getElementById('enhancementType').value;
    const targetLanguage = document.getElementById('targetLanguage').value;
    const content = document.getElementById('enhancementContent').value;
    
    if (!content) {
        showNotification('Please enter content to enhance.', 'warning');
        return;
    }
    
    const context = {
        enhancementType,
        targetLanguage,
        scenario: appState.scenario,
        empathy: appState.empathy,
        urgency: appState.urgency,
        csTier: appState.csTier,
        values: appState.values
    };
    
    enhanceWithAI(content, context).then(enhancedContent => {
        document.getElementById('enhancementContent').value = enhancedContent;
        showNotification('Content enhanced successfully!');
    });
}

function handleCopy(mode) {
    const content = getCurrentContent(mode);
    if (!content) {
        showNotification('No content to copy.', 'warning');
        return;
    }
    
    navigator.clipboard.writeText(content).then(() => {
        showNotification(`${mode.charAt(0).toUpperCase() + mode.slice(1)} copied to clipboard!`);
    }).catch(() => {
        showNotification('Failed to copy to clipboard.', 'error');
    });
}

function handleDownload(mode) {
    const content = getCurrentContent(mode);
    if (!content) {
        showNotification('No content to download.', 'warning');
        return;
    }
    
    const filename = `${getScenarioName()}_${mode}_${Date.now()}.txt`;
    downloadTextAsFile(content, filename, `${mode.charAt(0).toUpperCase() + mode.slice(1)} downloaded successfully!`);
}

function handleExportToCSV() {
    const sequenceContent = document.getElementById('sequenceContent');
    if (!sequenceContent || !sequenceContent.children.length) {
        showNotification('No success plan to export.', 'warning');
        return;
    }
    
    const csvData = [];
    const touchpoints = sequenceContent.querySelectorAll('.timeline-item');
    
    touchpoints.forEach((touchpoint, index) => {
        const day = touchpoint.querySelector('.timeline-day')?.textContent || `Day ${index}`;
        const title = touchpoint.querySelector('h5')?.textContent || '';
        const content = touchpoint.querySelector('.timeline-content p')?.textContent || '';
        
        csvData.push({
            Day: day,
            Title: title,
            Content: content,
            Phase: touchpoint.dataset.phase || '',
            Focus: touchpoint.dataset.focus || ''
        });
    });
    
    const filename = `${getScenarioName()}_success_plan_${Date.now()}.csv`;
    exportToCSV(csvData, filename);
}

function handleUploadToS3() {
    const sequenceContent = document.getElementById('sequenceContent');
    if (!sequenceContent || !sequenceContent.children.length) {
        showNotification('No success plan to upload.', 'warning');
        return;
    }
    
    const planData = {
        scenario: appState.scenario,
        outcome: appState.customerOutcome,
        duration: appState.planDuration,
        frequency: appState.communicationFrequency,
        touchpoints: []
    };
    
    const touchpoints = sequenceContent.querySelectorAll('.timeline-item');
    touchpoints.forEach(touchpoint => {
        planData.touchpoints.push({
            day: touchpoint.querySelector('.timeline-day')?.textContent || '',
            title: touchpoint.querySelector('h5')?.textContent || '',
            content: touchpoint.querySelector('.timeline-content p')?.textContent || '',
            phase: touchpoint.dataset.phase || '',
            focus: touchpoint.dataset.focus || ''
        });
    });
    
    const content = JSON.stringify(planData, null, 2);
    const filename = `${getScenarioName()}_success_plan_${Date.now()}.json`;
    exportToS3(content, filename, 'application/json');
}

// Utility functions for content management
function getCurrentContent(mode = 'email') {
    const element = document.getElementById(`${mode}Text`);
    return element ? element.innerText : '';
}

function setCurrentContent(mode, content) {
    const element = document.getElementById(`${mode}Text`);
    if (element) {
        element.innerText = content;
    }
}

// Enhanced initialization
function initializeEnhancedFeatures() {
    try {
        console.log('📋 Loading custom scenarios...');
        loadCustomScenarios();

        console.log('🎯 Initializing enhanced focus types...');
        initializeEnhancedFocusTypes();

        console.log('🔗 Setting up enhanced event listeners...');
        setupEnhancedEventListeners();

        console.log('⚙️ Loading user settings...');
        const settings = getUserSettings();
        if (settings.openaiKey) {
            localStorage.setItem('openai_api_key', settings.openaiKey);
        }

        console.log('✅ Enhanced features initialized successfully');
    } catch (error) {
        console.error('❌ Error initializing enhanced features:', error);
        throw error;
    }
}

// Success Plan Generation Functions
function generateSuccessPlan() {
    if (!appState.customerOutcome) {
        showNotification('Please select a customer outcome first.', 'warning');
        return;
    }

    const outcome = outcomeTemplates[appState.customerOutcome];
    if (!outcome) {
        showNotification('Invalid customer outcome selected.', 'error');
        return;
    }

    const sequences = sequenceTemplates[appState.customerOutcome];
    if (!sequences) {
        showNotification('No sequence templates available for this outcome.', 'error');
        return;
    }

    const frequency = appState.communicationFrequency;
    const duration = parseInt(appState.planDuration);
    
    let sequence;
    if (sequences[frequency] && sequences[frequency][duration]) {
        sequence = sequences[frequency][duration];
    } else {
        // Fallback to generic sequence
        sequence = generateGenericSequence(outcome, duration, frequency);
    }

    updateSuccessPlanDisplay(outcome, sequence);
}

function generateGenericSequence(outcome, duration, frequency) {
    const touchpoints = [];
    
    // Calculate touchpoint distribution based on frequency
    let totalTouchpoints;
    switch (frequency) {
        case 'light':
            totalTouchpoints = Math.max(3, Math.floor(duration / 10));
            break;
        case 'standard':
            totalTouchpoints = Math.max(5, Math.floor(duration / 8));
            break;
        case 'intensive':
            totalTouchpoints = Math.max(8, Math.floor(duration / 5));
            break;
        case 'milestone':
            totalTouchpoints = Math.max(4, Math.floor(duration / 15));
            break;
        default:
            totalTouchpoints = 6;
    }

    // Distribute touchpoints across phases
    const discoveryCount = Math.ceil(totalTouchpoints * 0.3);
    const engagementCount = Math.ceil(totalTouchpoints * 0.5);
    const optimizationCount = totalTouchpoints - discoveryCount - engagementCount;

    let dayCounter = 1;
    const types = ['email', 'call', 'nudge'];
    let typeIndex = 0;

    // Discovery phase
    for (let i = 0; i < discoveryCount; i++) {
        const day = Math.max(1, Math.floor(dayCounter));
        touchpoints.push({
            day: day,
            type: types[typeIndex % types.length],
            phase: 'discovery',
            subject: generateContextualSubject(outcome, 'discovery', types[typeIndex % types.length], 'assessment', i),
            focus: 'discovery-assessment'
        });
        dayCounter += duration / totalTouchpoints;
        typeIndex++;
    }

    // Engagement phase
    for (let i = 0; i < engagementCount; i++) {
        const day = Math.max(discoveryCount + 1, Math.floor(dayCounter));
        touchpoints.push({
            day: day,
            type: types[typeIndex % types.length],
            phase: 'engagement',
            subject: generateContextualSubject(outcome, 'engagement', types[typeIndex % types.length], 'value-delivery', i),
            focus: 'engagement-value'
        });
        dayCounter += duration / totalTouchpoints;
        typeIndex++;
    }

    // Optimization phase
    for (let i = 0; i < optimizationCount; i++) {
        const day = Math.max(discoveryCount + engagementCount + 1, Math.floor(dayCounter));
        touchpoints.push({
            day: day,
            type: types[typeIndex % types.length],
            phase: 'optimization',
            subject: generateContextualSubject(outcome, 'optimization', types[typeIndex % types.length], 'success-optimization', i),
            focus: 'optimization-success'
        });
        dayCounter += duration / totalTouchpoints;
        typeIndex++;
    }

    return touchpoints.sort((a, b) => a.day - b.day);
}

function generateContextualSubject(outcome, phaseName, type, focus, position) {
    const phaseTitles = {
        discovery: ['Assessment', 'Analysis', 'Review', 'Evaluation'],
        engagement: ['Implementation', 'Delivery', 'Support', 'Guidance'],
        optimization: ['Optimization', 'Enhancement', 'Improvement', 'Refinement']
    };

    const typePrefixes = {
        email: ['Re:', 'Update:', 'Information:', 'Details:'],
        call: ['Call:', 'Discussion:', 'Meeting:', 'Session:'],
        nudge: ['Reminder:', 'Update:', 'Check-in:', 'Notification:']
    };

    const titles = phaseTitles[phaseName] || phaseTitles.discovery;
    const prefixes = typePrefixes[type] || typePrefixes.email;
    
    const title = titles[position % titles.length];
    const prefix = prefixes[position % prefixes.length];
    
    return `${prefix} ${outcome.title} - ${title}`;
}

function updateSuccessPlanDisplay(outcome, sequence) {
    // Update plan overview
    const planOverview = document.getElementById('planOverview');
    if (planOverview) {
        planOverview.innerHTML = `
            <div class="plan-summary">
                <h4>📋 Plan Summary</h4>
                <div class="plan-summary-content">
                    <div class="plan-summary-header">
                        <h5>${outcome.title}</h5>
                        <p class="plan-description">${outcome.description}</p>
                    </div>
                    <div class="plan-metrics">
                        <h6>📊 Key Metrics</h6>
                        <ul>
                            ${outcome.keyMetrics.map(metric => `<li>${metric}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="plan-details">
                        <div class="plan-detail">
                            <strong>Category:</strong> ${outcome.category}
                        </div>
                        <div class="plan-detail">
                            <strong>Duration:</strong> ${appState.planDuration} days
                        </div>
                        <div class="plan-detail">
                            <strong>Communication Style:</strong> ${appState.communicationFrequency}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Update sequence display
    const sequenceContent = document.getElementById('sequenceContent');
    if (sequenceContent) {
        sequenceContent.innerHTML = generateSequenceDisplay(sequence);
    }

    // Show success plan mode
    document.getElementById('sequence-output').classList.remove('hidden');
    document.getElementById('single-output').classList.add('hidden');
    
    // Update tab
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('[data-mode="sequence"]').classList.add('active');
    
    // Update button text
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.querySelector('.btn-text').classList.add('hidden');
        generateBtn.querySelector('.btn-success-text').classList.remove('hidden');
    }
}

function generateSequenceDisplay(sequence) {
    return `
        <div class="timeline-container">
            ${sequence.map((item, index) => generateTouchpointContent(item, index)).join('')}
        </div>
    `;
}

function generateTouchpointContent(item, index) {
    const typeIcons = {
        email: '📧',
        call: '📞',
        nudge: '💬'
    };

    const phaseColors = {
        discovery: 'var(--primary-color)',
        engagement: 'var(--secondary-color)',
        optimization: 'var(--success-color)'
    };

    const typeIcon = typeIcons[item.type] || '📋';
    const phaseColor = phaseColors[item.phase] || 'var(--text-secondary)';

    return `
        <div class="timeline-item" data-day="${item.day}" data-type="${item.type}" data-phase="${item.phase}">
            <div class="timeline-header">
                <span class="timeline-day">Day ${item.day}</span>
                <span class="timeline-type" style="color: ${phaseColor}">
                    ${typeIcon} ${item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                </span>
            </div>
            <div class="timeline-content">
                <h5>${item.subject}</h5>
                <p contenteditable="true" data-focus="${item.focus}">
                    ${generateTouchpointMessage(item)}
                </p>
            </div>
        </div>
    `;
}

function generateTouchpointMessage(item) {
    const messages = {
        'discovery-assessment': 'Initial assessment and needs analysis to understand current state and objectives.',
        'needs-analysis': 'Deep dive into specific requirements and challenges to tailor the approach.',
        'engagement-value': 'Delivering value and demonstrating impact through targeted interventions.',
        'value-delivery': 'Implementing solutions and providing support to achieve desired outcomes.',
        'progress-check': 'Regular check-ins to monitor progress and provide guidance as needed.',
        'success-review': 'Comprehensive review of achievements and planning for continued success.',
        'optimization-success': 'Fine-tuning and optimization to maximize results and ensure long-term success.'
    };

    return messages[item.focus] || 'Strategic touchpoint to advance the customer success plan.';
}

// Output Mode Switching
function switchOutputMode(mode) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
    
    // Update output modes
    document.querySelectorAll('.output-mode').forEach(output => {
        output.classList.add('hidden');
    });
    document.getElementById(`${mode}-output`).classList.remove('hidden');
    
    // Update app state
    appState.mode = mode;
}

// Success Plan Utility Functions
function copySuccessPlan() {
    const planOverview = document.getElementById('planOverview');
    const sequenceContent = document.getElementById('sequenceContent');
    
    if (!planOverview || !sequenceContent) {
        showNotification('No success plan to copy.', 'warning');
        return;
    }
    
    const planText = planOverview.innerText + '\n\n' + sequenceContent.innerText;
    copyTextToClipboard(planText, 'Success plan copied to clipboard!');
}

function downloadSuccessPlan() {
    const planOverview = document.getElementById('planOverview');
    const sequenceContent = document.getElementById('sequenceContent');
    
    if (!planOverview || !sequenceContent) {
        showNotification('No success plan to download.', 'warning');
        return;
    }
    
    const planText = planOverview.innerText + '\n\n' + sequenceContent.innerText;
    const filename = `${getScenarioName()}_success_plan_${Date.now()}.txt`;
    downloadTextAsFile(planText, filename, 'Success plan downloaded successfully!');
}

function previewTimeline() {
    const sequenceContent = document.getElementById('sequenceContent');
    if (!sequenceContent || !sequenceContent.children.length) {
        showNotification('No timeline to preview.', 'warning');
        return;
    }
    
    // Create timeline preview modal
    const timelinePreview = document.createElement('div');
    timelinePreview.className = 'timeline-preview';
    timelinePreview.innerHTML = `
        <div class="timeline-preview-header">
            <h3>📅 Timeline Preview</h3>
            <button class="close-preview">&times;</button>
        </div>
        <div class="timeline-preview-content">
            ${sequenceContent.innerHTML}
        </div>
    `;
    
    // Add to body
    document.body.appendChild(timelinePreview);
    
    // Add close functionality
    const closeBtn = timelinePreview.querySelector('.close-preview');
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(timelinePreview);
    });
    
    // Close on outside click
    timelinePreview.addEventListener('click', (e) => {
        if (e.target === timelinePreview) {
            document.body.removeChild(timelinePreview);
        }
    });
}

// Basic Response Generation (for backward compatibility)
function generateResponse() {
    if (!appState.scenario) {
        showNotification('Please select a scenario first.', 'warning');
        return;
    }
    
    // Generate single response based on current state
    const template = templates[appState.scenario];
    if (!template) {
        showNotification('Template not found for selected scenario. Using generic template.', 'warning');
        // Use a fallback template
        const fallbackTemplate = templates['upset-pricing'] || {
            email: {
                subject: { low: 'Re: Your Inquiry', medium: 'Re: Your Inquiry - Let\'s Discuss', high: 'Re: Your Inquiry - I\'m Here to Help' },
                greeting: { low: 'Hello [Customer],', medium: 'Dear [Customer],', high: 'Dear [Customer],' },
                empathy: { low: 'I understand you have concerns.', medium: 'I completely understand your concerns.', high: 'I really appreciate you taking the time to share your concerns with me.' },
                acknowledgment: { low: '', medium: 'Your feedback is valuable to us.', high: 'I can only imagine how frustrating this must be, and I\'m here to help work through this together.' },
                valueConnection: 'As [tierDescription], I know that [valueProposition] is crucial for your success.',
                urgency: { low: 'When you have a moment, I\'d be happy to discuss this further.', medium: 'I\'d like to schedule a brief call this week to address your specific situation.', high: 'Given the importance of this matter, I\'d recommend we address this immediately.' },
                closing: { low: 'Please feel free to reach out with any questions.\n\nBest regards,', medium: 'I\'m here to help and look forward to hearing from you.\n\nWarm regards,', high: 'I\'m personally committed to making this right and ensuring you feel confident in your decision.\n\nWith sincere regards,' }
            },
            call: {
                opening: { low: 'Hi [Customer], I\'m calling regarding your inquiry.', medium: 'Hi [Customer], thanks for reaching out. I\'d like to discuss this together.', high: 'Hi [Customer], I want to personally thank you for your feedback. I really value your perspective and I\'m here to help.' },
                acknowledgment: { low: 'I understand you have questions.', medium: 'I completely understand that this is important to you.', high: 'I can really appreciate how important this is to your business, and I want you to feel completely confident.' },
                valueDiscussion: 'Let me walk you through how [valueProposition] translates into real value for [tierDescription] like yours.',
                urgency: { low: 'I wanted to see if we could explore some options.', medium: 'I think there are some solutions we haven\'t discussed yet.', high: 'I\'m calling right away because I believe we can find a solution today.' },
                nextSteps: { low: 'Would you like me to send over some additional information?', medium: 'I\'d love to schedule a follow-up call this week. What works best for your schedule?', high: 'Can we set up a 15-minute call today to review this? I have some time slots available.' }
            },
            nudge: {
                title: { low: 'Questions?', medium: 'Let\'s Talk', high: 'We\'re Here to Help' },
                message: { low: 'Have questions? Let\'s connect.', medium: 'We understand this is important. Let\'s find the right solution.', high: 'We\'re committed to helping you make the best decision. Let\'s discuss your needs.' },
                cta: { low: 'Schedule a consultation', medium: 'Book a call this week', high: 'Speak with our team today' }
            }
        };
        updateResponseContent(fallbackTemplate);
        return;
    }
    
    // Update response content
    updateResponseContent(template);
}

function updateResponseContent(template) {
    const empathyLevel = getEmpathyLevel();
    const urgencyLevel = getUrgencyLevel();
    const tierDescription = getTierDescription();
    const valueProposition = buildValueProposition();
    
    // Update email content
    const emailText = document.getElementById('emailText');
    if (emailText && template.email) {
        try {
            const emailContent = buildEmailResponse(template.email, empathyLevel, urgencyLevel, tierDescription, valueProposition);
            emailText.innerText = emailContent;
        } catch (error) {
            console.error('Error building email response:', error);
            emailText.innerText = 'Error generating email content. Please try again.';
        }
    }
    
    // Update call content
    const callText = document.getElementById('callText');
    if (callText && template.call) {
        try {
            const callContent = buildCallResponse(template.call, empathyLevel, urgencyLevel, tierDescription, valueProposition);
            callText.innerText = callContent;
        } catch (error) {
            console.error('Error building call response:', error);
            callText.innerText = 'Error generating call script. Please try again.';
        }
    }
    
    // Update nudge content
    const nudgeText = document.getElementById('nudgeText');
    if (nudgeText && template.nudge) {
        try {
            const nudgeContent = buildNudgeResponse(template.nudge, empathyLevel, urgencyLevel, tierDescription, valueProposition);
            nudgeText.innerText = nudgeContent;
        } catch (error) {
            console.error('Error building nudge response:', error);
            nudgeText.innerText = 'Error generating nudge message. Please try again.';
        }
    }
}

// Helper functions for response generation
function getEmpathyLevel() {
    const empathy = appState.empathy;
    if (empathy <= 3) return 'low';
    if (empathy <= 7) return 'medium';
    return 'high';
}

function getUrgencyLevel() {
    const urgency = appState.urgency;
    if (urgency <= 3) return 'low';
    if (urgency <= 7) return 'medium';
    return 'high';
}

function getTierDescription() {
    const tierMap = {
        smb: 'small businesses',
        'mid-market': 'mid-market companies',
        enterprise: 'enterprise organizations'
    };
    return tierMap[appState.csTier] || 'organizations';
}

function buildValueProposition() {
    // Simple value proposition based on selected values
    if (appState.values.length === 0) {
        return 'measurable value and results';
    }
    
    const valueDescriptions = appState.values.map(value => {
        const valueTemplate = valueTemplates[value];
        return valueTemplate ? valueTemplate[appState.csTier] : value;
    });
    
    return valueDescriptions.join(' and ');
}

function buildEmailResponse(template, empathyLevel, urgencyLevel, tierDescription, valueProposition) {
    // Safely get template values with fallbacks
    const subject = template.subject?.[urgencyLevel] || template.subject?.medium || 'Re: Your Inquiry';
    const greeting = template.greeting?.[empathyLevel] || template.greeting?.medium || 'Dear [Customer],';
    const empathy = template.empathy?.[empathyLevel] || template.empathy?.medium || 'I understand you have concerns.';
    const acknowledgment = template.acknowledgment?.[empathyLevel] || template.acknowledgment?.medium || '';
    const urgency = template.urgency?.[urgencyLevel] || template.urgency?.medium || 'I\'d be happy to discuss this further.';
    const closing = template.closing?.[empathyLevel] || template.closing?.medium || 'Best regards,';
    
    const valueConnection = template.valueConnection?.replace('[tierDescription]', tierDescription).replace('[valueProposition]', valueProposition) || 
                          `As ${tierDescription}, I know that ${valueProposition} is crucial for your success.`;
    
    return `Subject: ${subject}\n\n${greeting}\n\n${empathy}\n\n${acknowledgment}\n\n${valueConnection}\n\n${urgency}\n\n${closing}`;
}

function buildCallResponse(template, empathyLevel, urgencyLevel, tierDescription, valueProposition) {
    // Safely get template values with fallbacks
    const opening = template.opening?.[empathyLevel] || template.opening?.medium || 'Hi [Customer], I\'m calling regarding your inquiry.';
    const acknowledgment = template.acknowledgment?.[empathyLevel] || template.acknowledgment?.medium || 'I understand you have questions.';
    const urgency = template.urgency?.[urgencyLevel] || template.urgency?.medium || 'I wanted to see if we could explore some options.';
    const nextSteps = template.nextSteps?.[urgencyLevel] || template.nextSteps?.medium || 'Would you like me to send over some additional information?';
    
    const valueDiscussion = template.valueDiscussion?.replace('[tierDescription]', tierDescription).replace('[valueProposition]', valueProposition) || 
                          `Let me walk you through how ${valueProposition} translates into real value for ${tierDescription} like yours.`;
    
    return `${opening}\n\n${acknowledgment}\n\n${valueDiscussion}\n\n${urgency}\n\n${nextSteps}`;
}

function buildNudgeResponse(template, empathyLevel, urgencyLevel, tierDescription, valueProposition) {
    // Safely get template values with fallbacks
    const title = template.title?.[urgencyLevel] || template.title?.medium || 'Questions?';
    const message = template.message?.[empathyLevel] || template.message?.medium || 'Have questions? Let\'s connect.';
    const cta = template.cta?.[urgencyLevel] || template.cta?.medium || 'Schedule a consultation';
    
    return `Title: ${title}\n\nMessage: ${message}\n\nCall to Action: ${cta}`;
}

// Utility functions
function getScenarioName() {
    const scenarioSelect = document.getElementById('scenario');
    if (scenarioSelect && scenarioSelect.value) {
        return scenarioSelect.options[scenarioSelect.selectedIndex].text;
    }
    return 'playbook';
}

function copyTextToClipboard(text, successMessage) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification(successMessage || 'Copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        showNotification('Failed to copy to clipboard.', 'error');
    });
}

function downloadTextAsFile(text, filename, successMessage) {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification(successMessage || 'File downloaded successfully!', 'success');
}

// State management functions
function updateState() {
    // Update empathy and urgency values
    const empathySlider = document.getElementById('empathy');
    const urgencySlider = document.getElementById('urgency');
    const csTierSelect = document.getElementById('csTier');
    const scenarioSelect = document.getElementById('scenario');
    
    if (empathySlider) appState.empathy = parseInt(empathySlider.value);
    if (urgencySlider) appState.urgency = parseInt(urgencySlider.value);
    if (csTierSelect) appState.csTier = csTierSelect.value;
    if (scenarioSelect) appState.scenario = scenarioSelect.value;
}

function updateSliderValues() {
    const empathySlider = document.getElementById('empathy');
    const urgencySlider = document.getElementById('urgency');
    const empathyValue = document.getElementById('empathyValue');
    const urgencyValue = document.getElementById('urgencyValue');
    const empathyEmoji = document.getElementById('empathyEmoji');
    const urgencyEmoji = document.getElementById('urgencyEmoji');
    
    if (empathySlider && empathyValue) {
        empathyValue.textContent = empathySlider.value;
        updateEmpathyEmoji(empathySlider.value);
    }
    
    if (urgencySlider && urgencyValue) {
        urgencyValue.textContent = urgencySlider.value;
        updateUrgencyEmoji(urgencySlider.value);
    }
}

function updateEmpathyEmoji(value) {
    const empathyEmoji = document.getElementById('empathyEmoji');
    if (empathyEmoji) {
        if (value <= 3) empathyEmoji.textContent = '🤖';
        else if (value <= 7) empathyEmoji.textContent = '😊';
        else empathyEmoji.textContent = '🤗';
    }
}

function updateUrgencyEmoji(value) {
    const urgencyEmoji = document.getElementById('urgencyEmoji');
    if (urgencyEmoji) {
        if (value <= 3) urgencyEmoji.textContent = '🕊️';
        else if (value <= 7) urgencyEmoji.textContent = '📋';
        else urgencyEmoji.textContent = '🚨';
    }
}

// Reset and export functions
function resetAll() {
    // Reset form elements
    const empathySlider = document.getElementById('empathy');
    const urgencySlider = document.getElementById('urgency');
    const csTierSelect = document.getElementById('csTier');
    const scenarioSelect = document.getElementById('scenario');
    const customerOutcomeSelect = document.getElementById('customerOutcome');
    const planDurationSelect = document.getElementById('planDuration');
    const communicationFrequencySelect = document.getElementById('communicationFrequency');
    
    if (empathySlider) empathySlider.value = 5;
    if (urgencySlider) urgencySlider.value = 5;
    if (csTierSelect) csTierSelect.value = 'smb';
    if (scenarioSelect) scenarioSelect.value = '';
    if (customerOutcomeSelect) customerOutcomeSelect.value = '';
    if (planDurationSelect) planDurationSelect.value = '60';
    if (communicationFrequencySelect) communicationFrequencySelect.value = 'standard';
    
    // Reset app state
    appState.scenario = '';
    appState.empathy = 5;
    appState.urgency = 5;
    appState.csTier = 'smb';
    appState.values = [];
    appState.customerOutcome = '';
    appState.planDuration = 60;
    appState.communicationFrequency = 'standard';
    
    // Update UI
    updateSliderValues();
    updateState();
    
    // Clear output
    const outputElements = ['emailText', 'callText', 'nudgeText', 'planOverview', 'sequenceContent'];
    outputElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.innerHTML = 'Select a scenario and click "Generate Playbook" to see your personalized response.';
        }
    });
    
    // Reset to single mode
    switchOutputMode('single');
    
    // Hide success plan options
    document.querySelectorAll('.success-plan-options').forEach(option => {
        option.classList.add('hidden');
    });
    
    // Reset button text
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.querySelector('.btn-text').classList.remove('hidden');
        generateBtn.querySelector('.btn-success-text').classList.add('hidden');
    }
    
    showNotification('All settings have been reset.', 'success');
}

function exportAll() {
    const emailText = document.getElementById('emailText');
    const callText = document.getElementById('callText');
    const nudgeText = document.getElementById('nudgeText');
    const planOverview = document.getElementById('planOverview');
    const sequenceContent = document.getElementById('sequenceContent');
    
    let exportContent = '';
    
    if (emailText && emailText.innerText && !emailText.innerText.includes('Select a scenario')) {
        exportContent += '=== EMAIL ===\n' + emailText.innerText + '\n\n';
    }
    
    if (callText && callText.innerText && !callText.innerText.includes('Select a scenario')) {
        exportContent += '=== CALL SCRIPT ===\n' + callText.innerText + '\n\n';
    }
    
    if (nudgeText && nudgeText.innerText && !nudgeText.innerText.includes('Select a scenario')) {
        exportContent += '=== NUDGE ===\n' + nudgeText.innerText + '\n\n';
    }
    
    if (planOverview && planOverview.innerText && !planOverview.innerText.includes('Generate a success plan')) {
        exportContent += '=== SUCCESS PLAN ===\n' + planOverview.innerText + '\n\n';
    }
    
    if (sequenceContent && sequenceContent.innerText && !sequenceContent.innerText.includes('Select a customer outcome')) {
        exportContent += '=== SEQUENCE ===\n' + sequenceContent.innerText + '\n\n';
    }
    
    if (exportContent) {
        const filename = `${getScenarioName()}_complete_playbook_${Date.now()}.txt`;
        downloadTextAsFile(exportContent, filename, 'Complete playbook exported successfully!');
    } else {
        showNotification('No content to export. Please generate some content first.', 'warning');
    }
}

// Missing Utility Functions
function switchResponseType(responseType) {
    // Update active tab
    document.querySelectorAll('.response-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-response="${responseType}"]`)?.classList.add('active');

    // Show/hide response sections
    document.querySelectorAll('.response-section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(`${responseType}-section`)?.classList.remove('hidden');

    // Update app state
    appState.responseType = responseType;
}

function copyResponse(type) {
    const element = document.getElementById(`${type}Text`);
    if (element && element.innerText) {
        copyTextToClipboard(element.innerText, `${type.charAt(0).toUpperCase() + type.slice(1)} copied to clipboard!`);
    } else {
        showNotification(`No ${type} content to copy.`, 'warning');
    }
}

function downloadResponse(type) {
    const element = document.getElementById(`${type}Text`);
    if (element && element.innerText) {
        const filename = `${getScenarioName()}_${type}_${Date.now()}.txt`;
        downloadTextAsFile(element.innerText, filename, `${type.charAt(0).toUpperCase() + type.slice(1)} downloaded successfully!`);
    } else {
        showNotification(`No ${type} content to download.`, 'warning');
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    // Update theme toggle icon
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = newTheme === 'light' ? '🌙' : '☀️';
    }
}

// Initialize theme on load
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = savedTheme === 'light' ? '🌙' : '☀️';
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('🚀 Initializing CSRev Enhanced Features...');
        initializeTheme();
        initializeEnhancedFeatures();
        console.log('✅ CSRev initialization completed successfully');
    } catch (error) {
        console.error('❌ Error during CSRev initialization:', error);
        showNotification('Application initialization failed. Please refresh the page.', 'error');
    }
});