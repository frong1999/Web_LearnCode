/**
 * Code Interactions - LearnCode Portfolio
 * Copy code functionality and explanation toggles
 */

(function() {
  'use strict';

  class CodeInteractions {
    constructor() {
      this.init();
    }

    init() {
      this.initCopyButtons();
      this.initExplanationToggles();
      this.initFaqToggles();
      this.initMobileMenu();
      this.initNavScroll();
      this.initSmoothScroll();
      this.initRevealAnimations();
    }

    // Copy to Clipboard
    initCopyButtons() {
      const copyButtons = document.querySelectorAll('[data-copy-code]');
      
      copyButtons.forEach(button => {
        button.addEventListener('click', async (e) => {
          e.preventDefault();
          
          const codeBlock = button.closest('.code-block');
          if (!codeBlock) return;
          
          const code = codeBlock.querySelector('code') || codeBlock.querySelector('pre');
          if (!code) return;
          
          try {
            await navigator.clipboard.writeText(code.textContent);
            this.showCopiedState(button);
          } catch (err) {
            // Fallback for older browsers
            this.fallbackCopy(code.textContent, button);
          }
        });
      });
    }

    async fallbackCopy(text, button) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.cssText = 'position:fixed;left:-9999px;opacity:0;';
      document.body.appendChild(textarea);
      
      try {
        textarea.select();
        document.execCommand('copy');
        this.showCopiedState(button);
      } catch (err) {
        console.error('Failed to copy:', err);
      } finally {
        document.body.removeChild(textarea);
      }
    }

    showCopiedState(button) {
      const originalHTML = button.innerHTML;
      button.classList.add('copied');
      button.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span>Copied!</span>
      `;
      
      setTimeout(() => {
        button.classList.remove('copied');
        button.innerHTML = originalHTML;
      }, 2000);
    }

    // Explanation Toggle
    initExplanationToggles() {
      const toggles = document.querySelectorAll('[data-toggle-explanation]');
      
      toggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
          e.preventDefault();
          
          const targetId = toggle.getAttribute('data-toggle-explanation');
          let content = targetId 
            ? document.getElementById(targetId)
            : toggle.nextElementSibling;
          
          // If button is wrapped, find explanation from parent
          if (!content && toggle.parentElement?.nextElementSibling?.classList?.contains('explanation-content')) {
            content = toggle.parentElement.nextElementSibling;
          }
          
          if (!content) return;
          
          const isExpanded = toggle.classList.toggle('expanded');
          content.classList.toggle('visible', isExpanded);
          
          // Update aria-expanded
          toggle.setAttribute('aria-expanded', isExpanded);
          
          // Update text
          const textSpan = toggle.querySelector('span') || toggle;
          if (textSpan) {
            textSpan.textContent = isExpanded ? 'Hide Explanation' : 'Show Explanation';
          }
        });
      });
    }

    // FAQ Toggle
    initFaqToggles() {
      const faqItems = document.querySelectorAll('.faq-item');
      
      faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        
        question.addEventListener('click', () => {
          const isOpen = item.classList.toggle('open');
          question.setAttribute('aria-expanded', isOpen);
          
          // Close other items (optional accordion behavior)
          // faqItems.forEach(other => {
          //   if (other !== item && other.classList.contains('open')) {
          //     other.classList.remove('open');
          //     other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
          //   }
          // });
        });
      });
    }

    // Mobile Menu
    initMobileMenu() {
      const toggle = document.querySelector('.mobile-menu-toggle');
      const navLinks = document.querySelector('.nav-links');
      
      if (!toggle || !navLinks) return;
      
      toggle.addEventListener('click', () => {
        const isOpen = toggle.classList.toggle('active');
        navLinks.classList.toggle('open', isOpen);
        toggle.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });

      // Close menu when clicking a link
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          toggle.classList.remove('active');
          navLinks.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
          toggle.classList.remove('active');
          navLinks.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      });
    }

    // Navigation Scroll Effect
    initNavScroll() {
      const nav = document.querySelector('.main-nav');
      if (!nav) return;
      
      let ticking = false;
      
      const updateNav = () => {
        const scrolled = window.scrollY > 50;
        nav.classList.toggle('scrolled', scrolled);
        ticking = false;
      };
      
      window.addEventListener('scroll', () => {
        if (!ticking) {
          requestAnimationFrame(updateNav);
          ticking = true;
        }
      }, { passive: true });
    }

    // Smooth Scroll for anchor links
    initSmoothScroll() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
          const targetId = anchor.getAttribute('href');
          if (targetId === '#') return;
          
          const target = document.querySelector(targetId);
          if (!target) return;
          
          e.preventDefault();
          
          const navHeight = document.querySelector('.main-nav')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        });
      });
    }

    // Scroll Reveal Animations
    initRevealAnimations() {
      const revealElements = document.querySelectorAll('.reveal');
      
      if (!revealElements.length) return;
      if (!('IntersectionObserver' in window)) {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('visible'));
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      revealElements.forEach(el => observer.observe(el));
    }
  }

  // Initialize when DOM is ready
  function init() {
    new CodeInteractions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose class for potential re-initialization
  window.CodeInteractions = CodeInteractions;
})();
