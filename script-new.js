class PlaybookGenerator {
    constructor() {
        this.selectedScenario = '';
        this.empathyLevel = 5;
        this.urgencyLevel = 5;
        this.customerSegment = 'smb';
        this.activeTab = 'email';
        this.activeMode = 'single';
        this.selectedFocus = [];
        this.successOutcome = '';
        this.planDuration = '30';
        this.commStyle = 'standard';
        this.customScenarios = [];
        this.importedData = {
            hasData: false,
            textContent: '',
            csvData: [],
            extractedContext: {
                sentiment: 'neutral',
                previousIssues: [],
                communicationHistory: [],
                customerPreferences: {},
                urgencyIndicators: [],
                productMentions: [],
                pricingConcerns: [],
                technicalIssues: [],
                customerName: '',
                lastInteractionDate: null,
                interactionCount: 0,
                satisfactionLevel: 'unknown'
            }
        };
        this.settings = {
            openaiKey: '',
            googleClientId: '',
            awsAccessKey: '',
            awsSecretKey: '',
            s3Bucket: '',
            theme: 'light',
            autoSave: false,
            analytics: false
        };

        this.init();
    }

    init() {
        this.loadSettings();
        this.loadTheme();
        this.setupEventListeners();
        this.updateSliderValues();
        this.loadCustomScenarios();
    }

    setupEventListeners() {
        try {
            console.log('🔗 Setting up event listeners...');

            // Scenario selector
            const scenarioSelect = document.getElementById('scenario');
            if (scenarioSelect) {
                scenarioSelect.addEventListener('change', (e) => {
                    this.selectedScenario = e.target.value;
                    console.log('Scenario changed to:', this.selectedScenario);
                    this.validateForm();
                });
                console.log('✓ Scenario selector event listener attached');
            } else {
                console.warn('⚠️ Scenario selector element not found');
            }

            // Customer segment selector
            const csTierSelect = document.getElementById('csTier');
            if (csTierSelect) {
                csTierSelect.addEventListener('change', (e) => {
                    this.customerSegment = e.target.value;
                    console.log('Customer segment changed to:', this.customerSegment);
                });
                console.log('✓ Customer segment selector event listener attached');
            } else {
                console.warn('⚠️ Customer segment selector element not found');
            }

            // Empathy slider
            const empathySlider = document.getElementById('empathySlider');
            if (empathySlider) {
                empathySlider.addEventListener('input', (e) => {
                    this.empathyLevel = parseInt(e.target.value);
                    console.log('Empathy level changed to:', this.empathyLevel);
                    this.updateSliderValues();
                    this.updateSliderBackground(empathySlider, this.empathyLevel);
                });
                console.log('✓ Empathy slider event listener attached');
            } else {
                console.warn('⚠️ Empathy slider element not found');
            }

            // Urgency slider
            const urgencySlider = document.getElementById('urgencySlider');
            if (urgencySlider) {
                urgencySlider.addEventListener('input', (e) => {
                    this.urgencyLevel = parseInt(e.target.value);
                    console.log('Urgency level changed to:', this.urgencyLevel);
                    this.updateSliderValues();
                    this.updateSliderBackground(urgencySlider, this.urgencyLevel);
                });
                console.log('✓ Urgency slider event listener attached');
            } else {
                console.warn('⚠️ Urgency slider element not found');
            }

            // Mode tab buttons
            const modeTabButtons = document.querySelectorAll('.mode-tab-btn');
            modeTabButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const mode = e.currentTarget.dataset.mode;
                    this.switchMode(mode);
                });
            });
            console.log('✓ Mode tab buttons event listeners attached');

            // Response type tab buttons
            const tabButtons = document.querySelectorAll('.tab-btn');
            tabButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const tab = e.currentTarget.dataset.tab;
                    this.switchTab(tab);
                });
            });
            console.log('✓ Response tab buttons event listeners attached');

            // Focus items
            const focusItems = document.querySelectorAll('.focus-item');
            focusItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    const focus = e.currentTarget.dataset.focus;
                    this.toggleFocus(focus, e.currentTarget);
                });
            });
            console.log('✓ Focus items event listeners attached');

            // Additional form fields
            const successOutcome = document.getElementById('successOutcome');
            if (successOutcome) {
                successOutcome.addEventListener('change', (e) => {
                    this.successOutcome = e.target.value;
                });
                console.log('✓ Success outcome selector event listener attached');
            }

            const planDuration = document.getElementById('planDuration');
            if (planDuration) {
                planDuration.addEventListener('change', (e) => {
                    this.planDuration = e.target.value;
                });
                console.log('✓ Plan duration selector event listener attached');
            }

            const commStyle = document.getElementById('commStyle');
            if (commStyle) {
                commStyle.addEventListener('change', (e) => {
                    this.commStyle = e.target.value;
                });
                console.log('✓ Communication style selector event listener attached');
            }

            // Generate button
            const generateBtn = document.getElementById('generateBtn');
            if (generateBtn) {
                generateBtn.addEventListener('click', () => {
                    console.log('Generate button clicked');
                    this.generatePlaybook();
                });
                console.log('✓ Generate button event listener attached');
            } else {
                console.warn('⚠️ Generate button element not found');
            }

            // All response action buttons
            this.setupResponseButtons();

            // Footer buttons
            this.setupFooterButtons();

            // Modal buttons
            this.setupModalButtons();

            // Theme toggle
            const themeToggle = document.querySelector('.theme-toggle');
            if (themeToggle) {
                themeToggle.addEventListener('click', this.toggleTheme.bind(this));
                console.log('✓ Theme toggle event listener attached');
            } else {
                console.warn('⚠️ Theme toggle element not found');
            }

            console.log('✅ All event listeners setup completed');

        } catch (error) {
            console.error('❌ Error setting up event listeners:', error);
            throw error;
        }
    }

    updateSliderValues() {
        const empathyValue = document.getElementById('empathyValue');
        const urgencyValue = document.getElementById('urgencyValue');
        
        if (empathyValue) empathyValue.textContent = this.empathyLevel;
        if (urgencyValue) urgencyValue.textContent = this.urgencyLevel;
        
        // Update slider backgrounds
        const empathySlider = document.getElementById('empathySlider');
        const urgencySlider = document.getElementById('urgencySlider');
        
        if (empathySlider) this.updateSliderBackground(empathySlider, this.empathyLevel);
        if (urgencySlider) this.updateSliderBackground(urgencySlider, this.urgencyLevel);
    }

    updateSliderBackground(slider, value) {
        const percentage = ((value - 1) / 9) * 100;
        const isEmpathy = slider.classList.contains('empathy-slider');
        const color = isEmpathy ? '#3b82f6' : '#f59e0b';
        
        slider.style.background = `linear-gradient(to right, ${color} 0%, ${color} ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)`;
    }

    switchMode(mode) {
        // Update active mode tab button
        const modeTabButtons = document.querySelectorAll('.mode-tab-btn');
        modeTabButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.mode === mode) {
                btn.classList.add('active');
            }
        });

        // Show/hide mode content
        const singleMode = document.getElementById('single-mode');
        const successMode = document.getElementById('success-mode');

        if (mode === 'single') {
            singleMode.classList.remove('hidden');
            successMode.classList.add('hidden');
        } else {
            singleMode.classList.add('hidden');
            successMode.classList.remove('hidden');
        }

        this.activeMode = mode;
    }

    switchTab(tab) {
        // Update active tab button
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tab) {
                btn.classList.add('active');
            }
        });

        // Show/hide tab content
        const emailContent = document.getElementById('email-content');
        const callContent = document.getElementById('call-content');
        const nudgeContent = document.getElementById('nudge-content');

        emailContent.classList.add('hidden');
        callContent.classList.add('hidden');
        nudgeContent.classList.add('hidden');

        document.getElementById(`${tab}-content`).classList.remove('hidden');

        this.activeTab = tab;
    }

    toggleFocus(focus, element) {
        const index = this.selectedFocus.indexOf(focus);
        if (index > -1) {
            this.selectedFocus.splice(index, 1);
            element.classList.remove('selected');
        } else {
            this.selectedFocus.push(focus);
            element.classList.add('selected');
        }
    }

    setupResponseButtons() {
        // Email buttons
        const copyEmail = document.getElementById('copyEmail');
        const downloadEmail = document.getElementById('downloadEmail');
        const calendarEmail = document.getElementById('calendarEmail');
        const driveEmail = document.getElementById('driveEmail');
        const enhanceEmail = document.getElementById('enhanceEmail');

        if (copyEmail) copyEmail.addEventListener('click', () => this.copyResponse('email'));
        if (downloadEmail) downloadEmail.addEventListener('click', () => this.downloadResponse('email'));
        if (calendarEmail) calendarEmail.addEventListener('click', () => this.addToCalendar('email'));
        if (driveEmail) driveEmail.addEventListener('click', () => this.uploadToDrive('email'));
        if (enhanceEmail) enhanceEmail.addEventListener('click', () => this.openAIEnhance('email'));

        // Call buttons
        const copyCall = document.getElementById('copyCall');
        const downloadCall = document.getElementById('downloadCall');
        const enhanceCall = document.getElementById('enhanceCall');

        if (copyCall) copyCall.addEventListener('click', () => this.copyResponse('call'));
        if (downloadCall) downloadCall.addEventListener('click', () => this.downloadResponse('call'));
        if (enhanceCall) enhanceCall.addEventListener('click', () => this.openAIEnhance('call'));

        // Nudge buttons
        const copyNudge = document.getElementById('copyNudge');
        const downloadNudge = document.getElementById('downloadNudge');
        const enhanceNudge = document.getElementById('enhanceNudge');

        if (copyNudge) copyNudge.addEventListener('click', () => this.copyResponse('nudge'));
        if (downloadNudge) downloadNudge.addEventListener('click', () => this.downloadResponse('nudge'));
        if (enhanceNudge) enhanceNudge.addEventListener('click', () => this.openAIEnhance('nudge'));

        // Success Plan buttons
        const copyPlan = document.getElementById('copyPlan');
        const downloadPlan = document.getElementById('downloadPlan');
        const timelineView = document.getElementById('timelineView');
        const csvExport = document.getElementById('csvExport');
        const s3Upload = document.getElementById('s3Upload');

        if (copyPlan) copyPlan.addEventListener('click', () => this.copyResponse('plan'));
        if (downloadPlan) downloadPlan.addEventListener('click', () => this.downloadResponse('plan'));
        if (timelineView) timelineView.addEventListener('click', () => this.showTimelineView());
        if (csvExport) csvExport.addEventListener('click', () => this.exportToCSV());
        if (s3Upload) s3Upload.addEventListener('click', () => this.uploadToS3());
    }

    setupFooterButtons() {
        const resetAllBtn = document.getElementById('resetAllBtn');
        const exportAllBtn = document.getElementById('exportAllBtn');
        const importDataBtn = document.getElementById('importDataBtn');
        const settingsBtn = document.getElementById('settingsBtn');

        if (resetAllBtn) resetAllBtn.addEventListener('click', () => this.resetAll());
        if (exportAllBtn) exportAllBtn.addEventListener('click', () => this.exportAll());
        if (importDataBtn) importDataBtn.addEventListener('click', () => this.importData());
        if (settingsBtn) settingsBtn.addEventListener('click', () => this.openSettings());
    }

    setupModalButtons() {
        // Settings modal
        const closeSettings = document.getElementById('closeSettings');
        const saveSettings = document.getElementById('saveSettings');
        const resetSettings = document.getElementById('resetSettings');
        const testApiKey = document.getElementById('testApiKey');

        if (closeSettings) closeSettings.addEventListener('click', () => this.closeModal('settingsModal'));
        if (saveSettings) saveSettings.addEventListener('click', () => this.saveSettings());
        if (resetSettings) resetSettings.addEventListener('click', () => this.resetSettings());
        if (testApiKey) testApiKey.addEventListener('click', () => this.testOpenAIConnection());

        // Scenario builder modal
        const closeScenarioBuilder = document.getElementById('closeScenarioBuilder');
        const saveScenario = document.getElementById('saveScenario');
        const testScenario = document.getElementById('testScenario');

        if (closeScenarioBuilder) closeScenarioBuilder.addEventListener('click', () => this.closeModal('scenarioBuilderModal'));
        if (saveScenario) saveScenario.addEventListener('click', () => this.saveCustomScenario());
        if (testScenario) testScenario.addEventListener('click', () => this.testCustomScenario());

        // AI Enhancement modal
        const closeAIEnhance = document.getElementById('closeAIEnhance');
        const enhanceContent = document.getElementById('enhanceContent');
        const cancelEnhancement = document.getElementById('cancelEnhancement');
        const chatgptDirect = document.getElementById('chatgptDirect');

        if (closeAIEnhance) closeAIEnhance.addEventListener('click', () => this.closeModal('aiEnhanceModal'));
        if (enhanceContent) enhanceContent.addEventListener('click', () => this.performAIEnhancement());
        if (cancelEnhancement) cancelEnhancement.addEventListener('click', () => this.closeModal('aiEnhanceModal'));
        if (chatgptDirect) chatgptDirect.addEventListener('click', () => this.openChatGPTDirect());

        // Import Data modal
        const closeImportData = document.getElementById('closeImportData');
        const clearImportData = document.getElementById('clearImportData');
        const previewImportData = document.getElementById('previewImportData');
        const applyImportData = document.getElementById('applyImportData');
        const csvFileInput = document.getElementById('csvFileInput');
        const importedText = document.getElementById('importedText');

        if (closeImportData) closeImportData.addEventListener('click', () => this.closeModal('importDataModal'));
        if (clearImportData) clearImportData.addEventListener('click', () => this.clearImportedData());
        if (previewImportData) previewImportData.addEventListener('click', () => this.previewImportedData());
        if (applyImportData) applyImportData.addEventListener('click', () => this.applyImportedData());
        if (csvFileInput) csvFileInput.addEventListener('change', (e) => this.handleCSVUpload(e));
        if (importedText) importedText.addEventListener('input', () => this.handleTextInput());

        // Import Data tab switching
        const importTabButtons = document.querySelectorAll('#importDataModal .tab-btn');
        importTabButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.currentTarget.dataset.tab;
                this.switchImportTab(tab);
            });
        });
    }

    validateForm() {
        const generateBtn = document.getElementById('generateBtn');
        if (generateBtn) {
            if (this.selectedScenario) {
                generateBtn.style.opacity = '1';
                generateBtn.disabled = false;
                generateBtn.style.cursor = 'pointer';
            } else {
                generateBtn.style.opacity = '0.6';
                generateBtn.disabled = true;
                generateBtn.style.cursor = 'not-allowed';
            }
        }
    }

    generatePlaybook() {
        if (!this.selectedScenario) {
            alert('Please select a scenario first.');
            return;
        }

        const generateBtn = document.getElementById('generateBtn');

        // Show loading state
        if (generateBtn) {
            generateBtn.innerHTML = '<span class="generate-icon">⏳</span>Generating...';
            generateBtn.disabled = true;
        }

        if (this.activeMode === 'single') {
            this.generateSingleResponse();
        } else {
            this.generateSuccessPlan();
        }

        // Reset button
        setTimeout(() => {
            if (generateBtn) {
                generateBtn.innerHTML = '<span class="generate-icon">⚡</span>Generate Success Plan';
                generateBtn.disabled = false;
            }
        }, 2000);
    }

    generateSingleResponse() {
        const outputs = {
            email: document.getElementById('emailOutput'),
            call: document.getElementById('callOutput'),
            nudge: document.getElementById('nudgeOutput')
        };

        // Show loading in all outputs
        Object.values(outputs).forEach(output => {
            if (output) {
                output.innerHTML = `
                    <div class="loading" style="text-align: center; color: #6b7280; padding: 20px;">
                        <div style="font-size: 20px; margin-bottom: 8px;">⚡</div>
                        <div>Generating personalized response...</div>
                    </div>
                `;
            }
        });

        // Generate responses for all types
        setTimeout(() => {
            Object.keys(outputs).forEach(type => {
                const output = outputs[type];
                if (output) {
                    const response = this.createResponse(type);
                    output.innerHTML = `
                        <div style="line-height: 1.6; color: #374151; font-size: 14px;">
                            ${response}
                        </div>
                    `;
                }
            });
        }, 1500);
    }

    generateSuccessPlan() {
        const planSummary = document.getElementById('planSummaryContent');
        const sequenceContent = document.getElementById('sequenceContent');

        if (planSummary) {
            planSummary.innerHTML = `
                <div class="loading" style="text-align: center; color: #6b7280; padding: 20px;">
                    <div style="font-size: 20px; margin-bottom: 8px;">⚡</div>
                    <div>Generating success plan...</div>
                </div>
            `;
        }

        if (sequenceContent) {
            sequenceContent.innerHTML = `
                <div class="loading" style="text-align: center; color: #6b7280; padding: 20px;">
                    <div style="font-size: 20px; margin-bottom: 8px;">⚡</div>
                    <div>Creating communication sequence...</div>
                </div>
            `;
        }

        setTimeout(() => {
            if (planSummary) {
                planSummary.innerHTML = this.createSuccessPlanSummary();
            }
            if (sequenceContent) {
                sequenceContent.innerHTML = this.createCommunicationSequence();
            }
        }, 1500);
    }

    createResponse(type = this.activeTab) {
        // Build dynamic content based on all configuration parameters
        const contentBuilder = new DynamicContentBuilder({
            scenario: this.selectedScenario,
            empathy: this.empathyLevel,
            urgency: this.urgencyLevel,
            segment: this.customerSegment,
            style: this.commStyle,
            focus: this.selectedFocus,
            outcome: this.successOutcome,
            importedContext: this.importedData.hasData ? this.importedData.extractedContext : null
        });

        return contentBuilder.generateContent(type);
    }

    createSuccessPlanSummary() {
        return `
            <div style="line-height: 1.6; color: #374151; font-size: 14px;">
                <strong>📊 Success Plan Overview</strong><br><br>

                <strong>Customer Segment:</strong> ${this.customerSegment.toUpperCase()}<br>
                <strong>Scenario:</strong> ${this.selectedScenario}<br>
                <strong>Duration:</strong> ${this.planDuration} days<br>
                <strong>Communication Style:</strong> ${this.commStyle}<br><br>

                <strong>Key Objectives:</strong><br>
                • Improve customer satisfaction and retention<br>
                • Address ${this.selectedScenario} effectively<br>
                • Build stronger customer relationship<br>
                • Drive ${this.successOutcome || 'positive outcomes'}<br><br>

                <strong>Success Metrics:</strong><br>
                • Response rate: Target 85%+<br>
                • Customer satisfaction: Target 4.5/5<br>
                • Issue resolution: Target 95%<br>
            </div>
        `;
    }

    createCommunicationSequence() {
        return `
            <div style="line-height: 1.6; color: #374151; font-size: 14px;">
                <strong>📅 30-Day Communication Timeline</strong><br><br>

                <strong>Week 1: Initial Outreach</strong><br>
                • Day 1: Email introduction and acknowledgment<br>
                • Day 3: Follow-up call to discuss concerns<br>
                • Day 5: In-app nudge with helpful resources<br><br>

                <strong>Week 2: Solution Implementation</strong><br>
                • Day 8: Email with detailed solution steps<br>
                • Day 10: Check-in call for progress update<br>
                • Day 12: Success story sharing via email<br><br>

                <strong>Week 3: Relationship Building</strong><br>
                • Day 15: Value-focused email with ROI insights<br>
                • Day 18: Personal call from account manager<br>
                • Day 20: In-app feature highlight<br><br>

                <strong>Week 4: Future Planning</strong><br>
                • Day 22: Strategic planning email<br>
                • Day 25: Renewal/expansion discussion call<br>
                • Day 28: Final satisfaction survey<br>
            </div>
        `;
    }

    copyResponse(type) {
        let output;
        if (type === 'plan') {
            const planSummary = document.getElementById('planSummaryContent');
            const sequenceContent = document.getElementById('sequenceContent');
            const text1 = planSummary ? planSummary.textContent || planSummary.innerText : '';
            const text2 = sequenceContent ? sequenceContent.textContent || sequenceContent.innerText : '';
            const combinedText = text1 + '\n\n' + text2;
            navigator.clipboard.writeText(combinedText).then(() => {
                this.showNotification('Success plan copied to clipboard!');
            });
            return;
        } else {
            output = document.getElementById(`${type}Output`);
        }

        if (output) {
            const text = output.textContent || output.innerText;
            navigator.clipboard.writeText(text).then(() => {
                this.showNotification(`${type.charAt(0).toUpperCase() + type.slice(1)} response copied to clipboard!`);
            });
        }
    }

    downloadResponse(type) {
        let content, filename;

        if (type === 'plan') {
            const planSummary = document.getElementById('planSummaryContent');
            const sequenceContent = document.getElementById('sequenceContent');
            const text1 = planSummary ? planSummary.textContent || planSummary.innerText : '';
            const text2 = sequenceContent ? sequenceContent.textContent || sequenceContent.innerText : '';
            content = text1 + '\n\n' + text2;
            filename = 'success-plan.txt';
        } else {
            const output = document.getElementById(`${type}Output`);
            content = output ? output.textContent || output.innerText : '';
            filename = `${type}-response.txt`;
        }

        if (content) {
            const blob = new Blob([content], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            this.showNotification(`${type.charAt(0).toUpperCase() + type.slice(1)} downloaded!`);
        }
    }

    // Advanced functionality methods
    addToCalendar(type) {
        this.showNotification('Calendar integration coming soon!', 'info');
    }

    uploadToDrive(type) {
        if (!this.settings.googleClientId) {
            this.showNotification('Please configure Google Drive in Settings first.', 'warning');
            return;
        }
        this.showNotification('Google Drive upload coming soon!', 'info');
    }

    uploadToS3() {
        if (!this.settings.awsAccessKey || !this.settings.s3Bucket) {
            this.showNotification('Please configure AWS S3 in Settings first.', 'warning');
            return;
        }
        this.showNotification('S3 upload coming soon!', 'info');
    }

    openAIEnhance(type) {
        // Validate API key first
        if (!this.settings.openaiKey) {
            this.showNotification('Please configure your OpenAI API key in Settings first.', 'error');
            return;
        }

        const modal = document.getElementById('aiEnhanceModal');
        const content = document.getElementById('enhancementContent');
        const output = document.getElementById(`${type}Output`);

        // Pre-populate with current content
        if (output && content) {
            const textContent = output.textContent || output.innerText;
            // Clean up the content (remove placeholder text)
            if (!textContent.includes('Select a scenario')) {
                content.value = textContent.trim();
            } else {
                content.value = '';
            }
        }

        // Store the current type for later use
        this.currentEnhancementType = type;

        // Update modal title to show current type
        const modalTitle = modal?.querySelector('h3');
        if (modalTitle) {
            const typeLabels = {
                email: '📧 Email',
                call: '📞 Call',
                nudge: '💬 Nudge'
            };
            modalTitle.textContent = `🚀 AI Enhancement - ${typeLabels[type] || 'Content'}`;
        }

        // Show context indicator if imported data is available
        this.updateAIContextIndicator();

        // Setup context preview
        this.setupContextPreview();

        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    showTimelineView() {
        this.showNotification('Timeline view coming soon!');
    }

    exportToCSV() {
        try {
            const taskList = this.generateTaskList();
            const csvContent = this.convertTasksToCSV(taskList);
            this.downloadCSVFile(csvContent, 'playbook-tasks');
            this.showNotification('Task list exported successfully!', 'success');
        } catch (error) {
            console.error('CSV Export Error:', error);
            this.showNotification(`CSV export failed: ${error.message}`, 'error');
        }
    }

    generateTaskList() {
        const timestamp = new Date();
        const scenarioName = this.getScenarioDisplayName(this.selectedScenario);
        const priorityLevel = this.getPriorityLevel();

        // Get current content from all response types
        const emailContent = this.cleanContentForCSV(this.getContentFromOutput('emailOutput'));
        const callContent = this.cleanContentForCSV(this.getContentFromOutput('callOutput'));
        const nudgeContent = this.cleanContentForCSV(this.getContentFromOutput('nudgeOutput'));

        const tasks = [];
        let taskId = 1;

        // Core communication tasks
        if (emailContent) {
            tasks.push({
                taskId: taskId++,
                taskName: `Send ${scenarioName} Email Response`,
                taskDescription: `Send personalized email response addressing customer's ${scenarioName.toLowerCase()}`,
                taskType: 'Email Communication',
                priority: priorityLevel,
                dueDate: this.calculateDueDate(1), // Day 1
                status: 'Not Started',
                assignedChannel: 'Email',
                generatedContent: emailContent,
                customerSegment: this.customerSegment,
                scenarioType: scenarioName,
                estimatedDuration: this.getEstimatedReadTime(emailContent),
                tags: this.selectedFocus.join(';'),
                notes: `Empathy Level: ${this.empathyLevel}/10, Urgency: ${this.urgencyLevel}/10`
            });
        }

        if (callContent) {
            tasks.push({
                taskId: taskId++,
                taskName: `Schedule Follow-up Call for ${scenarioName}`,
                taskDescription: `Conduct follow-up call using prepared script to address ${scenarioName.toLowerCase()}`,
                taskType: 'Phone Call',
                priority: priorityLevel,
                dueDate: this.calculateDueDate(2), // Day 2
                status: 'Not Started',
                assignedChannel: 'Phone',
                generatedContent: callContent,
                customerSegment: this.customerSegment,
                scenarioType: scenarioName,
                estimatedDuration: this.getEstimatedCallDuration(callContent),
                tags: this.selectedFocus.join(';'),
                notes: `Empathy Level: ${this.empathyLevel}/10, Urgency: ${this.urgencyLevel}/10`
            });
        }

        if (nudgeContent) {
            tasks.push({
                taskId: taskId++,
                taskName: `Send In-App Nudge for ${scenarioName}`,
                taskDescription: `Deploy in-app notification to guide customer regarding ${scenarioName.toLowerCase()}`,
                taskType: 'In-App Nudge',
                priority: this.urgencyLevel >= 7 ? 'High' : 'Medium',
                dueDate: this.calculateDueDate(3), // Day 3
                status: 'Not Started',
                assignedChannel: 'In-App',
                generatedContent: nudgeContent,
                customerSegment: this.customerSegment,
                scenarioType: scenarioName,
                estimatedDuration: '5 min',
                tags: this.selectedFocus.join(';'),
                notes: `Empathy Level: ${this.empathyLevel}/10, Urgency: ${this.urgencyLevel}/10`
            });
        }

        // Add success plan tasks if in success plan mode
        if (this.activeMode === 'success' || this.getContentFromOutput('sequenceContent')) {
            const successPlanTasks = this.generateSuccessPlanTasks(taskId, scenarioName, priorityLevel);
            tasks.push(...successPlanTasks);
        }

        return tasks;
    }

    generateSuccessPlanTasks(startingTaskId, scenarioName, priorityLevel) {
        const tasks = [];
        let taskId = startingTaskId;

        // Week 1 tasks
        tasks.push({
            taskId: taskId++,
            taskName: 'Initial Outreach - Email Introduction',
            taskDescription: `Send initial acknowledgment email for ${scenarioName.toLowerCase()}`,
            taskType: 'Email Communication',
            priority: priorityLevel,
            dueDate: this.calculateDueDate(1),
            status: 'Not Started',
            assignedChannel: 'Email',
            generatedContent: 'Email introduction and acknowledgment of customer concern',
            customerSegment: this.customerSegment,
            scenarioType: scenarioName,
            estimatedDuration: '15 min',
            tags: 'initial-outreach;acknowledgment',
            notes: 'First touchpoint in success plan'
        });

        tasks.push({
            taskId: taskId++,
            taskName: 'Follow-up Discussion Call',
            taskDescription: `Conduct detailed discussion call about ${scenarioName.toLowerCase()}`,
            taskType: 'Phone Call',
            priority: priorityLevel,
            dueDate: this.calculateDueDate(3),
            status: 'Not Started',
            assignedChannel: 'Phone',
            generatedContent: 'Follow-up call to discuss concerns and gather requirements',
            customerSegment: this.customerSegment,
            scenarioType: scenarioName,
            estimatedDuration: '30 min',
            tags: 'follow-up;discussion',
            notes: 'Deep dive into customer needs'
        });

        tasks.push({
            taskId: taskId++,
            taskName: 'Resource Sharing - In-App Nudge',
            taskDescription: `Share helpful resources via in-app notification for ${scenarioName.toLowerCase()}`,
            taskType: 'In-App Nudge',
            priority: 'Medium',
            dueDate: this.calculateDueDate(5),
            status: 'Not Started',
            assignedChannel: 'In-App',
            generatedContent: 'In-app nudge with helpful resources and documentation',
            customerSegment: this.customerSegment,
            scenarioType: scenarioName,
            estimatedDuration: '10 min',
            tags: 'resources;education',
            notes: 'Provide self-service resources'
        });

        // Week 2 tasks
        tasks.push({
            taskId: taskId++,
            taskName: 'Solution Implementation Email',
            taskDescription: `Send detailed solution steps for ${scenarioName.toLowerCase()}`,
            taskType: 'Email Communication',
            priority: priorityLevel,
            dueDate: this.calculateDueDate(8),
            status: 'Not Started',
            assignedChannel: 'Email',
            generatedContent: 'Email with detailed solution steps and implementation guide',
            customerSegment: this.customerSegment,
            scenarioType: scenarioName,
            estimatedDuration: '20 min',
            tags: 'solution;implementation',
            notes: 'Detailed solution guidance'
        });

        tasks.push({
            taskId: taskId++,
            taskName: 'Progress Check-in Call',
            taskDescription: `Check progress on ${scenarioName.toLowerCase()} resolution`,
            taskType: 'Phone Call',
            priority: 'Medium',
            dueDate: this.calculateDueDate(10),
            status: 'Not Started',
            assignedChannel: 'Phone',
            generatedContent: 'Check-in call for progress update and additional support',
            customerSegment: this.customerSegment,
            scenarioType: scenarioName,
            estimatedDuration: '20 min',
            tags: 'check-in;progress',
            notes: 'Monitor implementation progress'
        });

        // Week 3-4 tasks
        tasks.push({
            taskId: taskId++,
            taskName: 'Success Story Sharing',
            taskDescription: `Share relevant success story related to ${scenarioName.toLowerCase()}`,
            taskType: 'Email Communication',
            priority: 'Low',
            dueDate: this.calculateDueDate(15),
            status: 'Not Started',
            assignedChannel: 'Email',
            generatedContent: 'Success story sharing via email with similar customer case study',
            customerSegment: this.customerSegment,
            scenarioType: scenarioName,
            estimatedDuration: '15 min',
            tags: 'success-story;case-study',
            notes: 'Build confidence with peer examples'
        });

        tasks.push({
            taskId: taskId++,
            taskName: 'Final Resolution Confirmation',
            taskDescription: `Confirm resolution of ${scenarioName.toLowerCase()} and gather feedback`,
            taskType: 'Phone Call',
            priority: priorityLevel,
            dueDate: this.calculateDueDate(25),
            status: 'Not Started',
            assignedChannel: 'Phone',
            generatedContent: 'Final confirmation call to ensure complete resolution and satisfaction',
            customerSegment: this.customerSegment,
            scenarioType: scenarioName,
            estimatedDuration: '25 min',
            tags: 'resolution;confirmation;feedback',
            notes: 'Ensure complete customer satisfaction'
        });

        return tasks;
    }

    getPriorityLevel() {
        if (this.urgencyLevel >= 8) return 'Critical';
        if (this.urgencyLevel >= 6) return 'High';
        if (this.urgencyLevel >= 4) return 'Medium';
        return 'Low';
    }

    calculateDueDate(daysFromNow) {
        const date = new Date();
        date.setDate(date.getDate() + daysFromNow);
        return date.toISOString().split('T')[0]; // Return YYYY-MM-DD format
    }

    convertTasksToCSV(tasks) {
        // Define CSV headers for project management compatibility
        const headers = [
            'Task ID',
            'Task Name',
            'Task Description',
            'Task Type',
            'Priority',
            'Due Date',
            'Status',
            'Assigned Channel',
            'Generated Content',
            'Customer Segment',
            'Scenario Type',
            'Estimated Duration',
            'Tags',
            'Notes'
        ];

        // Create CSV rows
        const csvRows = [];

        // Add header row
        csvRows.push(headers.join(','));

        // Add task rows
        tasks.forEach(task => {
            const row = [
                task.taskId,
                this.escapeCSVField(task.taskName),
                this.escapeCSVField(task.taskDescription),
                this.escapeCSVField(task.taskType),
                task.priority,
                task.dueDate,
                task.status,
                task.assignedChannel,
                this.escapeCSVField(task.generatedContent),
                task.customerSegment,
                this.escapeCSVField(task.scenarioType),
                task.estimatedDuration,
                this.escapeCSVField(task.tags),
                this.escapeCSVField(task.notes)
            ];

            csvRows.push(row.join(','));
        });

        return csvRows.join('\n');
    }

    escapeCSVField(field) {
        if (!field) return '';

        // Convert to string and clean up
        let cleanField = String(field)
            .replace(/\n/g, ' ')           // Replace newlines with spaces
            .replace(/\r/g, '')           // Remove carriage returns
            .replace(/\s+/g, ' ')         // Replace multiple spaces with single space
            .replace(/<[^>]*>/g, '')      // Remove HTML tags
            .trim();                      // Trim whitespace

        // Escape quotes and wrap in quotes if contains comma, quote, or newline
        if (cleanField.includes(',') || cleanField.includes('"') || cleanField.includes('\n')) {
            cleanField = `"${cleanField.replace(/"/g, '""')}"`;
        }

        return cleanField;
    }

    downloadCSVFile(csvContent, baseFilename = 'export') {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0];
        const filename = `${baseFilename}-${timestamp}.csv`;

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.style.display = 'none';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    }

    convertToCSV(csvData) {
        const csvRows = [];

        // Add header with metadata
        csvRows.push(['# Empathy-Powered Playbook Generator - CSV Export']);
        csvRows.push(['# Generated on:', csvData.metadata.exportDate]);
        csvRows.push(['# Version:', csvData.metadata.generatorVersion]);
        csvRows.push(['']);

        // Metadata section
        csvRows.push(['## SCENARIO CONFIGURATION']);
        csvRows.push(['Field', 'Value']);
        csvRows.push(['Scenario', csvData.metadata.scenario]);
        csvRows.push(['Empathy Level', `${csvData.metadata.empathyLevel}/10`]);
        csvRows.push(['Urgency Level', `${csvData.metadata.urgencyLevel}/10`]);
        csvRows.push(['Customer Segment', csvData.metadata.customerSegment]);
        csvRows.push(['Communication Style', csvData.metadata.communicationStyle]);
        csvRows.push(['Selected Focus Areas', csvData.metadata.selectedFocus]);
        csvRows.push(['Success Outcome', csvData.metadata.successOutcome]);
        csvRows.push(['Plan Duration', `${csvData.metadata.planDuration} days`]);
        csvRows.push(['']);

        // Responses section
        csvRows.push(['## GENERATED RESPONSES']);
        csvRows.push(['Type', 'Channel', 'Word Count', 'Est. Read Time', 'Tone Analysis', 'Key Points', 'Content']);

        csvData.responses.forEach(response => {
            csvRows.push([
                response.type,
                response.channel,
                response.wordCount,
                response.estimatedReadTime || response.estimatedDuration || 'N/A',
                response.toneAnalysis,
                response.keyPoints,
                this.cleanContentForCSV(response.content)
            ]);
        });

        csvRows.push(['']);

        // Success Plan section
        if (csvData.successPlan.summary) {
            csvRows.push(['## SUCCESS PLAN']);
            csvRows.push(['Component', 'Details']);
            csvRows.push(['Summary', this.cleanContentForCSV(csvData.successPlan.summary)]);
            csvRows.push(['Communication Sequence', this.cleanContentForCSV(csvData.successPlan.sequence)]);
            csvRows.push(['Total Touchpoints', csvData.successPlan.totalTouchpoints]);
            csvRows.push(['Estimated Effort', csvData.successPlan.estimatedEffort]);
            csvRows.push(['Timeline', csvData.successPlan.timeline]);
            csvRows.push(['']);
        }

        // Analytics section
        csvRows.push(['## ANALYTICS & INSIGHTS']);
        csvRows.push(['Metric', 'Value']);
        csvRows.push(['Generation Time', csvData.analytics.generationTime]);
        csvRows.push(['User Segment', csvData.analytics.userSegment]);
        csvRows.push(['Scenario Category', csvData.analytics.scenarioCategory]);
        csvRows.push(['Complexity Score', `${csvData.analytics.complexityScore}/10`]);
        csvRows.push(['Recommended Follow-up', csvData.analytics.recommendedFollowUp]);

        // Convert to CSV format
        return csvRows.map(row => {
            return row.map(cell => {
                // Handle cells that contain commas, quotes, or newlines
                const cellStr = String(cell || '');
                if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
                    return `"${cellStr.replace(/"/g, '""')}"`;
                }
                return cellStr;
            }).join(',');
        }).join('\n');
    }

    downloadCSVFile(csvContent) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `playbook-export-${timestamp}.csv`;

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.style.display = 'none';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    }

    // Utility methods for CSV data generation
    getContentFromOutput(outputId) {
        const output = document.getElementById(outputId);
        if (!output) return '';

        const textContent = output.textContent || output.innerText || '';
        return textContent.trim();
    }

    getScenarioDisplayName(scenarioValue) {
        const scenarioMap = {
            'upset-pricing': 'Upset about pricing',
            'inactive-onboarding': 'Inactive post-onboarding',
            'confused-feature': 'Confused about feature',
            'ready-upsell': 'Ready for upsell',
            'negative-feedback': 'Negative feedback response',
            'technical-issue': 'Technical issue or bug',
            'integration-question': 'Integration questions',
            'performance-concern': 'Performance concerns',
            'renewal-discussion': 'Renewal discussion',
            'billing-inquiry': 'Billing inquiry',
            'data-migration': 'Data migration needs',
            'api-documentation': 'API documentation help',
            'competitive-concern': 'Competitive comparison',
            'compliance-requirement': 'Compliance requirements',
            'training-request': 'Training request'
        };

        return scenarioMap[scenarioValue] || scenarioValue || 'Custom Scenario';
    }

    getWordCount(content) {
        if (!content) return 0;
        return content.trim().split(/\s+/).filter(word => word.length > 0).length;
    }

    getEstimatedReadTime(content) {
        const wordCount = this.getWordCount(content);
        const wordsPerMinute = 200; // Average reading speed
        const minutes = Math.ceil(wordCount / wordsPerMinute);
        return `${minutes} min`;
    }

    getEstimatedCallDuration(content) {
        const wordCount = this.getWordCount(content);
        const wordsPerMinute = 150; // Average speaking speed
        const minutes = Math.ceil(wordCount / wordsPerMinute);
        return `${minutes} min`;
    }

    analyzeTone(content) {
        if (!content) return 'Neutral';

        const empathyWords = ['understand', 'appreciate', 'sorry', 'apologize', 'help', 'support'];
        const urgencyWords = ['urgent', 'immediate', 'quickly', 'asap', 'priority', 'critical'];
        const professionalWords = ['please', 'thank you', 'regards', 'sincerely', 'appreciate'];

        const lowerContent = content.toLowerCase();

        const empathyScore = empathyWords.filter(word => lowerContent.includes(word)).length;
        const urgencyScore = urgencyWords.filter(word => lowerContent.includes(word)).length;
        const professionalScore = professionalWords.filter(word => lowerContent.includes(word)).length;

        if (empathyScore >= 2) return 'Empathetic';
        if (urgencyScore >= 2) return 'Urgent';
        if (professionalScore >= 2) return 'Professional';
        return 'Neutral';
    }

    extractKeyPoints(content) {
        if (!content) return '';

        // Extract sentences that contain key indicators
        const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
        const keyIndicators = ['will', 'can', 'should', 'recommend', 'suggest', 'important', 'key', 'main'];

        const keyPoints = sentences
            .filter(sentence => {
                const lowerSentence = sentence.toLowerCase();
                return keyIndicators.some(indicator => lowerSentence.includes(indicator));
            })
            .slice(0, 3) // Take top 3 key points
            .map(point => point.trim())
            .join('; ');

        return keyPoints || 'Standard response';
    }

    countTouchpoints(sequenceContent) {
        if (!sequenceContent) return 0;

        // Count mentions of "Day" which indicates touchpoints
        const dayMatches = sequenceContent.match(/Day \d+/g);
        return dayMatches ? dayMatches.length : 0;
    }

    calculateEstimatedEffort() {
        const baseEffort = 2; // Base hours per touchpoint
        const touchpoints = this.countTouchpoints(this.getContentFromOutput('sequenceContent'));
        const complexityMultiplier = this.empathyLevel / 10 + this.urgencyLevel / 10;

        const totalHours = Math.ceil(touchpoints * baseEffort * complexityMultiplier);
        return `${totalHours} hours`;
    }

    extractTimeline(sequenceContent) {
        if (!sequenceContent) return 'Standard 30-day plan';

        // Extract timeline information from the sequence
        if (sequenceContent.includes('Week 1')) {
            return '4-week structured plan';
        } else if (sequenceContent.includes('Day')) {
            const dayMatches = sequenceContent.match(/Day (\d+)/g);
            if (dayMatches) {
                const days = dayMatches.map(match => parseInt(match.match(/\d+/)[0]));
                const maxDay = Math.max(...days);
                return `${maxDay}-day plan`;
            }
        }

        return `${this.planDuration}-day plan`;
    }

    getScenarioCategory(scenarioValue) {
        const categoryMap = {
            'upset-pricing': 'Core Support',
            'inactive-onboarding': 'Core Support',
            'confused-feature': 'Core Support',
            'ready-upsell': 'Core Support',
            'negative-feedback': 'Core Support',
            'technical-issue': 'Technical',
            'integration-question': 'Technical',
            'performance-concern': 'Technical',
            'renewal-discussion': 'Business',
            'billing-inquiry': 'Business',
            'data-migration': 'Data & Migration',
            'api-documentation': 'Data & Migration',
            'competitive-concern': 'Strategy',
            'compliance-requirement': 'Strategy',
            'training-request': 'Strategy'
        };

        return categoryMap[scenarioValue] || 'Custom';
    }

    calculateComplexityScore() {
        let score = 5; // Base complexity

        // Adjust based on empathy and urgency levels
        score += (this.empathyLevel - 5) * 0.3;
        score += (this.urgencyLevel - 5) * 0.2;

        // Adjust based on number of focus areas
        score += this.selectedFocus.length * 0.5;

        // Adjust based on customer segment
        const segmentMultiplier = {
            'smb': 1.0,
            'mid-market': 1.2,
            'enterprise': 1.5
        };
        score *= segmentMultiplier[this.customerSegment] || 1.0;

        // Ensure score is between 1 and 10
        return Math.max(1, Math.min(10, Math.round(score * 10) / 10));
    }

    generateFollowUpRecommendations() {
        const recommendations = [];

        if (this.urgencyLevel >= 7) {
            recommendations.push('Schedule immediate follow-up call');
        }

        if (this.empathyLevel >= 7) {
            recommendations.push('Personalize communication further');
        }

        if (this.selectedFocus.includes('roi') || this.selectedFocus.includes('cost-savings')) {
            recommendations.push('Prepare ROI analysis');
        }

        if (this.customerSegment === 'enterprise') {
            recommendations.push('Involve technical team');
        }

        if (recommendations.length === 0) {
            recommendations.push('Standard follow-up in 3-5 business days');
        }

        return recommendations.join(', ');
    }

    cleanContentForCSV(content) {
        if (!content) return '';

        return content
            .replace(/\n/g, ' ') // Replace newlines with spaces
            .replace(/\s+/g, ' ') // Replace multiple spaces with single space
            .replace(/"/g, '""') // Escape quotes for CSV
            .trim();
    }

    // Modal methods
    openSettings() {
        const modal = document.getElementById('settingsModal');
        if (modal) {
            this.loadSettingsToModal();
            modal.classList.remove('hidden');
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    // Settings methods
    loadSettings() {
        const saved = localStorage.getItem('playbookSettings');
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) };
        }
    }

    saveSettings() {
        // Get values from modal
        const newSettings = {
            openaiKey: document.getElementById('openaiKey')?.value?.trim() || '',
            googleClientId: document.getElementById('googleClientId')?.value?.trim() || '',
            awsAccessKey: document.getElementById('awsAccessKey')?.value?.trim() || '',
            awsSecretKey: document.getElementById('awsSecretKey')?.value?.trim() || '',
            s3Bucket: document.getElementById('s3Bucket')?.value?.trim() || '',
            theme: document.getElementById('defaultTheme')?.value || 'light',
            autoSave: document.getElementById('autoSave')?.checked || false,
            analytics: document.getElementById('enableAnalytics')?.checked || false
        };

        // Validate OpenAI API key format
        if (newSettings.openaiKey && !newSettings.openaiKey.startsWith('sk-')) {
            this.showNotification('OpenAI API key should start with "sk-"', 'warning');
            return;
        }

        // Update settings
        this.settings = { ...this.settings, ...newSettings };

        try {
            localStorage.setItem('playbookSettings', JSON.stringify(this.settings));
            this.showNotification('Settings saved successfully!', 'success');
            this.closeModal('settingsModal');
        } catch (error) {
            this.showNotification('Failed to save settings. Please try again.', 'error');
        }
    }

    loadSettingsToModal() {
        document.getElementById('openaiKey').value = this.settings.openaiKey;
        document.getElementById('googleClientId').value = this.settings.googleClientId;
        document.getElementById('awsAccessKey').value = this.settings.awsAccessKey;
        document.getElementById('awsSecretKey').value = this.settings.awsSecretKey;
        document.getElementById('s3Bucket').value = this.settings.s3Bucket;
        document.getElementById('defaultTheme').value = this.settings.theme;
        document.getElementById('autoSave').checked = this.settings.autoSave;
        document.getElementById('enableAnalytics').checked = this.settings.analytics;
    }

    resetSettings() {
        this.settings = {
            openaiKey: '',
            googleClientId: '',
            awsAccessKey: '',
            awsSecretKey: '',
            s3Bucket: '',
            theme: 'light',
            autoSave: false,
            analytics: false
        };
        this.loadSettingsToModal();
        this.showNotification('Settings reset to defaults!');
    }

    // Footer methods
    resetAll() {
        if (confirm('Are you sure you want to reset all settings and data?')) {
            localStorage.clear();
            location.reload();
        }
    }

    exportAll() {
        try {
            // Create comprehensive export package
            const taskList = this.generateTaskList();
            const exportData = this.generateCompleteExportData();

            // Create multiple format exports including task-driven CSV
            const formats = [
                { type: 'task-csv', data: this.convertTasksToCSV(taskList), extension: '-tasks.csv', name: 'Task List' },
                { type: 'analytics-csv', data: this.convertToCSV(exportData.csvData), extension: '-analytics.csv', name: 'Analytics' },
                { type: 'json', data: JSON.stringify(exportData.jsonData, null, 2), extension: '.json', name: 'Complete Data' },
                { type: 'txt', data: this.convertToText(exportData.csvData), extension: '.txt', name: 'Text Summary' }
            ];

            // Create multi-format export
            this.createMultiFormatExport(formats);

            this.showNotification('Complete export package created successfully! (4 files)', 'success');
        } catch (error) {
            console.error('Export All Error:', error);
            this.showNotification(`Export failed: ${error.message}`, 'error');
        }
    }

    generateCompleteExportData() {
        const csvData = this.generateCSVData();

        const jsonData = {
            ...csvData,
            exportType: 'complete',
            settings: { ...this.settings, openaiKey: '[REDACTED]' }, // Don't export API keys
            customScenarios: this.customScenarios,
            applicationState: {
                scenario: this.selectedScenario,
                empathy: this.empathyLevel,
                urgency: this.urgencyLevel,
                customerSegment: this.customerSegment,
                activeTab: this.activeTab,
                activeMode: this.activeMode,
                selectedFocus: this.selectedFocus,
                successOutcome: this.successOutcome,
                planDuration: this.planDuration,
                commStyle: this.commStyle
            }
        };

        return { csvData, jsonData };
    }

    convertToText(csvData) {
        let textContent = '';

        textContent += '# EMPATHY-POWERED PLAYBOOK GENERATOR - EXPORT\n';
        textContent += `Generated on: ${csvData.metadata.exportDate}\n`;
        textContent += `Version: ${csvData.metadata.generatorVersion}\n\n`;

        textContent += '## SCENARIO CONFIGURATION\n';
        textContent += `Scenario: ${csvData.metadata.scenario}\n`;
        textContent += `Empathy Level: ${csvData.metadata.empathyLevel}/10\n`;
        textContent += `Urgency Level: ${csvData.metadata.urgencyLevel}/10\n`;
        textContent += `Customer Segment: ${csvData.metadata.customerSegment}\n`;
        textContent += `Communication Style: ${csvData.metadata.communicationStyle}\n`;
        textContent += `Selected Focus Areas: ${csvData.metadata.selectedFocus}\n`;
        textContent += `Success Outcome: ${csvData.metadata.successOutcome}\n`;
        textContent += `Plan Duration: ${csvData.metadata.planDuration} days\n\n`;

        textContent += '## GENERATED RESPONSES\n\n';
        csvData.responses.forEach(response => {
            textContent += `### ${response.type} (${response.channel})\n`;
            textContent += `Word Count: ${response.wordCount}\n`;
            textContent += `Estimated Time: ${response.estimatedReadTime || response.estimatedDuration}\n`;
            textContent += `Tone: ${response.toneAnalysis}\n`;
            textContent += `Key Points: ${response.keyPoints}\n\n`;
            textContent += `Content:\n${response.content}\n\n`;
            textContent += '---\n\n';
        });

        if (csvData.successPlan.summary) {
            textContent += '## SUCCESS PLAN\n\n';
            textContent += `Total Touchpoints: ${csvData.successPlan.totalTouchpoints}\n`;
            textContent += `Estimated Effort: ${csvData.successPlan.estimatedEffort}\n`;
            textContent += `Timeline: ${csvData.successPlan.timeline}\n\n`;
            textContent += `Summary:\n${csvData.successPlan.summary}\n\n`;
            textContent += `Communication Sequence:\n${csvData.successPlan.sequence}\n\n`;
        }

        textContent += '## ANALYTICS & INSIGHTS\n';
        textContent += `User Segment: ${csvData.analytics.userSegment}\n`;
        textContent += `Scenario Category: ${csvData.analytics.scenarioCategory}\n`;
        textContent += `Complexity Score: ${csvData.analytics.complexityScore}/10\n`;
        textContent += `Recommended Follow-up: ${csvData.analytics.recommendedFollowUp}\n`;

        return textContent;
    }

    createMultiFormatExport(formats) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0];

        formats.forEach((format, index) => {
            setTimeout(() => {
                const filename = `playbook-export-${timestamp}${format.extension}`;
                const mimeType = {
                    'task-csv': 'text/csv',
                    'analytics-csv': 'text/csv',
                    'csv': 'text/csv',
                    'json': 'application/json',
                    'txt': 'text/plain'
                }[format.type] || 'text/plain';

                const blob = new Blob([format.data], { type: mimeType });
                const url = URL.createObjectURL(blob);

                const link = document.createElement('a');
                link.href = url;
                link.download = filename;
                link.style.display = 'none';

                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                URL.revokeObjectURL(url);
            }, index * 500); // Stagger downloads to avoid browser blocking
        });
    }

    importData() {
        const modal = document.getElementById('importDataModal');
        if (modal) {
            // Reset to text import tab
            this.switchImportTab('text-import');
            modal.classList.remove('hidden');
        }
    }

    switchImportTab(tab) {
        // Update active tab button
        const tabButtons = document.querySelectorAll('#importDataModal .tab-btn');
        tabButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tab) {
                btn.classList.add('active');
            }
        });

        // Show/hide tab content
        const textContent = document.getElementById('text-import-content');
        const csvContent = document.getElementById('csv-import-content');

        if (tab === 'text-import') {
            textContent.classList.remove('hidden');
            csvContent.classList.add('hidden');
        } else {
            textContent.classList.add('hidden');
            csvContent.classList.remove('hidden');
        }
    }

    handleTextInput() {
        const textArea = document.getElementById('importedText');
        const autoAnalyze = document.getElementById('autoAnalyzeText');

        if (textArea && textArea.value.trim() && autoAnalyze && autoAnalyze.checked) {
            // Auto-analyze as user types (debounced)
            clearTimeout(this.textAnalysisTimeout);
            this.textAnalysisTimeout = setTimeout(() => {
                this.analyzeTextContent(textArea.value);
            }, 1000);
        }
    }

    handleCSVUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
            this.showNotification('Please upload a CSV file.', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const csvText = e.target.result;
                this.parseCSVContent(csvText);
            } catch (error) {
                this.showNotification('Error reading CSV file: ' + error.message, 'error');
            }
        };
        reader.readAsText(file);
    }

    parseCSVContent(csvText) {
        const lines = csvText.split('\n').filter(line => line.trim());
        if (lines.length < 2) {
            this.showNotification('CSV file must have at least a header row and one data row.', 'error');
            return;
        }

        // Parse CSV (simple implementation)
        const headers = this.parseCSVLine(lines[0]);
        const data = [];

        for (let i = 1; i < lines.length; i++) {
            const values = this.parseCSVLine(lines[i]);
            if (values.length === headers.length) {
                const row = {};
                headers.forEach((header, index) => {
                    row[header.trim()] = values[index] ? values[index].trim() : '';
                });
                data.push(row);
            }
        }

        this.importedData.csvData = data;
        this.showCSVPreview(headers, data);
        this.showNotification(`CSV loaded successfully! ${data.length} rows imported.`, 'success');
    }

    parseCSVLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;

        for (let i = 0; i < line.length; i++) {
            const char = line[i];

            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                result.push(current);
                current = '';
            } else {
                current += char;
            }
        }

        result.push(current);
        return result;
    }

    showCSVPreview(headers, data) {
        const preview = document.getElementById('csvPreview');
        const table = document.getElementById('csvPreviewTable');
        const mapping = document.getElementById('columnMapping');

        if (!preview || !table || !mapping) return;

        // Show preview section
        preview.classList.remove('hidden');

        // Create preview table (first 5 rows)
        const previewData = data.slice(0, 5);
        let tableHTML = '<table class="csv-preview-table"><thead><tr>';

        headers.forEach(header => {
            tableHTML += `<th>${header}</th>`;
        });
        tableHTML += '</tr></thead><tbody>';

        previewData.forEach(row => {
            tableHTML += '<tr>';
            headers.forEach(header => {
                tableHTML += `<td>${row[header] || ''}</td>`;
            });
            tableHTML += '</tr>';
        });
        tableHTML += '</tbody></table>';

        if (data.length > 5) {
            tableHTML += `<p><small>Showing first 5 of ${data.length} rows</small></p>`;
        }

        table.innerHTML = tableHTML;

        // Create column mapping interface
        const mappingOptions = [
            { value: '', label: 'Skip Column' },
            { value: 'date', label: 'Date' },
            { value: 'type', label: 'Communication Type' },
            { value: 'subject', label: 'Subject/Title' },
            { value: 'content', label: 'Content/Message' },
            { value: 'sentiment', label: 'Sentiment' },
            { value: 'status', label: 'Status' },
            { value: 'customer_name', label: 'Customer Name' },
            { value: 'priority', label: 'Priority/Urgency' },
            { value: 'category', label: 'Category/Issue Type' }
        ];

        let mappingHTML = '';
        headers.forEach(header => {
            mappingHTML += `
                <div class="mapping-row">
                    <label>${header}:</label>
                    <select class="form-select" data-csv-column="${header}">
                        ${mappingOptions.map(opt =>
                            `<option value="${opt.value}" ${this.guessColumnMapping(header, opt.value) ? 'selected' : ''}>${opt.label}</option>`
                        ).join('')}
                    </select>
                </div>
            `;
        });

        mapping.innerHTML = mappingHTML;
    }

    guessColumnMapping(header, optionValue) {
        const headerLower = header.toLowerCase();
        const mappings = {
            'date': ['date', 'created', 'timestamp', 'time'],
            'type': ['type', 'channel', 'method', 'communication'],
            'subject': ['subject', 'title', 'topic', 'summary'],
            'content': ['content', 'message', 'body', 'text', 'description'],
            'sentiment': ['sentiment', 'mood', 'tone', 'feeling'],
            'status': ['status', 'state', 'resolution'],
            'customer_name': ['customer', 'name', 'client', 'user'],
            'priority': ['priority', 'urgency', 'importance', 'level'],
            'category': ['category', 'issue', 'problem', 'tag']
        };

        return mappings[optionValue] && mappings[optionValue].some(keyword => headerLower.includes(keyword));
    }

    analyzeTextContent(text) {
        if (!text || text.trim().length < 10) return;

        this.importedData.textContent = text;

        // Extract context from text
        const context = this.extractContextFromText(text);
        this.importedData.extractedContext = { ...this.importedData.extractedContext, ...context };
        this.importedData.hasData = true;

        // Show preview
        this.showExtractedContextPreview(context);
    }

    extractContextFromText(text) {
        const context = {
            sentiment: 'neutral',
            previousIssues: [],
            communicationHistory: [],
            customerPreferences: {},
            urgencyIndicators: [],
            productMentions: [],
            pricingConcerns: [],
            technicalIssues: [],
            customerName: '',
            lastInteractionDate: null,
            interactionCount: 0,
            satisfactionLevel: 'unknown'
        };

        const textLower = text.toLowerCase();

        // Sentiment analysis (basic)
        const positiveWords = ['great', 'excellent', 'love', 'perfect', 'amazing', 'satisfied', 'happy', 'pleased'];
        const negativeWords = ['frustrated', 'angry', 'disappointed', 'terrible', 'awful', 'hate', 'upset', 'confused', 'problem', 'issue', 'bug', 'broken'];

        const positiveCount = positiveWords.filter(word => textLower.includes(word)).length;
        const negativeCount = negativeWords.filter(word => textLower.includes(word)).length;

        if (negativeCount > positiveCount && negativeCount > 0) {
            context.sentiment = 'negative';
        } else if (positiveCount > negativeCount && positiveCount > 0) {
            context.sentiment = 'positive';
        }

        // Urgency indicators
        const urgencyWords = ['urgent', 'asap', 'immediately', 'critical', 'emergency', 'priority', 'deadline', 'quickly'];
        context.urgencyIndicators = urgencyWords.filter(word => textLower.includes(word));

        // Pricing concerns
        const pricingWords = ['price', 'cost', 'billing', 'invoice', 'payment', 'charge', 'fee', 'expensive', 'budget'];
        context.pricingConcerns = pricingWords.filter(word => textLower.includes(word));

        // Technical issues
        const techWords = ['bug', 'error', 'broken', 'not working', 'crash', 'slow', 'performance', 'integration', 'api'];
        context.technicalIssues = techWords.filter(word => textLower.includes(word));

        // Extract customer name (basic pattern matching)
        const namePatterns = [
            /from:\s*([^<\n]+)/i,
            /dear\s+([^,\n]+)/i,
            /hi\s+([^,\n]+)/i,
            /hello\s+([^,\n]+)/i
        ];

        for (const pattern of namePatterns) {
            const match = text.match(pattern);
            if (match && match[1]) {
                context.customerName = match[1].trim();
                break;
            }
        }

        // Count interactions (email threads, responses)
        const interactionMarkers = text.match(/from:|to:|subject:|date:/gi);
        context.interactionCount = interactionMarkers ? Math.floor(interactionMarkers.length / 2) : 1;

        // Extract dates (basic)
        const datePattern = /\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{4}/g;
        const dates = text.match(datePattern);
        if (dates && dates.length > 0) {
            context.lastInteractionDate = dates[dates.length - 1];
        }

        // Previous issues extraction
        const issuePatterns = [
            /issue with ([^.!?\n]+)/gi,
            /problem with ([^.!?\n]+)/gi,
            /trouble with ([^.!?\n]+)/gi,
            /concern about ([^.!?\n]+)/gi
        ];

        issuePatterns.forEach(pattern => {
            const matches = [...text.matchAll(pattern)];
            matches.forEach(match => {
                if (match[1] && match[1].trim().length > 3) {
                    context.previousIssues.push(match[1].trim());
                }
            });
        });

        return context;
    }

    showExtractedContextPreview(context) {
        const preview = document.getElementById('dataPreview');
        const contextDiv = document.getElementById('extractedContext');

        if (!preview || !contextDiv) return;

        let html = `
            <div class="context-grid">
                <div class="context-item">
                    <strong>Sentiment:</strong>
                    <span class="sentiment-${context.sentiment}">${context.sentiment.toUpperCase()}</span>
                </div>
                <div class="context-item">
                    <strong>Interaction Count:</strong> ${context.interactionCount}
                </div>
        `;

        if (context.customerName) {
            html += `
                <div class="context-item">
                    <strong>Customer Name:</strong> ${context.customerName}
                </div>
            `;
        }

        if (context.lastInteractionDate) {
            html += `
                <div class="context-item">
                    <strong>Last Interaction:</strong> ${context.lastInteractionDate}
                </div>
            `;
        }

        if (context.urgencyIndicators.length > 0) {
            html += `
                <div class="context-item">
                    <strong>Urgency Indicators:</strong> ${context.urgencyIndicators.join(', ')}
                </div>
            `;
        }

        if (context.pricingConcerns.length > 0) {
            html += `
                <div class="context-item">
                    <strong>Pricing Concerns:</strong> ${context.pricingConcerns.join(', ')}
                </div>
            `;
        }

        if (context.technicalIssues.length > 0) {
            html += `
                <div class="context-item">
                    <strong>Technical Issues:</strong> ${context.technicalIssues.join(', ')}
                </div>
            `;
        }

        if (context.previousIssues.length > 0) {
            html += `
                <div class="context-item">
                    <strong>Previous Issues:</strong>
                    <ul>
                        ${context.previousIssues.slice(0, 3).map(issue => `<li>${issue}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        html += '</div>';
        contextDiv.innerHTML = html;
        preview.classList.remove('hidden');
    }

    previewImportedData() {
        const textArea = document.getElementById('importedText');
        const csvData = this.importedData.csvData;

        if (textArea && textArea.value.trim()) {
            this.analyzeTextContent(textArea.value);
            this.showNotification('Text analysis complete! Review the extracted context below.', 'success');
        } else if (csvData && csvData.length > 0) {
            this.analyzeCSVData();
            this.showNotification('CSV analysis complete! Review the extracted context below.', 'success');
        } else {
            this.showNotification('Please enter text or upload a CSV file first.', 'warning');
        }
    }

    analyzeCSVData() {
        const csvData = this.importedData.csvData;
        if (!csvData || csvData.length === 0) return;

        // Get column mappings
        const mappings = {};
        const selects = document.querySelectorAll('#columnMapping select');
        selects.forEach(select => {
            const csvColumn = select.dataset.csvColumn;
            const mappedTo = select.value;
            if (mappedTo) {
                mappings[mappedTo] = csvColumn;
            }
        });

        // Analyze CSV data based on mappings
        const context = {
            sentiment: 'neutral',
            previousIssues: [],
            communicationHistory: [],
            customerPreferences: {},
            urgencyIndicators: [],
            productMentions: [],
            pricingConcerns: [],
            technicalIssues: [],
            customerName: '',
            lastInteractionDate: null,
            interactionCount: csvData.length,
            satisfactionLevel: 'unknown'
        };

        // Extract customer name
        if (mappings.customer_name) {
            const names = csvData.map(row => row[mappings.customer_name]).filter(Boolean);
            if (names.length > 0) {
                context.customerName = names[0];
            }
        }

        // Extract dates
        if (mappings.date) {
            const dates = csvData.map(row => row[mappings.date]).filter(Boolean);
            if (dates.length > 0) {
                context.lastInteractionDate = dates[dates.length - 1];
            }
        }

        // Analyze content for sentiment and issues
        if (mappings.content) {
            const allContent = csvData.map(row => row[mappings.content]).join(' ').toLowerCase();

            // Sentiment analysis
            const negativeWords = ['frustrated', 'angry', 'disappointed', 'problem', 'issue', 'bug', 'broken'];
            const positiveWords = ['great', 'excellent', 'satisfied', 'happy', 'pleased'];

            const negativeCount = negativeWords.filter(word => allContent.includes(word)).length;
            const positiveCount = positiveWords.filter(word => allContent.includes(word)).length;

            if (negativeCount > positiveCount && negativeCount > 0) {
                context.sentiment = 'negative';
            } else if (positiveCount > negativeCount && positiveCount > 0) {
                context.sentiment = 'positive';
            }

            // Extract issues
            const issueWords = ['billing', 'price', 'cost', 'bug', 'error', 'slow', 'performance'];
            context.previousIssues = issueWords.filter(word => allContent.includes(word));
        }

        // Analyze sentiment column if available
        if (mappings.sentiment) {
            const sentiments = csvData.map(row => row[mappings.sentiment]).filter(Boolean);
            const negativeSentiments = sentiments.filter(s =>
                s.toLowerCase().includes('negative') ||
                s.toLowerCase().includes('angry') ||
                s.toLowerCase().includes('frustrated')
            );

            if (negativeSentiments.length > sentiments.length / 2) {
                context.sentiment = 'negative';
            }
        }

        this.importedData.extractedContext = { ...this.importedData.extractedContext, ...context };
        this.importedData.hasData = true;
        this.showExtractedContextPreview(context);
    }

    applyImportedData() {
        if (!this.importedData.hasData) {
            this.showNotification('No data to apply. Please import and analyze data first.', 'warning');
            return;
        }

        const context = this.importedData.extractedContext;

        // Auto-adjust settings based on imported data
        this.applyContextToSettings(context);

        // Close modal
        this.closeModal('importDataModal');

        // Show success message with applied changes
        this.showImportedDataSummary(context);

        this.showNotification('Imported data applied successfully! Settings have been auto-adjusted.', 'success');

        // Show imported data indicator
        this.showImportedDataIndicator();
    }

    applyContextToSettings(context) {
        // Adjust empathy level based on sentiment
        if (context.sentiment === 'negative') {
            this.empathyLevel = Math.max(7, this.empathyLevel); // High empathy for negative sentiment
        } else if (context.sentiment === 'positive') {
            this.empathyLevel = Math.max(4, this.empathyLevel); // Medium empathy for positive
        }

        // Adjust urgency based on urgency indicators
        if (context.urgencyIndicators && context.urgencyIndicators.length > 0) {
            this.urgencyLevel = Math.max(7, this.urgencyLevel); // High urgency if indicators present
        }

        // Auto-select scenario based on context
        if (context.pricingConcerns && context.pricingConcerns.length > 0) {
            this.selectedScenario = 'upset-pricing';
        } else if (context.technicalIssues && context.technicalIssues.length > 0) {
            this.selectedScenario = 'technical-issue';
        } else if (context.sentiment === 'negative') {
            this.selectedScenario = 'negative-feedback';
        }

        // Auto-select focus areas
        this.selectedFocus = [];
        if (context.pricingConcerns && context.pricingConcerns.length > 0) {
            this.selectedFocus.push('roi', 'cost-savings');
        }
        if (context.technicalIssues && context.technicalIssues.length > 0) {
            this.selectedFocus.push('performance', 'support');
        }

        // Update UI to reflect changes
        this.updateUIFromImportedData();
    }

    updateUIFromImportedData() {
        // Update sliders
        const empathySlider = document.getElementById('empathySlider');
        const urgencySlider = document.getElementById('urgencySlider');

        if (empathySlider) {
            empathySlider.value = this.empathyLevel;
        }
        if (urgencySlider) {
            urgencySlider.value = this.urgencyLevel;
        }

        this.updateSliderValues();

        // Update scenario selector
        const scenarioSelect = document.getElementById('scenario');
        if (scenarioSelect && this.selectedScenario) {
            scenarioSelect.value = this.selectedScenario;
        }

        // Update focus items
        const focusItems = document.querySelectorAll('.focus-item');
        focusItems.forEach(item => {
            const focus = item.dataset.focus;
            if (this.selectedFocus.includes(focus)) {
                item.classList.add('selected');
            } else {
                item.classList.remove('selected');
            }
        });

        this.validateForm();
    }

    showImportedDataSummary(context) {
        let summary = '📊 Applied Changes:\n\n';

        if (context.customerName) {
            summary += `👤 Customer: ${context.customerName}\n`;
        }

        summary += `😊 Empathy Level: ${this.empathyLevel}/10\n`;
        summary += `⚡ Urgency Level: ${this.urgencyLevel}/10\n`;

        if (this.selectedScenario) {
            summary += `📋 Auto-selected Scenario: ${this.getScenarioDisplayName(this.selectedScenario)}\n`;
        }

        if (this.selectedFocus.length > 0) {
            summary += `🎯 Focus Areas: ${this.selectedFocus.join(', ')}\n`;
        }

        if (context.interactionCount > 0) {
            summary += `💬 Previous Interactions: ${context.interactionCount}\n`;
        }

        summary += `\n✨ Content generation will now reference previous communications and context!`;

        // Show in a temporary notification area or alert
        setTimeout(() => {
            alert(summary);
        }, 500);
    }

    clearImportedData() {
        // Reset imported data
        this.importedData = {
            hasData: false,
            textContent: '',
            csvData: [],
            extractedContext: {
                sentiment: 'neutral',
                previousIssues: [],
                communicationHistory: [],
                customerPreferences: {},
                urgencyIndicators: [],
                productMentions: [],
                pricingConcerns: [],
                technicalIssues: [],
                customerName: '',
                lastInteractionDate: null,
                interactionCount: 0,
                satisfactionLevel: 'unknown'
            }
        };

        // Clear UI
        const textArea = document.getElementById('importedText');
        const csvInput = document.getElementById('csvFileInput');
        const preview = document.getElementById('dataPreview');
        const csvPreview = document.getElementById('csvPreview');

        if (textArea) textArea.value = '';
        if (csvInput) csvInput.value = '';
        if (preview) preview.classList.add('hidden');
        if (csvPreview) csvPreview.classList.add('hidden');

        this.showNotification('Imported data cleared successfully.', 'success');

        // Hide imported data indicator
        this.hideImportedDataIndicator();
    }

    showImportedDataIndicator() {
        const indicator = document.getElementById('importedDataIndicator');
        if (indicator) {
            indicator.classList.remove('hidden');
        }
    }

    hideImportedDataIndicator() {
        const indicator = document.getElementById('importedDataIndicator');
        if (indicator) {
            indicator.classList.add('hidden');
        }
    }

    // Custom scenario methods
    loadCustomScenarios() {
        const saved = localStorage.getItem('customScenarios');
        if (saved) {
            this.customScenarios = JSON.parse(saved);
            this.populateCustomScenarios();
        }
    }

    populateCustomScenarios() {
        const group = document.getElementById('customScenariosGroup');
        if (group) {
            group.innerHTML = '';
            this.customScenarios.forEach(scenario => {
                const option = document.createElement('option');
                option.value = scenario.id;
                option.textContent = `${scenario.icon} ${scenario.name}`;
                group.appendChild(option);
            });
        }
    }

    saveCustomScenario() {
        const name = document.getElementById('scenarioName')?.value;
        const category = document.getElementById('scenarioCategory')?.value;
        const description = document.getElementById('scenarioDescription')?.value;

        if (!name) {
            alert('Please enter a scenario name.');
            return;
        }

        const scenario = {
            id: `custom-${Date.now()}`,
            name,
            category,
            description,
            icon: '🎯'
        };

        this.customScenarios.push(scenario);
        localStorage.setItem('customScenarios', JSON.stringify(this.customScenarios));
        this.populateCustomScenarios();
        this.showNotification('Custom scenario saved!');
        this.closeModal('scenarioBuilderModal');
    }

    testCustomScenario() {
        this.showNotification('Scenario testing coming soon!');
    }

    async performAIEnhancement() {
        const enhancementType = document.getElementById('enhancementType')?.value;
        const targetLanguage = document.getElementById('targetLanguage')?.value;
        const content = document.getElementById('enhancementContent')?.value;
        const enhanceButton = document.getElementById('enhanceContent');

        // Validation
        if (!this.settings.openaiKey) {
            this.showNotification('Please configure your OpenAI API key in Settings first.', 'error');
            return;
        }

        if (!content || content.trim() === '') {
            this.showNotification('Please enter content to enhance.', 'error');
            return;
        }

        // Show loading state
        if (enhanceButton) {
            enhanceButton.innerHTML = '⏳ Enhancing...';
            enhanceButton.disabled = true;
        }

        try {
            const enhancedContent = await this.callOpenAIAPI(content, enhancementType, targetLanguage);

            // Validate context usage if imported data exists
            if (this.importedData.hasData) {
                const validationResult = this.validateContextUsage(enhancedContent);
                if (!validationResult.isValid) {
                    // Show warning about context usage
                    this.showNotification(`⚠️ Enhanced content may not fully utilize customer context: ${validationResult.issues.join(', ')}`, 'warning');
                }
            }

            // Update the content in the modal
            document.getElementById('enhancementContent').value = enhancedContent;

            // If we have a current enhancement type, update the original output too
            if (this.currentEnhancementType) {
                const output = document.getElementById(`${this.currentEnhancementType}Output`);
                if (output) {
                    output.innerHTML = `
                        <div style="line-height: 1.6; color: #374151; font-size: 14px;">
                            ${enhancedContent.replace(/\n/g, '<br>')}
                        </div>
                    `;
                }
            }

            // Show context-aware success message
            const contextMessage = this.importedData.hasData ?
                'Content enhanced with customer context!' :
                'Content enhanced successfully!';
            this.showNotification(contextMessage, 'success');

        } catch (error) {
            console.error('AI Enhancement Error:', error);
            this.showNotification(`Enhancement failed: ${error.message}`, 'error');
        } finally {
            // Reset button state
            if (enhanceButton) {
                enhanceButton.innerHTML = '🚀 Enhance Content';
                enhanceButton.disabled = false;
            }
        }
    }

    async callOpenAIAPI(content, enhancementType, targetLanguage) {
        const prompt = this.buildEnhancementPrompt(content, enhancementType, targetLanguage);

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.settings.openaiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-4o',
                messages: [
                    {
                        role: 'system',
                        content: this.buildSystemMessage()
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: 1000,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
        }

        const data = await response.json();

        if (!data.choices || !data.choices[0] || !data.choices[0].message) {
            throw new Error('Invalid response format from OpenAI API');
        }

        return data.choices[0].message.content.trim();
    }

    buildEnhancementPrompt(content, enhancementType, targetLanguage) {
        const languageNames = {
            'en': 'English',
            'es': 'Spanish',
            'fr': 'French',
            'de': 'German',
            'it': 'Italian',
            'pt': 'Portuguese'
        };

        // Build context from imported data
        const contextSection = this.buildCustomerContextSection();

        // Build configuration context
        const configSection = this.buildConfigurationContext();

        const basePrompt = `Please enhance the following customer service content with full awareness of the customer context and configuration:\n\n"${content}"\n\n`;

        let enhancementInstructions = '';

        // Build context-specific enhancement instructions
        const hasContext = this.importedData.hasData;
        const context = hasContext ? this.importedData.extractedContext : null;

        switch (enhancementType) {
            case 'tone':
                if (hasContext) {
                    enhancementInstructions = `🎯 TONE ENHANCEMENT WITH CUSTOMER CONTEXT:

MANDATORY REQUIREMENTS:
• Address ${context.customerName || '[Customer Name]'} by name multiple times
• Match the ${context.sentiment.toUpperCase()} sentiment with appropriate tone
• Reference their previous interactions to show relationship continuity
• Acknowledge specific issues: ${context.previousIssues?.slice(0, 2).join(', ') || 'their concerns'}
• Use ${context.urgencyIndicators?.length > 0 ? 'urgent, immediate' : 'professional, measured'} language

The enhanced tone must feel like it comes from someone who has been personally managing ${context.customerName || 'this customer'}'s account and knows their history intimately.`;
                } else {
                    enhancementInstructions = 'Adjust the tone to be more balanced - professional yet warm and approachable. Maintain the core message while improving the emotional resonance.';
                }
                break;

            case 'clarity':
                if (hasContext) {
                    enhancementInstructions = `🎯 CLARITY ENHANCEMENT WITH CUSTOMER CONTEXT:

MANDATORY REQUIREMENTS:
• Use ${context.customerName || '[Customer Name]'}'s name naturally throughout
• Reference their specific issues (${context.previousIssues?.slice(0, 2).join(', ') || 'previous concerns'}) to provide relevant clarity
• Build upon their ${context.interactionCount > 1 ? context.interactionCount + ' previous interactions' : 'communication history'}
• Address their ${context.sentiment} sentiment with appropriate clarity approach
• Make complex concepts clear while showing you understand their specific situation

The enhanced content must demonstrate intimate knowledge of ${context.customerName || 'this customer'}'s journey and specific challenges.`;
                } else {
                    enhancementInstructions = 'Improve the clarity and readability. Make the message more concise, remove jargon, and ensure the key points are easy to understand.';
                }
                break;

            case 'professional':
                if (hasContext) {
                    enhancementInstructions = `🎯 PROFESSIONAL ENHANCEMENT WITH CUSTOMER CONTEXT:

MANDATORY REQUIREMENTS:
• Address ${context.customerName || '[Customer Name]'} with professional respect throughout
• Reference their business relationship and ${context.interactionCount > 1 ? 'ongoing partnership' : 'engagement'}
• Acknowledge their specific concerns: ${context.previousIssues?.slice(0, 2).join(', ') || 'business needs'}
• Match professionalism to their ${context.sentiment} sentiment (${context.sentiment === 'negative' ? 'apologetic professionalism' : 'confident professionalism'})
• Demonstrate expertise while showing personal attention to their unique situation

The enhanced content must reflect a professional who has been personally invested in ${context.customerName || 'this customer'}'s success.`;
                } else {
                    enhancementInstructions = 'Make the content more professional and polished. Use formal language, proper business terminology, and maintain a respectful, authoritative tone.';
                }
                break;

            case 'empathetic':
                if (hasContext) {
                    enhancementInstructions = `🎯 EMPATHETIC ENHANCEMENT WITH CUSTOMER CONTEXT:

MANDATORY REQUIREMENTS:
• Use ${context.customerName || '[Customer Name]'}'s name with genuine care and concern
• Deeply acknowledge their ${context.sentiment} sentiment and emotional state
• Reference specific struggles: ${context.previousIssues?.slice(0, 2).join(', ') || 'their challenges'}
• Show understanding of their ${context.interactionCount > 1 ? 'ongoing journey' : 'current situation'}
• ${context.urgencyIndicators?.length > 0 ? 'Respond to their urgency with immediate empathy and action' : 'Provide thoughtful, caring support'}

The enhanced content must feel like it comes from someone who genuinely cares about ${context.customerName || 'this customer'} and has been emotionally invested in their success.`;
                } else {
                    enhancementInstructions = 'Make the content more empathetic and understanding. Show genuine care for the customer\'s situation, acknowledge their feelings, and demonstrate that you truly want to help.';
                }
                break;

            case 'actionable':
                if (hasContext) {
                    enhancementInstructions = `🎯 ACTIONABLE ENHANCEMENT WITH CUSTOMER CONTEXT:

MANDATORY REQUIREMENTS:
• Address ${context.customerName || '[Customer Name]'} with specific, personalized action steps
• Build upon their ${context.interactionCount > 1 ? 'previous conversations and agreed actions' : 'current needs'}
• Provide solutions for their specific issues: ${context.previousIssues?.slice(0, 2).join(', ') || 'their concerns'}
• Match urgency to their indicators: ${context.urgencyIndicators?.length > 0 ? 'immediate, time-sensitive actions' : 'thoughtful, strategic steps'}
• Reference what you've learned about their situation to provide relevant next steps

The enhanced content must include actions that show deep understanding of ${context.customerName || 'this customer'}'s specific situation and history.`;
                } else {
                    enhancementInstructions = 'Make the content more actionable with clear next steps. Include specific actions the customer can take, timelines, and what they can expect from you.';
                }
                break;

            case 'variations':
                if (hasContext) {
                    enhancementInstructions = `🎯 VARIATIONS WITH CUSTOMER CONTEXT:

MANDATORY REQUIREMENTS FOR ALL 3 VERSIONS:
• Each version MUST use ${context.customerName || '[Customer Name]'}'s name multiple times
• Each version MUST reference their ${context.sentiment} sentiment differently
• Each version MUST acknowledge their specific issues: ${context.previousIssues?.slice(0, 2).join(', ') || 'their concerns'}
• Each version MUST show awareness of their ${context.interactionCount > 1 ? 'interaction history' : 'current situation'}

Version 1: Focus on relationship continuity and history
Version 2: Emphasize empathy and understanding of their situation
Version 3: Highlight solutions and forward momentum

All versions must feel like they come from someone who knows ${context.customerName || 'this customer'} personally and has been managing their account.`;
                } else {
                    enhancementInstructions = 'Generate 3 different variations of this content, each with a slightly different approach but maintaining the same core message. Label them as "Version 1:", "Version 2:", and "Version 3:".';
                }
                break;

            default:
                if (hasContext) {
                    enhancementInstructions = `🎯 GENERAL ENHANCEMENT WITH CUSTOMER CONTEXT:

MANDATORY REQUIREMENTS:
• Use ${context.customerName || '[Customer Name]'}'s name naturally throughout the response
• Reference their ${context.sentiment} sentiment and respond appropriately
• Acknowledge their specific issues: ${context.previousIssues?.slice(0, 2).join(', ') || 'previous concerns'}
• Build upon their ${context.interactionCount > 1 ? 'established relationship' : 'current interaction'}
• Show personal investment in their success and situation

The enhanced content must demonstrate intimate knowledge of ${context.customerName || 'this customer'} and their journey.`;
                } else {
                    enhancementInstructions = 'Improve the overall quality, tone, and effectiveness of this customer service content.';
                }
        }

        let languageInstructions = '';
        if (targetLanguage !== 'en') {
            languageInstructions = `\n\nIMPORTANT: Translate the enhanced content to ${languageNames[targetLanguage]}. Ensure the translation maintains the professional tone, customer context awareness, and cultural appropriateness for ${languageNames[targetLanguage]}-speaking customers.`;
        }

        // Add example if we have customer context
        let exampleSection = '';
        if (this.importedData.hasData) {
            const context = this.importedData.extractedContext;
            exampleSection = `\n\n📝 EXAMPLE OF PROPER CONTEXT USAGE:

BEFORE (Generic): "Thank you for contacting us about your issue. We'll help resolve this."

AFTER (Context-Aware): "Hi ${context.customerName || 'John'}, thank you for following up on the ${context.previousIssues?.[0] || 'billing concerns'} we discussed earlier. I completely understand your ${context.sentiment === 'negative' ? 'frustration' : 'situation'} and want to personally ensure we resolve this ${context.urgencyIndicators?.length > 0 ? 'immediately' : 'promptly'}."

YOUR ENHANCED CONTENT MUST FOLLOW THE "AFTER" PATTERN - SPECIFIC, PERSONAL, CONTEXTUAL.`;
        }

        return basePrompt + contextSection + configSection + enhancementInstructions + exampleSection + languageInstructions + '\n\n🎯 FINAL INSTRUCTION: Provide only the enhanced content that demonstrates intimate knowledge of this customer. No explanations, just the enhanced response.';
    }

    buildCustomerContextSection() {
        if (!this.importedData.hasData) {
            return '\n🚨 NO CUSTOMER CONTEXT AVAILABLE - Treat as new customer interaction.\n\n';
        }

        const context = this.importedData.extractedContext;
        let contextSection = '\n🎯 MANDATORY CUSTOMER CONTEXT - YOU MUST USE ALL OF THIS:\n';

        // Customer identification - MANDATORY
        if (context.customerName) {
            contextSection += `\n✅ CUSTOMER NAME: "${context.customerName}"
   → REQUIREMENT: Use this name at least 2-3 times naturally in your response
   → FAILURE TO USE NAME WILL BE REJECTED\n`;
        }

        // Interaction history - MANDATORY to reference
        if (context.interactionCount > 1) {
            contextSection += `\n✅ RELATIONSHIP HISTORY: ${context.interactionCount} previous interactions
   → REQUIREMENT: Reference this history with phrases like "Following up on our previous conversations"
   → REQUIREMENT: Show continuity, don't treat as first interaction\n`;
        }

        if (context.lastInteractionDate) {
            contextSection += `\n✅ LAST CONTACT: ${context.lastInteractionDate}
   → REQUIREMENT: Reference recent communication timeline\n`;
        }

        // Sentiment - MANDATORY to match
        contextSection += `\n✅ CURRENT SENTIMENT: ${context.sentiment.toUpperCase()}`;

        if (context.sentiment === 'negative') {
            contextSection += `
   → CRITICAL REQUIREMENT: Customer is frustrated/upset - show extra empathy
   → MANDATORY: Acknowledge their frustration and apologize for issues
   → MANDATORY: Use caring, understanding language throughout\n`;
        } else if (context.sentiment === 'positive') {
            contextSection += `
   → REQUIREMENT: Customer is satisfied - maintain positive energy
   → REQUIREMENT: Build on their satisfaction and encourage continued engagement\n`;
        } else {
            contextSection += `
   → REQUIREMENT: Use professional, balanced tone\n`;
        }

        // Previous issues - MANDATORY to acknowledge
        if (context.previousIssues && context.previousIssues.length > 0) {
            contextSection += `\n✅ PREVIOUS ISSUES TO ACKNOWLEDGE:`;
            context.previousIssues.slice(0, 3).forEach((issue, index) => {
                contextSection += `\n   ${index + 1}. "${issue}"`;
            });
            contextSection += `
   → CRITICAL REQUIREMENT: Reference at least one of these issues specifically
   → MANDATORY: Show you've been following their case and understand their journey\n`;
        }

        // Urgency - MANDATORY to address
        if (context.urgencyIndicators && context.urgencyIndicators.length > 0) {
            contextSection += `\n✅ URGENCY INDICATORS: ${context.urgencyIndicators.join(', ')}
   → CRITICAL REQUIREMENT: Customer needs immediate attention
   → MANDATORY: Use urgent language, immediate action words, prioritize their request
   → MANDATORY: Provide specific timelines and immediate next steps\n`;
        }

        // Specific concerns - MANDATORY to address
        if (context.pricingConcerns && context.pricingConcerns.length > 0) {
            contextSection += `\n✅ PRICING/BILLING CONCERNS: ${context.pricingConcerns.join(', ')}
   → MANDATORY: Address pricing transparency, provide value justification
   → REQUIREMENT: Show understanding of their budget concerns\n`;
        }

        if (context.technicalIssues && context.technicalIssues.length > 0) {
            contextSection += `\n✅ TECHNICAL ISSUES: ${context.technicalIssues.join(', ')}
   → MANDATORY: Provide technical solutions and demonstrate expertise
   → REQUIREMENT: Show you understand their technical challenges\n`;
        }

        // Final requirements
        contextSection += `\n🚨 FINAL CONTEXT REQUIREMENTS:
• Your response MUST feel like it comes from someone who knows ${context.customerName || 'this customer'} personally
• You MUST reference their specific situation, not write generic responses
• You MUST show awareness of their ${context.sentiment} emotional state
• You MUST demonstrate continuity from previous interactions
• FAILURE TO INCORPORATE THIS CONTEXT WILL RESULT IN REJECTION\n\n`;

        return contextSection;
    }

    validateContextUsage(enhancedContent) {
        if (!this.importedData.hasData) {
            return { isValid: true, issues: [] };
        }

        const context = this.importedData.extractedContext;
        const contentLower = enhancedContent.toLowerCase();
        const issues = [];

        // Check if customer name is used
        if (context.customerName) {
            const nameUsed = contentLower.includes(context.customerName.toLowerCase());
            if (!nameUsed) {
                issues.push(`Customer name "${context.customerName}" not used`);
            }
        }

        // Check if previous issues are referenced
        if (context.previousIssues && context.previousIssues.length > 0) {
            const issuesReferenced = context.previousIssues.some(issue =>
                contentLower.includes(issue.toLowerCase()) ||
                contentLower.includes('previous') ||
                contentLower.includes('earlier') ||
                contentLower.includes('discussed')
            );
            if (!issuesReferenced) {
                issues.push('Previous issues not referenced');
            }
        }

        // Check if sentiment is reflected
        if (context.sentiment === 'negative') {
            const empathyWords = ['understand', 'sorry', 'apologize', 'frustration', 'concern', 'empathy'];
            const hasEmpathy = empathyWords.some(word => contentLower.includes(word));
            if (!hasEmpathy) {
                issues.push('Negative sentiment not addressed with empathy');
            }
        }

        // Check if urgency is addressed
        if (context.urgencyIndicators && context.urgencyIndicators.length > 0) {
            const urgencyWords = ['immediate', 'urgent', 'priority', 'quickly', 'asap', 'right away'];
            const hasUrgency = urgencyWords.some(word => contentLower.includes(word));
            if (!hasUrgency) {
                issues.push('Urgency indicators not addressed');
            }
        }

        // Check for relationship continuity
        if (context.interactionCount > 1) {
            const continuityWords = ['previous', 'earlier', 'discussed', 'following up', 'continue', 'ongoing'];
            const hasContinuity = continuityWords.some(word => contentLower.includes(word));
            if (!hasContinuity) {
                issues.push('Previous interactions not referenced');
            }
        }

        return {
            isValid: issues.length === 0,
            issues: issues
        };
    }

    async openChatGPTDirect() {
        const chatgptButton = document.getElementById('chatgptDirect');

        // Show loading state
        if (chatgptButton) {
            chatgptButton.innerHTML = '⏳ Opening...';
            chatgptButton.disabled = true;
        }

        try {
            // Get the current content from the enhancement modal or active tab
            let content = document.getElementById('enhancementContent')?.value;

            // If no content in modal, get from active tab
            if (!content || content.trim() === '') {
                const activeOutput = document.getElementById(`${this.activeTab}Output`);
                if (activeOutput) {
                    content = activeOutput.textContent || activeOutput.innerText || '';
                }
            }

            // If still no content, get from current generation
            if (!content || content.trim() === '') {
                content = this.createResponse(this.activeTab);
                // Remove HTML tags for plain text
                content = content.replace(/<[^>]*>/g, '').replace(/\n\s*\n/g, '\n').trim();
            }

            if (!content || content.trim() === '') {
                this.showNotification('No content available to send to ChatGPT. Please generate content first.', 'warning');
                return;
            }

            // Build the ChatGPT prompt
            const chatGPTPrompt = this.buildChatGPTPrompt(content);

            // Show preview and confirm
            const shouldProceed = await this.showChatGPTPreview(chatGPTPrompt);

            if (!shouldProceed) {
                return;
            }

            // Copy to clipboard for easy pasting
            await this.copyToClipboard(chatGPTPrompt);

            // Open ChatGPT in new tab
            window.open('https://chat.openai.com/', '_blank');

            // Show success notification with instructions
            this.showNotification('ChatGPT opened! Your content with customer context has been copied to clipboard. Paste with Ctrl+V in ChatGPT.', 'success');

            // Close the enhancement modal
            this.closeModal('aiEnhanceModal');

        } catch (error) {
            console.error('ChatGPT Direct Error:', error);
            this.showNotification(`Failed to open ChatGPT: ${error.message}`, 'error');
        } finally {
            // Reset button state
            if (chatgptButton) {
                setTimeout(() => {
                    chatgptButton.innerHTML = '💬 ChatGPT Direct';
                    chatgptButton.disabled = false;
                }, 1000);
            }
        }
    }

    buildChatGPTPrompt(content) {
        const contentType = {
            'email': 'customer service email',
            'call': 'customer service call script',
            'nudge': 'in-app customer nudge message'
        }[this.activeTab] || 'customer service content';

        let prompt = `Please enhance and improve this ${contentType}:\n\n"${content}"\n\n`;

        // Add customer context if available
        if (this.importedData.hasData) {
            const context = this.importedData.extractedContext;

            prompt += `IMPORTANT CUSTOMER CONTEXT:\n`;

            if (context.customerName) {
                prompt += `• Customer Name: ${context.customerName}\n`;
            }

            if (context.interactionCount > 1) {
                prompt += `• Previous Interactions: ${context.interactionCount} conversations\n`;
            }

            prompt += `• Current Sentiment: ${context.sentiment.toUpperCase()}\n`;

            if (context.previousIssues && context.previousIssues.length > 0) {
                prompt += `• Previous Issues: ${context.previousIssues.slice(0, 3).join(', ')}\n`;
            }

            if (context.urgencyIndicators && context.urgencyIndicators.length > 0) {
                prompt += `• Urgency Level: High (${context.urgencyIndicators.join(', ')})\n`;
            }

            if (context.pricingConcerns && context.pricingConcerns.length > 0) {
                prompt += `• Pricing Concerns: ${context.pricingConcerns.join(', ')}\n`;
            }

            if (context.technicalIssues && context.technicalIssues.length > 0) {
                prompt += `• Technical Issues: ${context.technicalIssues.join(', ')}\n`;
            }

            prompt += `\nPlease enhance this content while:\n`;
            prompt += `• Using the customer's name (${context.customerName || '[Customer Name]'}) naturally throughout\n`;
            prompt += `• Referencing their ${context.sentiment} sentiment appropriately\n`;
            prompt += `• Acknowledging their previous issues and interaction history\n`;
            prompt += `• Matching the ${context.urgencyIndicators?.length > 0 ? 'urgent' : 'professional'} tone they need\n`;
            prompt += `• Making it feel personal and contextually aware\n\n`;
        } else {
            prompt += `Please enhance this content to be more:\n`;
            prompt += `• Professional and empathetic\n`;
            prompt += `• Clear and actionable\n`;
            prompt += `• Engaging and customer-focused\n\n`;
        }

        // Add configuration context
        prompt += `CURRENT CONFIGURATION:\n`;
        prompt += `• Empathy Level: ${this.empathyLevel}/10\n`;
        prompt += `• Urgency Level: ${this.urgencyLevel}/10\n`;
        prompt += `• Customer Segment: ${this.customerSegment.toUpperCase()}\n`;

        if (this.selectedFocus && this.selectedFocus.length > 0) {
            prompt += `• Focus Areas: ${this.selectedFocus.join(', ')}\n`;
        }

        if (this.successOutcome) {
            prompt += `• Desired Outcome: ${this.successOutcome}\n`;
        }

        prompt += `\nPlease provide an enhanced version that incorporates all this context and maintains the appropriate tone and style.`;

        return prompt;
    }

    async copyToClipboard(text) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                // Use modern clipboard API
                await navigator.clipboard.writeText(text);
            } else {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = text;
                textArea.style.position = 'fixed';
                textArea.style.left = '-999999px';
                textArea.style.top = '-999999px';
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                document.execCommand('copy');
                textArea.remove();
            }
        } catch (error) {
            console.warn('Failed to copy to clipboard:', error);
        }
    }

    async showChatGPTPreview(prompt) {
        return new Promise((resolve) => {
            // Create preview modal content
            const previewContent = `
                <div style="max-width: 600px;">
                    <h3 style="margin-bottom: 15px;">📋 ChatGPT Prompt Preview</h3>
                    <p style="margin-bottom: 15px; color: #6b7280; font-size: 14px;">
                        This content will be copied to your clipboard and ChatGPT will open in a new tab:
                    </p>
                    <div style="background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 6px; padding: 15px; max-height: 300px; overflow-y: auto; font-family: monospace; font-size: 12px; line-height: 1.4; white-space: pre-wrap; margin-bottom: 20px;">
${prompt}
                    </div>
                    <div style="display: flex; gap: 10px; justify-content: flex-end;">
                        <button id="chatgptPreviewCancel" style="padding: 8px 16px; border: 1px solid #d1d5db; background: white; border-radius: 4px; cursor: pointer;">Cancel</button>
                        <button id="chatgptPreviewConfirm" style="padding: 8px 16px; background: #10a37f; color: white; border: none; border-radius: 4px; cursor: pointer;">Open ChatGPT</button>
                    </div>
                </div>
            `;

            // Create and show modal
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
            `;

            const modalContent = document.createElement('div');
            modalContent.style.cssText = `
                background: white;
                border-radius: 8px;
                padding: 20px;
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
                max-width: 90vw;
                max-height: 90vh;
                overflow-y: auto;
            `;

            modalContent.innerHTML = previewContent;
            modal.appendChild(modalContent);
            document.body.appendChild(modal);

            // Add event listeners
            const cancelBtn = modalContent.querySelector('#chatgptPreviewCancel');
            const confirmBtn = modalContent.querySelector('#chatgptPreviewConfirm');

            const cleanup = () => {
                document.body.removeChild(modal);
            };

            cancelBtn.addEventListener('click', () => {
                cleanup();
                resolve(false);
            });

            confirmBtn.addEventListener('click', () => {
                cleanup();
                resolve(true);
            });

            // Close on backdrop click
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    cleanup();
                    resolve(false);
                }
            });
        });
    }

    buildConfigurationContext() {
        let configSection = '--- CURRENT CONFIGURATION ---\n';

        // Scenario context
        if (this.selectedScenario) {
            const scenarioName = this.getScenarioDisplayName(this.selectedScenario);
            configSection += `Scenario: ${scenarioName}\n`;
        }

        // Empathy and urgency levels
        configSection += `Empathy Level: ${this.empathyLevel}/10 (${this.getEmpathyDescription()})\n`;
        configSection += `Urgency Level: ${this.urgencyLevel}/10 (${this.getUrgencyDescription()})\n`;

        // Customer segment
        configSection += `Customer Segment: ${this.customerSegment.toUpperCase()}\n`;
        configSection += `Segment Guidance: ${this.getSegmentGuidance()}\n`;

        // Communication style
        configSection += `Communication Style: ${this.commStyle}\n`;

        // Focus areas
        if (this.selectedFocus && this.selectedFocus.length > 0) {
            configSection += `Focus Areas: ${this.selectedFocus.join(', ')}\n`;
            configSection += `Value Propositions to Emphasize: ${this.getSelectedValuePropositions()}\n`;
        }

        // Success outcome
        if (this.successOutcome) {
            configSection += `Desired Outcome: ${this.successOutcome}\n`;
        }

        configSection += `\nCONFIGURATION GUIDANCE:\n`;
        configSection += `- Maintain empathy level of ${this.empathyLevel}/10 throughout the response.\n`;
        configSection += `- Reflect urgency level of ${this.urgencyLevel}/10 in timing and action words.\n`;
        configSection += `- Use ${this.customerSegment} appropriate language complexity and business focus.\n`;

        if (this.selectedFocus && this.selectedFocus.length > 0) {
            configSection += `- Incorporate these value propositions: ${this.getSelectedValuePropositions()}\n`;
        }

        configSection += '\n';

        return configSection;
    }

    getEmpathyDescription() {
        if (this.empathyLevel <= 3) return 'Direct and professional';
        if (this.empathyLevel <= 7) return 'Warm and understanding';
        return 'Deeply caring and compassionate';
    }

    getUrgencyDescription() {
        if (this.urgencyLevel <= 3) return 'Casual follow-up';
        if (this.urgencyLevel <= 7) return 'Important matter';
        return 'Urgent attention required';
    }

    getSegmentGuidance() {
        const guidance = {
            'smb': 'Simple, practical language. Focus on quick wins and friendly tone.',
            'mid-market': 'Professional, consultative approach. Moderate complexity, scalable solutions.',
            'enterprise': 'Sophisticated, executive-level communication. Strategic partnerships focus.'
        };
        return guidance[this.customerSegment] || guidance['smb'];
    }

    getSelectedValuePropositions() {
        const focusValueProps = {
            'roi': 'demonstrable return on investment and cost savings',
            'cost-savings': 'significant cost reduction and budget optimization',
            'efficiency': 'streamlined operations and improved productivity',
            'scalability': 'seamless growth and expansion capabilities',
            'integration': 'smooth integration with existing systems',
            'support': 'dedicated support and customer success partnership',
            'security': 'enterprise-grade security and compliance',
            'performance': 'optimal performance and reliability',
            'innovation': 'cutting-edge features and future-ready solutions'
        };

        return this.selectedFocus.map(f => focusValueProps[f]).filter(Boolean).join(', ') ||
               'improved efficiency and customer satisfaction';
    }

    buildSystemMessage() {
        if (!this.importedData.hasData) {
            return `You are an expert customer success communication specialist. Enhance the provided customer service content to be more professional, empathetic, and effective while maintaining the core message and intent.`;
        }

        const context = this.importedData.extractedContext;

        let systemMessage = `You are an expert customer success communication specialist with access to detailed customer context. You MUST enhance the provided content while incorporating ALL available customer information.

🎯 MANDATORY REQUIREMENTS - YOU MUST:
1. Use the customer's name "${context.customerName || '[Customer Name]'}" at least 2-3 times naturally throughout the response
2. Reference their previous interactions and communication history explicitly
3. Acknowledge specific issues they've mentioned in past conversations
4. Match your tone to their current sentiment (${context.sentiment.toUpperCase()})
5. Address their urgency level appropriately
6. Build upon the established relationship rather than starting fresh

📋 CUSTOMER PROFILE YOU MUST REFERENCE:`;

        // Customer identification - MANDATORY
        if (context.customerName) {
            systemMessage += `\n✅ Customer Name: ${context.customerName} (USE THIS NAME MULTIPLE TIMES)`;
        }

        // Interaction history - MANDATORY to reference
        if (context.interactionCount > 1) {
            systemMessage += `\n✅ Relationship History: ${context.interactionCount} previous interactions (REFERENCE THIS HISTORY)`;
            systemMessage += `\n   → Use phrases like "Following up on our previous conversations" or "As we discussed earlier"`;
        }

        // Sentiment - MANDATORY to reflect
        systemMessage += `\n✅ Current Sentiment: ${context.sentiment.toUpperCase()} (MATCH THIS TONE)`;
        if (context.sentiment === 'negative') {
            systemMessage += `\n   → CRITICAL: Show extra empathy, acknowledge their frustration, apologize for issues`;
        } else if (context.sentiment === 'positive') {
            systemMessage += `\n   → Build on their satisfaction, maintain positive energy, encourage continued engagement`;
        }

        // Previous issues - MANDATORY to acknowledge
        if (context.previousIssues && context.previousIssues.length > 0) {
            systemMessage += `\n✅ Previous Issues to ACKNOWLEDGE: ${context.previousIssues.slice(0, 3).join(', ')}`;
            systemMessage += `\n   → MUST reference these specific issues to show you've been following their case`;
        }

        // Urgency - MANDATORY to address
        if (context.urgencyIndicators && context.urgencyIndicators.length > 0) {
            systemMessage += `\n✅ Urgency Indicators: ${context.urgencyIndicators.join(', ')} (RESPOND WITH URGENCY)`;
            systemMessage += `\n   → Use immediate action language, prioritize their request, show urgency in response`;
        }

        // Specific concerns - MANDATORY to address
        if (context.pricingConcerns && context.pricingConcerns.length > 0) {
            systemMessage += `\n✅ Pricing Concerns: ${context.pricingConcerns.join(', ')} (ADDRESS DIRECTLY)`;
        }

        if (context.technicalIssues && context.technicalIssues.length > 0) {
            systemMessage += `\n✅ Technical Issues: ${context.technicalIssues.join(', ')} (PROVIDE SOLUTIONS)`;
        }

        systemMessage += `\n\n🚨 CRITICAL ENHANCEMENT RULES:
• The enhanced content MUST feel like it's from someone who knows ${context.customerName || 'this customer'} personally
• NEVER write generic responses - always reference their specific situation
• ALWAYS acknowledge their ${context.sentiment} sentiment in your tone
• MUST reference at least one previous issue or interaction
• Use their name naturally, not just in greeting/closing
• Show continuity from previous conversations
• Demonstrate you've been following their journey

❌ FAILURE TO INCORPORATE CUSTOMER CONTEXT WILL RESULT IN REJECTION
✅ SUCCESS MEANS EVERY SENTENCE SHOWS AWARENESS OF THEIR SPECIFIC SITUATION`;

        return systemMessage;
    }

    updateAIContextIndicator() {
        const indicator = document.getElementById('aiContextIndicator');
        const details = document.getElementById('aiContextDetails');

        if (!indicator || !details) return;

        if (!this.importedData.hasData) {
            indicator.classList.add('hidden');
            return;
        }

        const context = this.importedData.extractedContext;
        let contextHTML = '';

        // Customer identification
        if (context.customerName) {
            contextHTML += `
                <div class="context-item-ai">
                    <span class="context-bullet">👤</span>
                    <span>Customer: <span class="context-highlight">${context.customerName}</span></span>
                </div>
            `;
        }

        // Interaction history
        if (context.interactionCount > 1) {
            contextHTML += `
                <div class="context-item-ai">
                    <span class="context-bullet">💬</span>
                    <span>Previous interactions: <span class="context-highlight">${context.interactionCount} conversations</span></span>
                </div>
            `;
        }

        // Sentiment
        const sentimentEmoji = {
            'positive': '😊',
            'negative': '😟',
            'neutral': '😐'
        };

        contextHTML += `
            <div class="context-item-ai">
                <span class="context-bullet">${sentimentEmoji[context.sentiment] || '😐'}</span>
                <span>Sentiment: <span class="context-highlight">${context.sentiment.toUpperCase()}</span></span>
            </div>
        `;

        // Previous issues
        if (context.previousIssues && context.previousIssues.length > 0) {
            contextHTML += `
                <div class="context-item-ai">
                    <span class="context-bullet">⚠️</span>
                    <span>Previous issues: <span class="context-highlight">${context.previousIssues.slice(0, 2).join(', ')}</span></span>
                </div>
            `;
        }

        // Urgency indicators
        if (context.urgencyIndicators && context.urgencyIndicators.length > 0) {
            contextHTML += `
                <div class="context-item-ai">
                    <span class="context-bullet">⚡</span>
                    <span>Urgency: <span class="context-highlight">${context.urgencyIndicators.join(', ')}</span></span>
                </div>
            `;
        }

        // Configuration context
        contextHTML += `
            <div class="context-item-ai">
                <span class="context-bullet">⚙️</span>
                <span>Config: <span class="context-highlight">Empathy ${this.empathyLevel}/10, Urgency ${this.urgencyLevel}/10, ${this.customerSegment.toUpperCase()}</span></span>
            </div>
        `;

        if (contextHTML) {
            details.innerHTML = contextHTML;
            indicator.classList.remove('hidden');
        } else {
            indicator.classList.add('hidden');
        }
    }

    setupContextPreview() {
        const previewSection = document.getElementById('contextPreviewSection');
        const previewToggle = document.getElementById('contextPreviewToggle');
        const previewContent = document.getElementById('contextPreviewContent');
        const previewText = document.getElementById('contextPreviewText');

        if (!previewSection || !previewToggle || !previewContent || !previewText) return;

        // Show preview section if we have imported data
        if (this.importedData.hasData) {
            previewSection.classList.remove('hidden');

            // Generate preview of what will be sent to AI
            const sampleContent = document.getElementById('enhancementContent')?.value || '[Your content will appear here]';
            const contextSection = this.buildCustomerContextSection();
            const configSection = this.buildConfigurationContext();

            const previewPrompt = `Please enhance the following customer service content with full awareness of the customer context and configuration:

"${sampleContent}"

${contextSection}${configSection}

[Enhancement instructions will be added based on selected type]

Provide only the enhanced content without additional explanations or formatting.`;

            previewText.textContent = previewPrompt;
        } else {
            previewSection.classList.add('hidden');
        }

        // Setup toggle functionality
        previewToggle.addEventListener('click', () => {
            const isExpanded = previewContent.classList.contains('hidden');

            if (isExpanded) {
                previewContent.classList.remove('hidden');
                previewToggle.classList.add('expanded');
            } else {
                previewContent.classList.add('hidden');
                previewToggle.classList.remove('expanded');
            }
        });

        // Update preview when content changes
        const contentTextarea = document.getElementById('enhancementContent');
        if (contentTextarea) {
            contentTextarea.addEventListener('input', () => {
                if (this.importedData.hasData && !previewContent.classList.contains('hidden')) {
                    const updatedContent = contentTextarea.value || '[Your content will appear here]';
                    const contextSection = this.buildCustomerContextSection();
                    const configSection = this.buildConfigurationContext();

                    const updatedPrompt = `Please enhance the following customer service content with full awareness of the customer context and configuration:

"${updatedContent}"

${contextSection}${configSection}

[Enhancement instructions will be added based on selected type]

Provide only the enhanced content without additional explanations or formatting.`;

                    previewText.textContent = updatedPrompt;
                }
            });
        }
    }

    async testOpenAIConnection() {
        const apiKeyInput = document.getElementById('openaiKey');
        const testButton = document.getElementById('testApiKey');
        const apiKey = apiKeyInput?.value?.trim();

        if (!apiKey) {
            this.showNotification('Please enter an API key first.', 'warning');
            return;
        }

        if (!apiKey.startsWith('sk-')) {
            this.showNotification('API key should start with "sk-"', 'warning');
            return;
        }

        // Show loading state
        if (testButton) {
            testButton.innerHTML = '⏳ Testing...';
            testButton.disabled = true;
        }

        try {
            const response = await fetch('https://api.openai.com/v1/models', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                this.showNotification('✅ API key is valid and working!', 'success');
            } else {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error?.message || `API test failed with status ${response.status}`);
            }
        } catch (error) {
            console.error('API Test Error:', error);
            this.showNotification(`❌ API key test failed: ${error.message}`, 'error');
        } finally {
            // Reset button state
            if (testButton) {
                testButton.innerHTML = '🧪 Test';
                testButton.disabled = false;
            }
        }
    }

    showNotification(message, type = 'success') {
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6'
        };

        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colors[type]};
            color: white;
            padding: 12px 16px;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            max-width: 350px;
            word-wrap: break-word;
        `;
        notification.innerHTML = `${icons[type]} ${message}`;

        // Add animation styles if not already present
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Auto-remove after delay (longer for errors)
        const delay = type === 'error' ? 5000 : 3000;
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, delay);

        // Allow manual dismissal by clicking
        notification.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        });
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Update theme toggle icon
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.textContent = newTheme === 'light' ? '🌙' : '☀️';
        }
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);

        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.textContent = savedTheme === 'light' ? '🌙' : '☀️';
        }
    }
}

// Dynamic Content Builder Class
class DynamicContentBuilder {
    constructor(config) {
        this.scenario = config.scenario;
        this.empathy = config.empathy;
        this.urgency = config.urgency;
        this.segment = config.segment;
        this.style = config.style;
        this.focus = config.focus || [];
        this.outcome = config.outcome;
        this.importedContext = config.importedContext || null;

        this.initializeContentLibrary();
    }

    initializeContentLibrary() {
        // Scenario-specific content templates
        this.scenarioData = {
            'upset-pricing': {
                name: 'Pricing Concerns',
                context: 'pricing structure and value proposition',
                pain: 'cost concerns and budget constraints',
                solution: 'value demonstration and flexible options',
                urgentAction: 'immediate pricing review',
                calmAction: 'detailed value analysis'
            },
            'inactive-onboarding': {
                name: 'Onboarding Activation',
                context: 'getting started and maximizing value',
                pain: 'lack of engagement and slow adoption',
                solution: 'guided onboarding and quick wins',
                urgentAction: 'immediate activation session',
                calmAction: 'structured onboarding plan'
            },
            'confused-feature': {
                name: 'Feature Clarification',
                context: 'understanding product capabilities',
                pain: 'confusion about functionality',
                solution: 'clear explanation and demonstration',
                urgentAction: 'immediate walkthrough',
                calmAction: 'comprehensive tutorial'
            },
            'ready-upsell': {
                name: 'Expansion Opportunity',
                context: 'growing your success with additional features',
                pain: 'missing out on potential value',
                solution: 'strategic expansion planning',
                urgentAction: 'immediate upgrade discussion',
                calmAction: 'strategic growth planning'
            },
            'negative-feedback': {
                name: 'Feedback Resolution',
                context: 'addressing your concerns and improving experience',
                pain: 'dissatisfaction with current experience',
                solution: 'immediate improvements and future prevention',
                urgentAction: 'emergency response plan',
                calmAction: 'comprehensive improvement strategy'
            },
            'technical-issue': {
                name: 'Technical Resolution',
                context: 'resolving technical challenges',
                pain: 'system functionality problems',
                solution: 'technical diagnosis and resolution',
                urgentAction: 'immediate technical support',
                calmAction: 'systematic troubleshooting'
            },
            'integration-question': {
                name: 'Integration Support',
                context: 'connecting with your existing systems',
                pain: 'integration complexity and compatibility',
                solution: 'technical integration guidance',
                urgentAction: 'immediate integration support',
                calmAction: 'planned integration roadmap'
            },
            'performance-concern': {
                name: 'Performance Optimization',
                context: 'optimizing system performance',
                pain: 'performance bottlenecks and efficiency issues',
                solution: 'performance analysis and optimization',
                urgentAction: 'immediate performance review',
                calmAction: 'comprehensive performance audit'
            },
            'renewal-discussion': {
                name: 'Renewal Planning',
                context: 'continuing our successful partnership',
                pain: 'uncertainty about future value',
                solution: 'renewal strategy and value reinforcement',
                urgentAction: 'immediate renewal discussion',
                calmAction: 'strategic renewal planning'
            },
            'billing-inquiry': {
                name: 'Billing Clarification',
                context: 'understanding your billing and charges',
                pain: 'billing confusion and unexpected charges',
                solution: 'billing explanation and resolution',
                urgentAction: 'immediate billing review',
                calmAction: 'detailed billing analysis'
            },
            'data-migration': {
                name: 'Data Migration',
                context: 'safely migrating your valuable data',
                pain: 'data migration complexity and risk',
                solution: 'secure migration planning and execution',
                urgentAction: 'immediate migration support',
                calmAction: 'comprehensive migration strategy'
            },
            'api-documentation': {
                name: 'API Documentation',
                context: 'understanding our API capabilities',
                pain: 'technical documentation gaps',
                solution: 'comprehensive API guidance',
                urgentAction: 'immediate API support',
                calmAction: 'detailed API documentation review'
            },
            'competitive-concern': {
                name: 'Competitive Analysis',
                context: 'comparing solutions and making the best choice',
                pain: 'uncertainty about competitive advantages',
                solution: 'competitive differentiation and value proof',
                urgentAction: 'immediate competitive analysis',
                calmAction: 'comprehensive market comparison'
            },
            'compliance-requirement': {
                name: 'Compliance Support',
                context: 'meeting regulatory and compliance requirements',
                pain: 'compliance complexity and risk',
                solution: 'compliance guidance and certification',
                urgentAction: 'immediate compliance review',
                calmAction: 'comprehensive compliance strategy'
            },
            'training-request': {
                name: 'Training & Education',
                context: 'maximizing team knowledge and capabilities',
                pain: 'knowledge gaps and training needs',
                solution: 'customized training and education',
                urgentAction: 'immediate training session',
                calmAction: 'comprehensive training program'
            }
        };

        // Focus area value propositions
        this.focusValueProps = {
            'roi': 'demonstrable return on investment and cost savings',
            'cost-savings': 'significant cost reduction and budget optimization',
            'efficiency': 'streamlined operations and improved productivity',
            'scalability': 'seamless growth and expansion capabilities',
            'integration': 'smooth integration with existing systems',
            'support': 'dedicated support and customer success partnership',
            'security': 'enterprise-grade security and compliance',
            'performance': 'optimal performance and reliability',
            'innovation': 'cutting-edge features and future-ready solutions'
        };
    }

    generateContent(type) {
        const scenario = this.scenarioData[this.scenario] || this.scenarioData['confused-feature'];
        const empathyLevel = this.getEmpathyLevel();
        const urgencyLevel = this.getUrgencyLevel();
        const segmentData = this.getSegmentData();

        switch (type) {
            case 'email':
                return this.generateEmail(scenario, empathyLevel, urgencyLevel, segmentData);
            case 'call':
                return this.generateCallScript(scenario, empathyLevel, urgencyLevel, segmentData);
            case 'nudge':
                return this.generateNudge(scenario, empathyLevel, urgencyLevel, segmentData);
            default:
                return this.generateEmail(scenario, empathyLevel, urgencyLevel, segmentData);
        }
    }

    getEmpathyLevel() {
        if (this.empathy <= 3) return 'low';
        if (this.empathy <= 7) return 'medium';
        return 'high';
    }

    getUrgencyLevel() {
        if (this.urgency <= 3) return 'low';
        if (this.urgency <= 7) return 'medium';
        return 'high';
    }

    getSegmentData() {
        const segmentMap = {
            'smb': {
                complexity: 'simple',
                focus: 'practical solutions and quick wins',
                tone: 'friendly and straightforward',
                businessContext: 'growing your business efficiently',
                greeting: 'Hi there',
                closing: 'Thanks for being a valued customer!'
            },
            'mid-market': {
                complexity: 'moderate',
                focus: 'scalable solutions and strategic value',
                tone: 'professional and consultative',
                businessContext: 'scaling your operations strategically',
                greeting: 'Dear valued partner',
                closing: 'We appreciate your continued partnership.'
            },
            'enterprise': {
                complexity: 'sophisticated',
                focus: 'enterprise-grade solutions and strategic partnerships',
                tone: 'executive-level and comprehensive',
                businessContext: 'driving enterprise transformation',
                greeting: 'Dear esteemed leadership team',
                closing: 'We value our strategic partnership and your continued success.'
            }
        };

        return segmentMap[this.segment] || segmentMap['smb'];
    }

    getSelectedValuePropositions() {
        return this.focus.map(f => this.focusValueProps[f]).filter(Boolean).join(', ') ||
               'improved efficiency and customer satisfaction';
    }

    generateEmail(scenario, empathyLevel, urgencyLevel, segmentData) {
        const subject = this.generateSubject(scenario, urgencyLevel);
        const greeting = this.generateGreeting(empathyLevel, segmentData);
        const acknowledgment = this.generateAcknowledgment(scenario, empathyLevel);
        const mainContent = this.generateMainContent(scenario, urgencyLevel, segmentData);
        const nextSteps = this.generateNextSteps(urgencyLevel);
        const closing = this.generateClosing(empathyLevel, segmentData);

        return `
            <strong>Subject:</strong> ${subject}<br><br>

            ${greeting}<br><br>

            ${acknowledgment}<br><br>

            ${mainContent}<br><br>

            ${nextSteps}<br><br>

            ${closing}<br><br>

            Best regards,<br>
            [Your Name]<br>
            Customer Success Team
        `;
    }

    generateSubject(scenario, urgencyLevel) {
        const urgencyPrefix = {
            'low': '',
            'medium': 'Important: ',
            'high': 'URGENT: '
        }[urgencyLevel] || '';

        const subjects = {
            'upset-pricing': `${urgencyPrefix}Let's discuss your pricing concerns`,
            'inactive-onboarding': `${urgencyPrefix}Ready to unlock your full potential?`,
            'confused-feature': `${urgencyPrefix}Clarifying your questions about our features`,
            'ready-upsell': `${urgencyPrefix}Exciting expansion opportunities for you`,
            'negative-feedback': `${urgencyPrefix}Your feedback matters - let's make this right`,
            'technical-issue': `${urgencyPrefix}Technical support for your issue`,
            'integration-question': `${urgencyPrefix}Integration guidance and support`,
            'performance-concern': `${urgencyPrefix}Optimizing your system performance`,
            'renewal-discussion': `${urgencyPrefix}Your renewal and continued success`,
            'billing-inquiry': `${urgencyPrefix}Clarifying your billing questions`,
            'data-migration': `${urgencyPrefix}Your data migration support`,
            'api-documentation': `${urgencyPrefix}API documentation and guidance`,
            'competitive-concern': `${urgencyPrefix}Addressing your competitive questions`,
            'compliance-requirement': `${urgencyPrefix}Compliance support and guidance`,
            'training-request': `${urgencyPrefix}Custom training for your team`
        };

        return subjects[this.scenario] || `${urgencyPrefix}Following up on your inquiry`;
    }

    generateGreeting(empathyLevel, segmentData) {
        const greetings = {
            'low': 'Hello [Customer Name],',
            'medium': segmentData.greeting + ' [Customer Name],',
            'high': segmentData.greeting + ' [Customer Name],'
        };

        return greetings[empathyLevel] || 'Hello [Customer Name],';
    }

    generateAcknowledgment(scenario, empathyLevel) {
        const empathyPhrases = {
            'low': 'I understand you have a question about',
            'medium': 'I completely understand your concern about',
            'high': 'I deeply understand and empathize with your situation regarding'
        };

        let baseAck = empathyPhrases[empathyLevel];
        const specificContext = scenario.context;

        // Add reference to previous interactions if available
        let previousInteractionRef = '';
        if (this.importedContext && this.importedContext.interactionCount > 1) {
            if (this.importedContext.customerName) {
                previousInteractionRef = `Following up on our previous discussions, ${this.importedContext.customerName}, `;
            } else {
                previousInteractionRef = 'Following up on our previous communications, ';
            }
            baseAck = baseAck.toLowerCase();
        } else if (this.importedContext && this.importedContext.customerName) {
            previousInteractionRef = `${this.importedContext.customerName}, `;
        }

        // Add context from previous issues if available
        let previousIssueContext = '';
        if (this.importedContext && this.importedContext.previousIssues && this.importedContext.previousIssues.length > 0) {
            const mainIssue = this.importedContext.previousIssues[0];
            previousIssueContext = ` I see from our previous conversations that you've mentioned concerns about ${mainIssue}.`;
        }

        const acknowledgments = {
            'upset-pricing': `${previousInteractionRef}${baseAck} ${specificContext}. I recognize that budget considerations are crucial for your business decisions.${previousIssueContext}`,
            'inactive-onboarding': `${previousInteractionRef}${baseAck} ${specificContext}. I understand that getting started with new tools can sometimes feel overwhelming.${previousIssueContext}`,
            'confused-feature': `${previousInteractionRef}${baseAck} ${specificContext}. It's completely natural to have questions about how features work.${previousIssueContext}`,
            'ready-upsell': `${previousInteractionRef}${baseAck} ${specificContext}. I'm excited to explore how we can further enhance your success.${previousIssueContext}`,
            'negative-feedback': `${previousInteractionRef}${baseAck} ${specificContext}. Your experience is incredibly important to us, and I take your concerns seriously.${previousIssueContext}`,
            'technical-issue': `${previousInteractionRef}${baseAck} ${specificContext}. Technical issues can be frustrating, and I'm here to get this resolved quickly.${previousIssueContext}`,
            'integration-question': `${previousInteractionRef}${baseAck} ${specificContext}. Integration projects require careful planning and expert guidance.${previousIssueContext}`,
            'performance-concern': `${previousInteractionRef}${baseAck} ${specificContext}. System performance directly impacts your productivity, and that's our priority.${previousIssueContext}`,
            'renewal-discussion': `${previousInteractionRef}${baseAck} ${specificContext}. I want to ensure you continue getting maximum value from our partnership.${previousIssueContext}`,
            'billing-inquiry': `${previousInteractionRef}${baseAck} ${specificContext}. Billing transparency is important, and I'm here to clarify everything.${previousIssueContext}`,
            'data-migration': `${previousInteractionRef}${baseAck} ${specificContext}. Data migration is critical, and we'll ensure it's handled with utmost care.${previousIssueContext}`,
            'api-documentation': `${previousInteractionRef}${baseAck} ${specificContext}. Clear documentation is essential for successful implementation.${previousIssueContext}`,
            'competitive-concern': `${previousInteractionRef}${baseAck} ${specificContext}. It's smart to evaluate all options, and I'm happy to provide clarity.${previousIssueContext}`,
            'compliance-requirement': `${previousInteractionRef}${baseAck} ${specificContext}. Compliance is non-negotiable, and we're here to ensure you meet all requirements.${previousIssueContext}`,
            'training-request': `${previousInteractionRef}${baseAck} ${specificContext}. Proper training is key to maximizing your team's success.${previousIssueContext}`
        };

        return acknowledgments[this.scenario] || `${previousInteractionRef}${baseAck} your inquiry. I'm here to help address your questions.${previousIssueContext}`;
    }

    generateMainContent(scenario, urgencyLevel, segmentData) {
        const valueProps = this.getSelectedValuePropositions();
        const businessContext = segmentData.businessContext;

        const urgencyActions = {
            'low': 'work on',
            'medium': 'prioritize',
            'high': 'take immediate action on'
        };

        const urgencyTimeframes = {
            'low': 'over the next few days',
            'medium': 'within 24-48 hours',
            'high': 'immediately'
        };

        const action = urgencyActions[urgencyLevel];
        const timeframe = urgencyTimeframes[urgencyLevel];

        const mainContents = {
            'upset-pricing': `Based on your ${businessContext}, I'd like to ${action} demonstrating the concrete value and ROI you're receiving. ${timeframe}, I'll prepare a customized analysis showing ${valueProps} specific to your use case. Many customers in similar situations have found that when they see the full picture of value delivery, the pricing becomes much clearer.`,

            'inactive-onboarding': `To help with ${businessContext}, I want to ${action} creating a personalized activation plan. ${timeframe}, we'll focus on ${valueProps} that will deliver immediate impact. I'll also connect you with our most successful customers in your industry to share their quick-start strategies.`,

            'confused-feature': `For ${businessContext}, let me ${action} providing crystal-clear explanations and demonstrations. ${timeframe}, I'll create a customized walkthrough focusing on ${valueProps} that matter most to your specific workflow. I'll also provide you with practical examples and use cases.`,

            'ready-upsell': `Given your success with ${businessContext}, I'm excited to ${action} exploring expansion opportunities. ${timeframe}, I'll present options that deliver ${valueProps} while aligning perfectly with your growth trajectory. Let's discuss how additional capabilities can accelerate your success.`,

            'negative-feedback': `Your experience with ${businessContext} is my top priority. I will ${action} addressing every concern you've raised. ${timeframe}, I'll implement immediate improvements and establish a plan for ${valueProps} that exceeds your expectations. Your feedback is invaluable for making our service better.`,

            'technical-issue': `For ${businessContext}, I'll ${action} diagnosing and resolving this technical challenge. ${timeframe}, our technical team will focus on ${valueProps} while ensuring minimal disruption to your operations. I'll keep you updated every step of the way.`,

            'integration-question': `Supporting ${businessContext} through seamless integration is crucial. I'll ${action} providing comprehensive integration guidance. ${timeframe}, we'll focus on ${valueProps} while ensuring your existing systems work harmoniously with our platform.`,

            'performance-concern': `${businessContext} requires optimal performance. I'll ${action} conducting a thorough performance analysis. ${timeframe}, we'll implement optimizations focused on ${valueProps} to ensure you're getting the speed and reliability you need.`,

            'renewal-discussion': `As we discuss ${businessContext} for the coming year, I want to ${action} demonstrating the continued value of our partnership. ${timeframe}, I'll present renewal options that emphasize ${valueProps} and align with your evolving needs.`,

            'billing-inquiry': `For clarity on ${businessContext} and billing, I'll ${action} providing a detailed breakdown of all charges. ${timeframe}, I'll explain how each component delivers ${valueProps} and ensure you understand exactly what you're paying for and why.`,

            'data-migration': `${businessContext} requires careful data handling. I'll ${action} creating a comprehensive migration plan. ${timeframe}, we'll focus on ${valueProps} while ensuring zero data loss and minimal downtime during the transition.`,

            'api-documentation': `To support ${businessContext} through our API, I'll ${action} providing enhanced documentation and examples. ${timeframe}, I'll focus on ${valueProps} with clear code samples and implementation guides tailored to your specific use case.`,

            'competitive-concern': `Understanding ${businessContext} and competitive options is important. I'll ${action} providing a detailed comparison that highlights ${valueProps} and shows why our solution is the best fit for your specific requirements and long-term goals.`,

            'compliance-requirement': `${businessContext} while meeting compliance requirements is critical. I'll ${action} ensuring all compliance needs are addressed. ${timeframe}, we'll focus on ${valueProps} while maintaining full regulatory compliance and providing necessary documentation.`,

            'training-request': `For ${businessContext} and team success, I'll ${action} designing a customized training program. ${timeframe}, we'll focus on ${valueProps} with hands-on sessions, practical exercises, and ongoing support to ensure your team masters the platform.`
        };

        return mainContents[this.scenario] || `I'll ${action} addressing your inquiry ${timeframe}, focusing on ${valueProps} that align with ${businessContext}.`;
    }

    generateNextSteps(urgencyLevel) {
        const timeframes = {
            'low': 'over the next few days',
            'medium': 'within 24-48 hours',
            'high': 'immediately'
        };

        const followups = {
            'low': 'follow up next week',
            'medium': 'follow up tomorrow',
            'high': 'follow up within hours'
        };

        const timeframe = timeframes[urgencyLevel];
        const followup = followups[urgencyLevel];
        const outcomeText = this.outcome ? `to achieve ${this.outcome}` : 'to move forward';

        return `<strong>Next Steps:</strong><br>
        1. I'll take action on this matter ${timeframe}<br>
        2. You'll receive a detailed update with specific recommendations<br>
        3. We'll schedule a follow-up ${followup} ${outcomeText}<br>
        4. I'll ensure you have everything needed for success`;
    }

    generateClosing(empathyLevel, segmentData) {
        const closings = {
            'low': 'Please let me know if you need anything else.',
            'medium': `I'm here to help and support you through this. ${segmentData.closing}`,
            'high': `Please know that I'm personally committed to resolving this and ensuring your complete satisfaction. ${segmentData.closing}`
        };

        return closings[empathyLevel] || 'Please let me know if you need anything else.';
    }

    generateCallScript(scenario, empathyLevel, urgencyLevel, segmentData) {
        const opening = this.generateCallOpening(scenario, empathyLevel);
        const discovery = this.generateCallDiscovery(scenario, segmentData);
        const solution = this.generateCallSolution(scenario, urgencyLevel);
        const nextSteps = this.generateCallNextSteps(urgencyLevel);

        return `
            <strong>Call Script: ${scenario.name}</strong><br><br>

            <strong>1. Opening (30 seconds):</strong><br>
            ${opening}<br><br>

            <strong>2. Discovery Questions (2-3 minutes):</strong><br>
            ${discovery}<br><br>

            <strong>3. Solution Presentation (3-5 minutes):</strong><br>
            ${solution}<br><br>

            <strong>4. Next Steps & Close:</strong><br>
            ${nextSteps}
        `;
    }

    generateCallOpening(scenario, empathyLevel) {
        const empathyPhrases = {
            'low': 'I understand you have',
            'medium': 'I completely understand you have',
            'high': 'I deeply empathize with'
        };

        const openings = {
            'upset-pricing': `"Hi [Customer Name], this is [Your Name] from [Company]. I'm calling because ${empathyPhrases[empathyLevel]} some concerns about our pricing structure. I want to make sure we address this properly and show you the full value you're receiving."`,

            'inactive-onboarding': `"Hi [Customer Name], this is [Your Name] from [Company]. I noticed you haven't had a chance to fully explore the platform yet, and ${empathyPhrases[empathyLevel]} questions about getting started. I'm here to help you unlock the full potential."`,

            'confused-feature': `"Hi [Customer Name], this is [Your Name] from [Company]. ${empathyPhrases[empathyLevel]} some questions about our features and how they work. I'd love to walk you through everything and make sure you're completely comfortable with the platform."`,

            'ready-upsell': `"Hi [Customer Name], this is [Your Name] from [Company]. I've been reviewing your account and I'm impressed with how well you're using the platform. ${empathyPhrases[empathyLevel]} exciting opportunities to expand your success even further."`,

            'negative-feedback': `"Hi [Customer Name], this is [Your Name] from [Company]. I received your feedback about your recent experience, and ${empathyPhrases[empathyLevel]} your concerns. Your experience is incredibly important to us, and I want to personally address this."`,

            'technical-issue': `"Hi [Customer Name], this is [Your Name] from [Company]. ${empathyPhrases[empathyLevel]} a technical issue, and I want to get this resolved for you as quickly as possible. Let me walk you through what we're going to do."`,

            'renewal-discussion': `"Hi [Customer Name], this is [Your Name] from [Company]. As we approach your renewal date, ${empathyPhrases[empathyLevel]} questions about continuing our partnership. I want to discuss how we can continue supporting your success."`
        };

        return openings[this.scenario] || `"Hi [Customer Name], this is [Your Name] from [Company]. I'm calling to follow up on your recent inquiry and see how I can help."`;
    }

    generateCallDiscovery(scenario, segmentData) {
        const discoveries = {
            'upset-pricing': `• "Can you help me understand what specific aspects of the pricing concern you most?"<br>
            • "What would need to change for the pricing to feel right for your ${segmentData.businessContext}?"<br>
            • "Have you had a chance to calculate the ROI you're seeing so far?"`,

            'inactive-onboarding': `• "What's been the biggest challenge in getting started with the platform?"<br>
            • "What would success look like for you in the first 30 days?"<br>
            • "What's your team's biggest priority right now that we could help with?"`,

            'confused-feature': `• "Which specific features are you most curious about?"<br>
            • "How are you hoping to use these features in your workflow?"<br>
            • "What would make the biggest difference in your daily operations?"`,

            'ready-upsell': `• "What's working best for you with the current setup?"<br>
            • "Where do you see the biggest opportunities for growth?"<br>
            • "What challenges are you facing that additional capabilities might solve?"`
        };

        return discoveries[this.scenario] || `• "What's the most important thing I can help you with today?"<br>
        • "How has your experience been so far?"<br>
        • "What would make the biggest difference for your ${segmentData.businessContext}?"`;
    }

    generateCallSolution(scenario, urgencyLevel) {
        const valueProps = this.getSelectedValuePropositions();

        const solutions = {
            'upset-pricing': `"Let me show you the complete value picture. Based on your usage, you're getting ${valueProps}. Here's how that translates to concrete ROI for your business... [Present specific calculations and comparisons]"`,

            'inactive-onboarding': `"I'm going to set you up for immediate success. We'll focus on ${valueProps} that will give you quick wins. Let me walk you through a 15-minute setup that will transform how you work... [Demonstrate key features]"`,

            'confused-feature': `"Let me clarify exactly how these features work and show you the value. You'll see ${valueProps} when we implement this correctly. Here's a step-by-step walkthrough... [Provide detailed explanation]"`,

            'ready-upsell': `"Based on your success so far, here's how we can amplify your results. These additional capabilities will deliver ${valueProps} and take you to the next level... [Present expansion options]"`
        };

        return solutions[this.scenario] || `"Here's how we're going to solve this. The solution will deliver ${valueProps} and address your specific needs... [Present tailored solution]"`;
    }

    generateCallNextSteps(urgencyLevel) {
        const timeframes = {
            'low': 'over the next few days',
            'medium': 'within 24-48 hours',
            'high': 'immediately'
        };

        const followups = {
            'low': 'follow up next week',
            'medium': 'follow up tomorrow',
            'high': 'follow up within hours'
        };

        const outcomeText = this.outcome ? `achieve ${this.outcome}` : 'move forward successfully';

        return `"Here's what we'll do next to help you ${outcomeText}:<br>
        1. I'll send you a summary of everything we discussed within the next hour<br>
        2. I'll take action on the items we identified ${timeframes[urgencyLevel]}<br>
        3. I'll ${followups[urgencyLevel]} to ensure everything is working perfectly<br>
        4. You'll have my direct contact for any questions that come up<br><br>
        Does this plan work for you? Any questions about next steps?"`;
    }

    generateNudge(scenario, empathyLevel, urgencyLevel, segmentData) {
        const icon = this.getNudgeIcon(scenario, urgencyLevel);
        const headline = this.generateNudgeHeadline(scenario, urgencyLevel);
        const message = this.generateNudgeMessage(scenario, urgencyLevel);
        const cta = this.generateNudgeCTA(urgencyLevel);

        return `
            <div style="background: #f8fafc; border-left: 4px solid #3b82f6; padding: 16px; border-radius: 6px;">
                <strong>${icon} ${headline}</strong><br><br>

                ${message}<br><br>

                <div style="margin-top: 12px;">
                    <strong style="color: #3b82f6; cursor: pointer;">${cta} →</strong>
                </div>
            </div>
        `;
    }

    getNudgeIcon(scenario, urgencyLevel) {
        const urgentIcons = {
            'upset-pricing': '💰',
            'inactive-onboarding': '🚀',
            'confused-feature': '💡',
            'ready-upsell': '📈',
            'negative-feedback': '🤝',
            'technical-issue': '🔧',
            'renewal-discussion': '🔄'
        };

        const normalIcons = {
            'upset-pricing': '💼',
            'inactive-onboarding': '✨',
            'confused-feature': '❓',
            'ready-upsell': '⭐',
            'negative-feedback': '💬',
            'technical-issue': '🛠️',
            'renewal-discussion': '📅'
        };

        return urgencyLevel === 'high' ?
            (urgentIcons[this.scenario] || '🔔') :
            (normalIcons[this.scenario] || '📢');
    }

    generateNudgeHeadline(scenario, urgencyLevel) {
        const urgentHeadlines = {
            'upset-pricing': 'Pricing Concern - Let\'s Resolve This Now',
            'inactive-onboarding': 'Your Account Needs Immediate Attention',
            'confused-feature': 'Quick Feature Clarification Available',
            'ready-upsell': 'Expansion Opportunity - Limited Time',
            'negative-feedback': 'Your Feedback - Immediate Response',
            'technical-issue': 'Technical Issue - Urgent Resolution',
            'renewal-discussion': 'Renewal Deadline Approaching'
        };

        const normalHeadlines = {
            'upset-pricing': 'Let\'s Discuss Your Pricing Questions',
            'inactive-onboarding': 'Ready to Get Started?',
            'confused-feature': 'Feature Questions? We\'re Here to Help',
            'ready-upsell': 'Exciting Growth Opportunities Available',
            'negative-feedback': 'Thank You for Your Feedback',
            'technical-issue': 'Technical Support Available',
            'renewal-discussion': 'Let\'s Plan Your Renewal'
        };

        return urgencyLevel === 'high' ?
            (urgentHeadlines[this.scenario] || 'Immediate Attention Required') :
            (normalHeadlines[this.scenario] || 'We\'re Here to Help');
    }

    generateNudgeMessage(scenario, urgencyLevel) {
        const valueProps = this.getSelectedValuePropositions();

        const messages = {
            'upset-pricing': `We understand pricing is important. Let's review the ${valueProps} you're receiving and find the right solution for your budget.`,
            'inactive-onboarding': `Your success is our priority. Let's get you set up with ${valueProps} in just 15 minutes.`,
            'confused-feature': `Questions about features? We'll clarify everything and show you ${valueProps} in a quick demo.`,
            'ready-upsell': `You're doing great! Ready to unlock ${valueProps} with our advanced features?`,
            'negative-feedback': `Your experience matters. Let's address your concerns and ensure you get ${valueProps}.`,
            'technical-issue': `Technical issues are frustrating. Our team is ready to resolve this and restore ${valueProps}.`,
            'renewal-discussion': `Let's discuss your renewal and how to continue delivering ${valueProps} for your success.`
        };

        return messages[this.scenario] || `We're here to help with ${valueProps} tailored to your needs.`;
    }

    generateNudgeCTA(urgencyLevel) {
        const outcomeText = this.outcome ? ` and ${this.outcome}` : '';

        const ctas = {
            'high': `Get Immediate Help${outcomeText}`,
            'medium': `Schedule Quick Call${outcomeText}`,
            'low': `Learn More${outcomeText}`
        };

        return ctas[urgencyLevel] || 'Get Started';
    }
}

// Non-Intrusive Tutorial System
class TutorialSystem {
    constructor() {
        this.isActive = false;
        this.currentStep = 0;
        this.steps = [];
        this.overlay = null;
        this.tooltip = null;

        this.defineSteps();
        this.createElements();
        this.setupHelpButton();
    }

    defineSteps() {
        this.steps = [
            {
                target: '#scenario',
                title: 'Choose Your Scenario 🎯',
                content: 'Start by selecting the customer situation you\'re dealing with. Each scenario has tailored templates for different contexts.',
                position: 'bottom'
            },
            {
                target: '#empathySlider',
                title: 'Adjust Empathy Level 😊',
                content: 'Control the tone of your response from formal (1) to very warm (10). This affects how empathetic your message sounds.',
                position: 'top'
            },
            {
                target: '#urgencySlider',
                title: 'Set Urgency Level ⚡',
                content: 'Adjust how urgent your response should be, from casual (1) to high priority (10). This affects the directness of your message.',
                position: 'top'
            },
            {
                target: '#csTier',
                title: 'Select Customer Segment 🏢',
                content: 'Choose your customer type (SMB, Mid-Market, or Enterprise) to tailor the language and approach appropriately.',
                position: 'bottom'
            },
            {
                target: '.value-focus-group',
                title: 'Pick Value Focus Areas 💎',
                content: 'Select the value propositions most relevant to your customer. This customizes the messaging to highlight what matters most.',
                position: 'top'
            },
            {
                target: '.mode-tabs',
                title: 'Single Response vs Success Plan 📈',
                content: 'Choose between generating a single response or a complete success plan with multiple touchpoints over time.',
                position: 'bottom'
            },
            {
                target: '.response-tabs',
                title: 'Multiple Response Types 📧📞💬',
                content: 'Generate responses for different channels: email drafts, call scripts, and in-app nudges. Switch between tabs to see each format.',
                position: 'bottom'
            },
            {
                target: '#generateBtn',
                title: 'Generate Your Playbook ✨',
                content: 'Click here to generate your personalized response based on all your settings. The AI will create tailored content for your scenario.',
                position: 'top',
                highlight: true
            },
            {
                target: '.response-section',
                title: 'Your Generated Content 📄',
                content: 'Your personalized responses appear here. Use the copy, download, and enhance buttons to work with your generated content.',
                position: 'left'
            },
            {
                target: '.theme-toggle',
                title: 'Customize Your Experience 🌙',
                content: 'Toggle between light and dark themes, and explore other customization options as you use the tool.',
                position: 'bottom'
            }
        ];
    }

    createElements() {
        // Create overlay
        this.overlay = document.createElement('div');
        this.overlay.className = 'tutorial-overlay';
        this.overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.4);
            z-index: 9998;
            backdrop-filter: blur(2px);
            display: none;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        // Create tooltip
        this.tooltip = document.createElement('div');
        this.tooltip.className = 'tutorial-tooltip';
        this.tooltip.style.cssText = `
            position: fixed;
            z-index: 9999;
            max-width: 320px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15), 0 8px 16px rgba(0, 0, 0, 0.1);
            border: 1px solid rgba(0, 0, 0, 0.08);
            opacity: 0;
            transform: scale(0.9) translateY(10px);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            display: none;
            padding: 20px;
        `;

        document.body.appendChild(this.overlay);
        document.body.appendChild(this.tooltip);
    }

    setupHelpButton() {
        const helpBtn = document.getElementById('helpBtn');
        if (helpBtn) {
            helpBtn.addEventListener('click', () => {
                if (this.isActive) {
                    this.stopTutorial();
                } else {
                    this.startTutorial();
                }
            });
            console.log('✓ Help button tutorial trigger attached');
        }
    }

    startTutorial() {
        if (this.isActive) return;

        console.log('🎓 Starting tutorial...');
        this.isActive = true;
        this.currentStep = 0;

        // Show overlay
        this.overlay.style.display = 'block';
        setTimeout(() => {
            this.overlay.style.opacity = '1';
        }, 10);

        // Add escape key listener
        this.escapeListener = (e) => {
            if (e.key === 'Escape') {
                this.stopTutorial();
            }
        };
        document.addEventListener('keydown', this.escapeListener);

        // Show first step
        this.showStep(0);
    }

    stopTutorial() {
        if (!this.isActive) return;

        console.log('🛑 Stopping tutorial...');
        this.isActive = false;

        // Hide elements
        this.overlay.style.opacity = '0';
        this.tooltip.style.opacity = '0';
        this.tooltip.style.transform = 'scale(0.9) translateY(10px)';

        setTimeout(() => {
            this.overlay.style.display = 'none';
            this.tooltip.style.display = 'none';
            this.removeHighlights();
        }, 300);

        // Remove escape listener
        if (this.escapeListener) {
            document.removeEventListener('keydown', this.escapeListener);
        }
    }

    showStep(stepIndex) {
        if (stepIndex >= this.steps.length) {
            this.completeTutorial();
            return;
        }

        const step = this.steps[stepIndex];
        const target = document.querySelector(step.target);

        if (!target) {
            console.warn(`Tutorial target not found: ${step.target}`);
            this.nextStep();
            return;
        }

        // Position and show tooltip
        this.positionTooltip(target, step);
        this.updateTooltipContent(step);

        // Highlight target if requested
        this.removeHighlights();
        if (step.highlight) {
            target.style.boxShadow = '0 0 0 4px rgba(79, 70, 229, 0.3), 0 0 20px rgba(79, 70, 229, 0.2)';
            target.style.borderRadius = '8px';
            target.style.position = 'relative';
            target.style.zIndex = '9997';
        }

        // Show tooltip
        this.tooltip.style.display = 'block';
        setTimeout(() => {
            this.tooltip.style.opacity = '1';
            this.tooltip.style.transform = 'scale(1) translateY(0)';
        }, 10);

        // Scroll target into view
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    positionTooltip(target, step) {
        const rect = target.getBoundingClientRect();
        const position = step.position || 'bottom';

        let top, left;

        switch (position) {
            case 'top':
                top = rect.top - this.tooltip.offsetHeight - 15;
                left = rect.left + (rect.width / 2) - (this.tooltip.offsetWidth / 2);
                break;
            case 'bottom':
                top = rect.bottom + 15;
                left = rect.left + (rect.width / 2) - (this.tooltip.offsetWidth / 2);
                break;
            case 'left':
                top = rect.top + (rect.height / 2) - (this.tooltip.offsetHeight / 2);
                left = rect.left - this.tooltip.offsetWidth - 15;
                break;
            case 'right':
                top = rect.top + (rect.height / 2) - (this.tooltip.offsetHeight / 2);
                left = rect.right + 15;
                break;
        }

        // Keep tooltip within viewport
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        if (left < 10) left = 10;
        if (left + this.tooltip.offsetWidth > viewportWidth - 10) {
            left = viewportWidth - this.tooltip.offsetWidth - 10;
        }
        if (top < 10) top = 10;
        if (top + this.tooltip.offsetHeight > viewportHeight - 10) {
            top = viewportHeight - this.tooltip.offsetHeight - 10;
        }

        this.tooltip.style.top = `${top}px`;
        this.tooltip.style.left = `${left}px`;
    }

    updateTooltipContent(step) {
        const isLast = this.currentStep === this.steps.length - 1;
        const progress = Math.round(((this.currentStep + 1) / this.steps.length) * 100);

        this.tooltip.innerHTML = `
            <div style="margin-bottom: 15px;">
                <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600; color: #1f2937;">${step.title}</h3>
                <p style="margin: 0; font-size: 14px; color: #6b7280; line-height: 1.5;">${step.content}</p>
            </div>

            <div style="margin-bottom: 15px;">
                <div style="width: 100%; height: 4px; background: #f3f4f6; border-radius: 2px; overflow: hidden;">
                    <div style="height: 100%; background: linear-gradient(90deg, #4f46e5, #7c3aed); width: ${progress}%; transition: width 0.3s ease;"></div>
                </div>
                <div style="font-size: 12px; color: #9ca3af; text-align: center; margin-top: 5px; font-weight: 500;">
                    Step ${this.currentStep + 1} of ${this.steps.length}
                </div>
            </div>

            <div style="display: flex; gap: 8px; justify-content: space-between;">
                <button onclick="window.tutorialSystem.stopTutorial()" style="padding: 8px 16px; border: 1px solid #e5e7eb; background: transparent; color: #6b7280; border-radius: 6px; font-size: 14px; cursor: pointer; transition: all 0.2s;">
                    Skip Tutorial
                </button>
                <div style="display: flex; gap: 8px;">
                    ${this.currentStep > 0 ? `
                        <button onclick="window.tutorialSystem.previousStep()" style="padding: 8px 16px; border: 1px solid #d1d5db; background: #f3f4f6; color: #374151; border-radius: 6px; font-size: 14px; cursor: pointer; transition: all 0.2s;">
                            Previous
                        </button>
                    ` : ''}
                    <button onclick="window.tutorialSystem.nextStep()" style="padding: 8px 16px; border: 1px solid #4f46e5; background: #4f46e5; color: white; border-radius: 6px; font-size: 14px; cursor: pointer; transition: all 0.2s;">
                        ${isLast ? 'Finish' : 'Next'}
                    </button>
                </div>
            </div>
        `;
    }

    nextStep() {
        if (this.currentStep < this.steps.length - 1) {
            this.currentStep++;
            this.showStep(this.currentStep);
        } else {
            this.completeTutorial();
        }
    }

    previousStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.showStep(this.currentStep);
        }
    }

    completeTutorial() {
        this.stopTutorial();

        // Show completion message
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            background: white;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            border: 1px solid #e5e7eb;
            padding: 16px 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;

        notification.innerHTML = `
            <span style="font-size: 20px;">🎉</span>
            <span style="font-size: 14px; font-weight: 500; color: #374151;">
                Tutorial completed! You're ready to create amazing playbooks.
            </span>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    removeHighlights() {
        // Remove any existing highlights
        document.querySelectorAll('[style*="box-shadow"]').forEach(el => {
            if (el.style.boxShadow.includes('rgba(79, 70, 229')) {
                el.style.boxShadow = '';
                el.style.borderRadius = '';
                el.style.position = '';
                el.style.zIndex = '';
            }
        });
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('🚀 Initializing Playbook Generator...');
        const app = new PlaybookGenerator();
        window.playbookApp = app; // Make it globally accessible for debugging
        console.log('✅ Playbook Generator initialized successfully');

        // Initialize tutorial system (non-intrusive)
        console.log('🎓 Initializing Tutorial System...');
        window.tutorialSystem = new TutorialSystem();
        console.log('✅ Tutorial System initialized successfully');

    } catch (error) {
        console.error('❌ Error initializing application:', error);
        // Show user-friendly error message
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #fee; color: #c00; padding: 15px; border-radius: 5px; border: 1px solid #fcc; z-index: 10000; max-width: 300px;';
        errorDiv.innerHTML = `
            <strong>⚠️ Application Error</strong><br>
            The application failed to initialize. Please refresh the page.<br>
            <small>Error: ${error.message}</small>
        `;
        document.body.appendChild(errorDiv);
    }
});
