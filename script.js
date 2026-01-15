// JAWS Screen Reader Testing Application - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Form Submission Handler
    const testForm = document.getElementById('test-form');
    if (testForm) {
        testForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Form submitted successfully! (This is a test form)');
        });
    }

    // Menu with Submenu
    const productsMenu = document.getElementById('products-menu');
    if (productsMenu) {
        productsMenu.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            const submenu = this.nextElementSibling;
            if (submenu) {
                submenu.style.display = isExpanded ? 'none' : 'block';
            }
        });
    }

    // Modal Dialog
    const openModal = document.getElementById('open-modal');
    const closeModal = document.getElementById('close-modal');
    const modal = document.getElementById('modal');
    const modalOverlay = document.getElementById('modal-overlay');
    let lastFocusedElement;

    if (openModal && modal) {
        openModal.addEventListener('click', function() {
            lastFocusedElement = document.activeElement;
            modal.removeAttribute('hidden');
            modalOverlay.removeAttribute('hidden');
            closeModal.focus();
            trapFocus(modal);
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', function() {
            modal.setAttribute('hidden', '');
            modalOverlay.setAttribute('hidden', '');
            if (lastFocusedElement) {
                lastFocusedElement.focus();
            }
        });
    }

    // Focus trap for modal
    function trapFocus(element) {
        const focusableElements = element.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        element.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusable) {
                        lastFocusable.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusable) {
                        firstFocusable.focus();
                        e.preventDefault();
                    }
                }
            }
            if (e.key === 'Escape') {
                closeModal.click();
            }
        });
    }

    // Tabs
    const tabs = document.querySelectorAll('[role="tab"]');
    const tabPanels = document.querySelectorAll('[role="tabpanel"]');

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', function() {
            activateTab(this);
        });

        tab.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                const nextTab = tabs[(index + 1) % tabs.length];
                activateTab(nextTab);
                nextTab.focus();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                const prevTab = tabs[(index - 1 + tabs.length) % tabs.length];
                activateTab(prevTab);
                prevTab.focus();
            } else if (e.key === 'Home') {
                e.preventDefault();
                activateTab(tabs[0]);
                tabs[0].focus();
            } else if (e.key === 'End') {
                e.preventDefault();
                activateTab(tabs[tabs.length - 1]);
                tabs[tabs.length - 1].focus();
            }
        });
    });

    function activateTab(tab) {
        tabs.forEach(t => {
            t.setAttribute('aria-selected', 'false');
            t.setAttribute('tabindex', '-1');
        });
        tabPanels.forEach(panel => {
            panel.setAttribute('hidden', '');
        });

        tab.setAttribute('aria-selected', 'true');
        tab.removeAttribute('tabindex');
        const panelId = tab.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        if (panel) {
            panel.removeAttribute('hidden');
        }
    }

    // Accordion
    const accordionButtons = document.querySelectorAll('.accordion-button');
    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            const contentId = this.getAttribute('aria-controls');
            const content = document.getElementById(contentId);
            if (content) {
                if (isExpanded) {
                    content.setAttribute('hidden', '');
                } else {
                    content.removeAttribute('hidden');
                }
            }
        });
    });

    // Table Sorting
    const sortButtons = document.querySelectorAll('.sort-button');
    let currentSortColumn = -1;
    let sortAscending = true;

    sortButtons.forEach(button => {
        button.addEventListener('click', function() {
            const columnIndex = parseInt(this.getAttribute('data-column'));
            const table = this.closest('table');
            const tbody = table.querySelector('tbody');
            const rows = Array.from(tbody.querySelectorAll('tr'));

            // Reset all sort indicators
            sortButtons.forEach(btn => {
                const arrow = btn.querySelector('[aria-hidden]');
                if (arrow) arrow.textContent = '↕';
            });

            // Determine sort direction
            if (currentSortColumn === columnIndex) {
                sortAscending = !sortAscending;
            } else {
                sortAscending = true;
                currentSortColumn = columnIndex;
            }

            // Sort rows
            rows.sort((a, b) => {
                const aText = a.cells[columnIndex].textContent.trim();
                const bText = b.cells[columnIndex].textContent.trim();
                
                if (sortAscending) {
                    return aText.localeCompare(bText);
                } else {
                    return bText.localeCompare(aText);
                }
            });

            // Update table
            rows.forEach(row => tbody.appendChild(row));

            // Update sort indicator
            const arrow = this.querySelector('[aria-hidden]');
            if (arrow) {
                arrow.textContent = sortAscending ? '↑' : '↓';
            }

            // Announce sort to screen readers
            const announcement = `Table sorted by ${this.textContent.trim()} in ${sortAscending ? 'ascending' : 'descending'} order`;
            announceToScreenReader(announcement);
        });
    });

    // ARIA Live Regions
    const politeButton = document.getElementById('polite-trigger');
    const politeRegion = document.getElementById('polite-region');
    let politeCount = 0;

    if (politeButton && politeRegion) {
        politeButton.addEventListener('click', function() {
            politeCount++;
            politeRegion.innerHTML = `<p>Status update ${politeCount}: The operation completed successfully at ${new Date().toLocaleTimeString()}</p>`;
        });
    }

    const assertiveButton = document.getElementById('assertive-trigger');
    const assertiveRegion = document.getElementById('assertive-region');
    let alertCount = 0;

    if (assertiveButton && assertiveRegion) {
        assertiveButton.addEventListener('click', function() {
            alertCount++;
            assertiveRegion.innerHTML = `<p><strong>Alert ${alertCount}:</strong> This is an urgent notification that requires immediate attention!</p>`;
        });
    }

    // Timer
    const timerStart = document.getElementById('timer-start');
    const timerStop = document.getElementById('timer-stop');
    const timerValue = document.getElementById('timer-value');
    let timerInterval;
    let timeRemaining = 10;

    if (timerStart && timerStop && timerValue) {
        timerStart.addEventListener('click', function() {
            timeRemaining = 10;
            timerValue.textContent = timeRemaining;
            timerStart.disabled = true;
            timerStop.disabled = false;

            timerInterval = setInterval(function() {
                timeRemaining--;
                timerValue.textContent = timeRemaining;

                if (timeRemaining <= 0) {
                    clearInterval(timerInterval);
                    timerStart.disabled = false;
                    timerStop.disabled = true;
                    const timerDisplay = document.getElementById('timer-display');
                    if (timerDisplay) {
                        timerDisplay.innerHTML = '<p><strong>Timer complete!</strong> Countdown has finished.</p>';
                    }
                }
            }, 1000);
        });

        timerStop.addEventListener('click', function() {
            clearInterval(timerInterval);
            timerStart.disabled = false;
            timerStop.disabled = true;
            const timerDisplay = document.getElementById('timer-display');
            if (timerDisplay) {
                timerDisplay.innerHTML = `<p>Timer stopped at ${timeRemaining} seconds remaining.</p>`;
            }
        });
    }

    // Results Panel - Observations
    const observationsInput = document.getElementById('observations-input');
    const saveObservations = document.getElementById('save-observations');
    const clearObservations = document.getElementById('clear-observations');
    const exportResults = document.getElementById('export-results');
    const saveStatus = document.getElementById('save-status');

    // Load saved observations on page load
    if (observationsInput) {
        const savedObservations = localStorage.getItem('jaws-test-observations');
        if (savedObservations) {
            observationsInput.value = savedObservations;
        }
    }

    // Save observations
    if (saveObservations) {
        saveObservations.addEventListener('click', function() {
            const observations = observationsInput.value;
            localStorage.setItem('jaws-test-observations', observations);
            showStatus('Observations saved successfully!', 'success');
        });
    }

    // Clear observations
    if (clearObservations) {
        clearObservations.addEventListener('click', function() {
            if (confirm('Are you sure you want to clear all observations?')) {
                observationsInput.value = '';
                localStorage.removeItem('jaws-test-observations');
                showStatus('Observations cleared.', 'success');
            }
        });
    }

    // Export results
    if (exportResults) {
        exportResults.addEventListener('click', function() {
            const checklistForm = document.getElementById('checklist-form');
            const checkedItems = checklistForm.querySelectorAll('input[type="checkbox"]:checked');
            const observations = observationsInput.value;

            let exportText = 'JAWS Screen Reader Testing Results\n';
            exportText += '===================================\n\n';
            exportText += `Date: ${new Date().toLocaleString()}\n\n`;
            
            exportText += 'Completed Checklist Items:\n';
            exportText += '--------------------------\n';
            if (checkedItems.length > 0) {
                checkedItems.forEach(item => {
                    const label = checklistForm.querySelector(`label[for="${item.id}"]`);
                    if (label) {
                        exportText += `✓ ${label.textContent}\n`;
                    }
                });
            } else {
                exportText += 'No items checked.\n';
            }

            exportText += '\n\nObservations and Issues:\n';
            exportText += '------------------------\n';
            exportText += observations || 'No observations recorded.\n';

            // Create and download file
            const blob = new Blob([exportText], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `jaws-test-results-${Date.now()}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            showStatus('Results exported successfully!', 'success');
        });
    }

    // Helper function to show status messages
    function showStatus(message, type) {
        if (saveStatus) {
            saveStatus.textContent = message;
            saveStatus.className = `status-message ${type}`;
            setTimeout(() => {
                saveStatus.textContent = '';
                saveStatus.className = 'status-message';
            }, 3000);
        }
    }

    // Helper function to announce to screen readers
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }

    // Load saved checklist state
    const checklistForm = document.getElementById('checklist-form');
    if (checklistForm) {
        const checkboxes = checklistForm.querySelectorAll('input[type="checkbox"]');
        
        // Load saved state
        checkboxes.forEach(checkbox => {
            const savedState = localStorage.getItem(`checkbox-${checkbox.id}`);
            if (savedState === 'true') {
                checkbox.checked = true;
            }
        });

        // Save state on change
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                localStorage.setItem(`checkbox-${this.id}`, this.checked);
            });
        });
    }

    // Keyboard shortcuts info
    console.log('JAWS Testing Application Loaded');
    console.log('Keyboard Navigation Tips:');
    console.log('- Tab: Navigate between interactive elements');
    console.log('- Shift+Tab: Navigate backwards');
    console.log('- Enter/Space: Activate buttons and links');
    console.log('- Arrow keys: Navigate tabs, menus, and radio buttons');
    console.log('- Escape: Close modal dialogs');
});
