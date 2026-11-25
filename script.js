const heroPreviews = {
      uiux: {
        badge: 'SaaS Design System',
        stat: '+64% Activation',
        title: 'Glassmorphic Product Architecture',
        desc: 'Multi-layered component libraries, dark/light tokens, and frictionless onboarding flows built in Figma & React.',
        percent: '94%',
        width: '94%'
      },
      brand: {
        badge: 'Identity & Art Direction',
        stat: '3.4x Brand Recall',
        title: 'Distinctive Visual Identities',
        desc: 'Custom logomarks, typography pairings, color systems, and comprehensive brand guidelines built to stand out.',
        percent: '97%',
        width: '97%'
      },
      web: {
        badge: 'Interactive Web & 3D',
        stat: '99/100 Speed',
        title: 'High-Velocity Marketing Sites',
        desc: 'Responsive frontend engineering with tactile glass cards, smooth motion choreography, and SEO-first markup.',
        percent: '99%',
        width: '99%'
      }
    };

    function switchHeroPreview(key, clickedTab) {
      document.querySelectorAll('.hero-tab').forEach((tab) => {
        tab.classList.remove('active');
        tab.classList.add('text-white/75');
      });
      clickedTab.classList.add('active');
      clickedTab.classList.remove('text-white/75');

      const data = heroPreviews[key];
      document.getElementById('preview-badge').textContent = data.badge;
      document.getElementById('preview-stat').textContent = data.stat;
      document.getElementById('preview-title').textContent = data.title;
      document.getElementById('preview-desc').textContent = data.desc;
      document.getElementById('preview-percent').textContent = data.percent;
      document.getElementById('preview-bar').style.width = data.width;
    }

    document.addEventListener('DOMContentLoaded', () => {
      const counters = document.querySelectorAll('.counter');
      const duration = 1800;

      const animateCounter = (el) => {
        const target = Number(el.getAttribute('data-target'));
        const suffix = el.getAttribute('data-suffix') || '';
        const startTime = performance.now();

        const update = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const currentValue = Math.floor(easeOut * target);

          el.textContent = currentValue + suffix;

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            el.textContent = target + suffix;
          }
        };

        requestAnimationFrame(update);
      };

      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );

      counters.forEach((counter) => observer.observe(counter));
    });