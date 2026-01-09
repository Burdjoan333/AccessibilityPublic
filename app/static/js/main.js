// Main JavaScript for Web Accessibility Scanner

// Utility Functions
const utils = {
    // Debounce function for input validation
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Format date/time
    formatDateTime: function(date) {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    },

    // Sanitize HTML to prevent XSS
    sanitizeHTML: function(str) {
        const temp = document.createElement('div');
        temp.textContent = str;
        return temp.innerHTML;
    },

    // Show toast notification (if Bootstrap toast is available)
    showToast: function(message, type = 'info') {
        // Simple alert fallback
        console.log(`[${type.toUpperCase()}] ${message}`);
    }
};

// Form Validation
const formValidation = {
    validateURL: function(url) {
        try {
            const urlObj = new URL(url);
            return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
        } catch {
            return false;
        }
    },

    validateFile: function(file) {
        const validExtensions = ['.html', '.htm'];
        const fileName = file.name.toLowerCase();
        const isValidExtension = validExtensions.some(ext => fileName.endsWith(ext));
        const maxSize = 16 * 1024 * 1024; // 16MB
        
        return {
            valid: isValidExtension && file.size <= maxSize,
            error: !isValidExtension ? 'Invalid file type' : 
                   file.size > maxSize ? 'File too large' : null
        };
    }
};

// Accessibility Helpers
const a11yHelpers = {
    // Announce to screen readers
    announce: function(message, priority = 'polite') {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', priority);
        announcement.className = 'visually-hidden';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    },

    // Set focus to element
    setFocus: function(element) {
        if (element && typeof element.focus === 'function') {
            element.focus();
        }
    },

    // Handle keyboard navigation for custom components
    handleKeyboardNav: function(event, actions) {
        const key = event.key;
        if (actions[key]) {
            event.preventDefault();
            actions[key]();
        }
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Web Accessibility Scanner initialized');
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Add loading states to forms
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function() {
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Scanning...';
                
                // Re-enable after timeout (in case of error)
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                }, 30000);
            }
        });
    });

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Alt+N: New scan
        if (e.altKey && e.key === 'n') {
            const newScanBtn = document.getElementById('newScan');
            if (newScanBtn && newScanBtn.offsetParent !== null) {
                e.preventDefault();
                newScanBtn.click();
            }
        }
        
        // Alt+D: Download report
        if (e.altKey && e.key === 'd') {
            const downloadBtn = document.getElementById('downloadReport');
            if (downloadBtn && downloadBtn.offsetParent !== null) {
                e.preventDefault();
                downloadBtn.click();
            }
        }
    });

    // Add tooltips if Bootstrap is available
    if (typeof bootstrap !== 'undefined' && bootstrap.Tooltip) {
        const tooltipTriggerList = [].slice.call(
            document.querySelectorAll('[data-bs-toggle="tooltip"]')
        );
        tooltipTriggerList.map(function(tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }

    // File input enhancement
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const validation = formValidation.validateFile(file);
                if (!validation.valid) {
                    alert(validation.error);
                    e.target.value = '';
                }
            }
        });
    }

    // URL input validation
    const urlInput = document.getElementById('urlInput');
    if (urlInput) {
        const validateInput = utils.debounce(function(e) {
            const url = e.target.value;
            if (url && !formValidation.validateURL(url)) {
                e.target.classList.add('is-invalid');
            } else {
                e.target.classList.remove('is-invalid');
            }
        }, 500);

        urlInput.addEventListener('input', validateInput);
    }

    // Announce page changes for screen readers
    const pageTitle = document.title;
    if (pageTitle) {
        a11yHelpers.announce(`Navigated to ${pageTitle}`);
    }
});

// Export for use in other scripts
window.AccessibilityScanner = {
    utils,
    formValidation,
    a11yHelpers
};
