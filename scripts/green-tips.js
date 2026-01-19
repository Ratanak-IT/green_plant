// ===================================
// GREEN TIPS PAGE FUNCTIONALITY
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // ===================================
    // ACCORDION FUNCTIONALITY
    // ===================================
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            const isActive = accordionItem.classList.contains('active');

            // Close all accordions in the same category
            const accordion = accordionItem.closest('.accordion');
            const allItems = accordion.querySelectorAll('.accordion-item');
            allItems.forEach(item => {
                item.classList.remove('active');
            });

            // Open clicked accordion if it wasn't active
            if (!isActive) {
                accordionItem.classList.add('active');
            }
        });
    });

    // ===================================
    // COPY TIP FUNCTIONALITY
    // ===================================
    const copyButtons = document.querySelectorAll('.copy-tip-btn');

    copyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent accordion from closing
            
            const tipText = button.getAttribute('data-tip');
            
            // Copy to clipboard
            if (navigator.clipboard) {
                navigator.clipboard.writeText(tipText).then(() => {
                    showToast('Tip copied to clipboard!');
                }).catch(err => {
                    console.error('Failed to copy:', err);
                    fallbackCopy(tipText);
                });
            } else {
                fallbackCopy(tipText);
            }

            // Button feedback
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i> Copied!';
            button.style.backgroundColor = 'var(--color-green)';
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.backgroundColor = 'var(--primary-color)';
            }, 2000);
        });
    });

    // Fallback copy method for older browsers
    function fallbackCopy(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        
        try {
            document.execCommand('copy');
            showToast('Tip copied to clipboard!');
        } catch (err) {
            console.error('Fallback copy failed:', err);
            showToast('Failed to copy tip');
        }
        
        document.body.removeChild(textArea);
    }
});
