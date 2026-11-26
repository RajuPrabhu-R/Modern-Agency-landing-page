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

    document.addEventListener("DOMContentLoaded", () => {
      const counters = document.querySelectorAll(".counter");
      const duration = 1600;

      const animateCounter = (el) => {
        const target = Number(el.getAttribute("data-target"));
        const suffix = el.getAttribute("data-suffix") || "";
        const startTime = performance.now();

        const update = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(easeOut * target) + suffix;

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
        { threshold: 0.25 }
      );

      counters.forEach((counter) => observer.observe(counter));

      const form = document.getElementById("contact-form");
      const status = document.getElementById("form-status");
      if (form && status) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          status.classList.remove("hidden");
          form.reset();
        });
      }
    });