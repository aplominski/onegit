// onegit - client-side enhancements
(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {

    // --- Branch selector: auto-submit on change ---
    var branchSelect = document.querySelector('select[name="branch"]');
    if (branchSelect && branchSelect.getAttribute('onchange')) {
      // Already handled by inline onchange - enhance with visual feedback
      branchSelect.addEventListener('change', function() {
        this.style.opacity = '0.5';
      });
    }

    // --- Commit hash click-to-copy ---
    var hashLinks = document.querySelectorAll('.commit-hash-link');
    hashLinks.forEach(function(el) {
      // Remove the empty href to prevent page scroll
      if (el.getAttribute('href') === '' || el.getAttribute('href') === '#') {
        el.removeAttribute('href');
      }
      el.style.cursor = 'pointer';
      el.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var hash = this.textContent.trim();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(hash).then(function() {
            showToast('Copied: ' + hash);
          }).catch(function() {
            fallbackCopy(hash);
          });
        } else {
          fallbackCopy(hash);
        }
      });
    });

    // --- Copy commit hash fallback ---
    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Copied: ' + text);
      } catch (e) {
        // ignore
      }
      document.body.removeChild(ta);
    }

    // --- Toast notifications ---
    var toastTimer = null;
    function showToast(msg) {
      var existing = document.querySelector('.og-toast');
      if (existing) {
        existing.remove();
        if (toastTimer) clearTimeout(toastTimer);
      }
      var toast = document.createElement('div');
      toast.className = 'og-toast';
      toast.textContent = msg;
      Object.assign(toast.style, {
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#1f2937',
        border: '1px solid #374151',
        color: '#e5e7eb',
        fontSize: '12px',
        padding: '8px 16px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        zIndex: '9999',
        opacity: '0',
        transition: 'opacity 0.2s ease',
        fontFamily: "'DejaVu Sans Mono','Cascadia Code','Fira Code',monospace",
      });
      document.body.appendChild(toast);
      // Trigger animation
      requestAnimationFrame(function() {
        toast.style.opacity = '1';
      });
      toastTimer = setTimeout(function() {
        toast.style.opacity = '0';
        setTimeout(function() { toast.remove(); }, 200);
      }, 2500);
    }

  });
})();
