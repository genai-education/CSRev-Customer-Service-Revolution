// Enhanced Empathy-Powered Playbook Generator - JavaScript v2.0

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

// Enhanced Template System (Backward Compatible)
const templates = {
    // Original scenarios remain unchanged for backward compatibility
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
    }
    // ... other original templates remain unchanged
};

// Enhanced Classes for New Features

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
        // Implementation for getting access token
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
        updateUI();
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

// AI Enhancement Functions
async function enhanceWithAI(content, context) {
    if (!appState.aiEnabled || !appState.apiKey) {
        showNotification('Please enable AI and provide an API key in settings.', 'warning');
        return content;
    }
    
    try {
        const aiIntegration = new ChatGPTProIntegration(appState.apiKey);
        const enhancedContent = await aiIntegration.enhanceContent(content, context);
        showNotification('Content enhanced with AI successfully!');
        return enhancedContent;
    } catch (error) {
        console.error('AI Enhancement Error:', error);
        showNotification('Failed to enhance content with AI. Please check your API key.', 'error');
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

// Initialize Enhanced Features
function initializeEnhancedFeatures() {
    // Load custom scenarios
    loadCustomScenarios();
    
    // Initialize enhanced focus types
    initializeEnhancedFocusTypes();
    
    // Load user settings
    const settings = getUserSettings();
    if (settings.apiKey) {
        appState.apiKey = settings.apiKey;
        appState.aiEnabled = settings.aiEnabled || false;
        appState.aiProvider = settings.aiProvider || 'openai';
    }
    
    // Setup enhanced event listeners
    setupEnhancedEventListeners();
}

// Enhanced Event Listeners
function setupEnhancedEventListeners() {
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

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeEnhancedFeatures();
    // Call original init function if it exists
    if (typeof init === 'function') {
        init();
    }
}); 