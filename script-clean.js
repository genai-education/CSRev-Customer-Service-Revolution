// Clean Empathy-Powered Playbook Generator - JavaScript

class PlaybookGenerator {
    constructor() {
        this.empathyLevel = 5;
        this.urgencyLevel = 5;
        this.selectedFocus = [];
        this.selectedScenario = '';
        this.customerSegment = 'smb';
        
        this.init();
    }

    init() {
        this.setupSliders();
        this.setupCheckboxes();
        this.setupFormElements();
        this.setupGenerateButton();
    }

    setupSliders() {
        // Empathy slider
        const empathySlider = document.getElementById('empathySlider');
        const empathyValue = document.getElementById('empathyValue');
        const empathyIcon = document.getElementById('empathyIcon');

        if (empathySlider) {
            empathySlider.addEventListener('input', (e) => {
                this.empathyLevel = parseInt(e.target.value);
                this.updateSliderDisplay('empathy', this.empathyLevel);
            });
        }

        // Urgency slider
        const urgencySlider = document.getElementById('urgencySlider');
        const urgencyValue = document.getElementById('urgencyValue');
        const urgencyIcon = document.getElementById('urgencyIcon');

        if (urgencySlider) {
            urgencySlider.addEventListener('input', (e) => {
                this.urgencyLevel = parseInt(e.target.value);
                this.updateSliderDisplay('urgency', this.urgencyLevel);
            });
        }
    }

    updateSliderDisplay(type, value) {
        const valueDisplay = document.getElementById(`${type}Value`);
        const iconDisplay = document.getElementById(`${type}Icon`);

        if (valueDisplay) {
            valueDisplay.textContent = value;
        }

        // Update icons based on value
        if (iconDisplay) {
            if (type === 'empathy') {
                if (value <= 3) iconDisplay.textContent = '🤖';
                else if (value <= 7) iconDisplay.textContent = '😊';
                else iconDisplay.textContent = '🤗';
            } else if (type === 'urgency') {
                if (value <= 3) iconDisplay.textContent = '🕊️';
                else if (value <= 7) iconDisplay.textContent = '📋';
                else iconDisplay.textContent = '🚨';
            }
        }
    }

    setupCheckboxes() {
        const checkboxItems = document.querySelectorAll('.checkbox-item');
        
        checkboxItems.forEach(item => {
            item.addEventListener('click', () => {
                const value = item.getAttribute('data-value');
                
                if (item.classList.contains('selected')) {
                    // Deselect
                    item.classList.remove('selected');
                    this.selectedFocus = this.selectedFocus.filter(f => f !== value);
                } else {
                    // Select
                    item.classList.add('selected');
                    this.selectedFocus.push(value);
                }
            });
        });
    }

    setupFormElements() {
        // Scenario selector
        const scenarioSelect = document.getElementById('scenario');
        if (scenarioSelect) {
            scenarioSelect.addEventListener('change', (e) => {
                this.selectedScenario = e.target.value;
                this.validateForm();
            });
        }

        // Customer segment selector
        const csTierSelect = document.getElementById('csTier');
        if (csTierSelect) {
            csTierSelect.addEventListener('change', (e) => {
                this.customerSegment = e.target.value;
            });
        }
    }

    validateForm() {
        const generateBtn = document.getElementById('generateBtn');
        if (generateBtn) {
            if (this.selectedScenario) {
                generateBtn.style.opacity = '1';
                generateBtn.style.cursor = 'pointer';
                generateBtn.disabled = false;
            } else {
                generateBtn.style.opacity = '0.6';
                generateBtn.style.cursor = 'not-allowed';
                generateBtn.disabled = true;
            }
        }
    }

    setupGenerateButton() {
        const generateBtn = document.getElementById('generateBtn');
        if (generateBtn) {
            generateBtn.addEventListener('click', () => {
                this.generatePlaybook();
            });
        }

        // Setup action buttons
        const copyBtn = document.getElementById('copyBtn');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                this.copyToClipboard();
            });
        }

        const downloadBtn = document.getElementById('downloadBtn');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                this.downloadResponse();
            });
        }

        const successPlanBtn = document.getElementById('successPlanBtn');
        if (successPlanBtn) {
            successPlanBtn.addEventListener('click', () => {
                alert('Success Plan feature coming soon!');
            });
        }
    }

    copyToClipboard() {
        const outputContent = document.getElementById('outputContent');
        if (outputContent) {
            const textContent = outputContent.innerText || outputContent.textContent;
            navigator.clipboard.writeText(textContent).then(() => {
                this.showNotification('Copied to clipboard!');
            }).catch(() => {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = textContent;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                this.showNotification('Copied to clipboard!');
            });
        }
    }

    downloadResponse() {
        const outputContent = document.getElementById('outputContent');
        if (outputContent) {
            const textContent = outputContent.innerText || outputContent.textContent;
            const blob = new Blob([textContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `playbook-response-${new Date().toISOString().split('T')[0]}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            this.showNotification('Response downloaded!');
        }
    }

    showNotification(message, type = 'info') {
        // Create an enhanced notification
        const notification = document.createElement('div');

        const colors = {
            success: { bg: '#10b981', icon: '✅' },
            warning: { bg: '#f59e0b', icon: '⚠️' },
            error: { bg: '#ef4444', icon: '❌' },
            info: { bg: '#4f46e5', icon: 'ℹ️' }
        };

        const color = colors[type] || colors.info;

        notification.style.cssText = `
            position: fixed;
            top: 24px;
            right: 24px;
            background: ${color.bg};
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            font-weight: 600;
            font-size: 0.9rem;
            display: flex;
            align-items: center;
            gap: 12px;
            max-width: 400px;
            animation: slideIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        `;

        notification.innerHTML = `
            <span style="font-size: 18px;">${color.icon}</span>
            <span>${message}</span>
        `;

        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%) scale(0.8);
                    opacity: 0;
                }
                to {
                    transform: translateX(0) scale(1);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0) scale(1);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%) scale(0.8);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Auto-remove after 4 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in-out';
            setTimeout(() => {
                notification.remove();
                style.remove();
            }, 300);
        }, 4000);

        // Click to dismiss
        notification.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease-in-out';
            setTimeout(() => {
                notification.remove();
                style.remove();
            }, 300);
        });
    }

    generatePlaybook() {
        if (!this.selectedScenario) {
            this.showNotification('Please select a scenario first.', 'warning');
            return;
        }

        const generateBtn = document.getElementById('generateBtn');
        const outputContent = document.getElementById('outputContent');

        if (generateBtn) {
            generateBtn.disabled = true;
            generateBtn.innerHTML = `
                <div class="generate-icon">⏳</div>
                <span>Generating...</span>
            `;
        }

        if (outputContent) {
            // Show enhanced loading state
            outputContent.innerHTML = `
                <div class="placeholder">
                    <div class="placeholder-icon">⚡</div>
                    <h3>Generating Your Playbook</h3>
                    <p>Analyzing scenario, empathy level (${this.empathyLevel}/10), and urgency (${this.urgencyLevel}/10)...</p>
                    <div style="margin-top: 20px;">
                        <div style="width: 200px; height: 4px; background: #e5e7eb; border-radius: 2px; margin: 0 auto; overflow: hidden;">
                            <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #4f46e5, #7c3aed); border-radius: 2px; animation: loading 2s ease-in-out;" id="loadingBar"></div>
                        </div>
                    </div>
                </div>
            `;

            // Add loading animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes loading {
                    0% { width: 0%; }
                    100% { width: 100%; }
                }
            `;
            document.head.appendChild(style);

            // Simulate generation with realistic timing
            setTimeout(() => {
                const response = this.createResponse();
                outputContent.innerHTML = `
                    <div style="padding: 28px; background: white; border-radius: 12px; border: 1px solid #e5e7eb; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
                        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #f3f4f6;">
                            <div style="font-size: 20px;">📧</div>
                            <h4 style="margin: 0; color: #1f2937; font-weight: 700; font-size: 1.1rem;">Generated Email Response</h4>
                            <div style="margin-left: auto; background: #10b981; color: white; padding: 4px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: 600;">Ready</div>
                        </div>
                        <div style="line-height: 1.7; color: #374151; font-size: 0.95rem;">
                            ${response}
                        </div>
                    </div>
                `;

                // Re-enable generate button
                if (generateBtn) {
                    generateBtn.disabled = false;
                    generateBtn.innerHTML = `
                        <div class="generate-icon">⚡</div>
                        <span>Generate Playbook</span>
                    `;
                }

                this.showNotification('Playbook generated successfully!', 'success');
                style.remove();
            }, 2000);
        }
    }

    createResponse() {
        const scenarioText = this.getScenarioText();
        const empathyTone = this.getEmpathyTone();
        const urgencyTone = this.getUrgencyTone();
        const focusAreas = this.selectedFocus.length > 0 ? this.selectedFocus.join(', ') : 'general support';

        return `
            <p><strong>Subject:</strong> Re: ${scenarioText}</p>
            <br>
            <p>Hi [Customer Name],</p>
            <br>
            <p>${empathyTone} I wanted to reach out regarding ${scenarioText.toLowerCase()}.</p>
            <br>
            <p>Based on your ${this.customerSegment.toUpperCase()} needs, I'd like to focus on ${focusAreas} to help you achieve your goals.</p>
            <br>
            <p>${urgencyTone}</p>
            <br>
            <p>Best regards,<br>[Your Name]</p>
        `;
    }

    getScenarioText() {
        const scenarios = {
            'upset-pricing': 'Your Pricing Concerns',
            'inactive-onboarding': 'Your Onboarding Experience',
            'confused-feature': 'Feature Clarification',
            'ready-upsell': 'Expansion Opportunities',
            'technical-issue': 'Technical Support',
            'renewal-discussion': 'Account Renewal'
        };
        return scenarios[this.selectedScenario] || 'Your Inquiry';
    }

    getEmpathyTone() {
        if (this.empathyLevel <= 3) return "I understand your concerns and want to address them directly.";
        if (this.empathyLevel <= 7) return "I really appreciate you taking the time to share your feedback with us.";
        return "Thank you so much for reaching out - your experience is incredibly important to us, and I want to make sure we address everything thoroughly.";
    }

    getUrgencyTone() {
        if (this.urgencyLevel <= 3) return "When you have a moment, I'd love to discuss this further.";
        if (this.urgencyLevel <= 7) return "I'd like to schedule a quick call this week to discuss next steps.";
        return "This is important to address quickly - could we schedule a call within the next 24-48 hours?";
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new PlaybookGenerator();
});
