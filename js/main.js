/* ==========================================================================
   YE_ARCHIVE — Interacció mínima i accessible (Menú mòbil + Formularis)
   ========================================================================== */

(function () {
  'use strict';

  /* --- 1. Menú mòbil accessible amb teclat --- */
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.getElementById('nav-principal');

  if (menuToggle && siteNav) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
      siteNav.classList.remove('is-open');
    };

    const openMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Cerrar menú de navegación');
      siteNav.classList.add('is-open');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    siteNav.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    const desktopMedia = window.matchMedia('(min-width: 768px)');
    desktopMedia.addEventListener('change', (e) => {
      if (e.matches) closeMenu();
    });
  }

  /* --- 2. Validació accessible de formularis --- */
  const forms = document.querySelectorAll('.archive-form');

  const getErrorMessage = (input) => {
    const value = input.value.trim();
    if (input.hasAttribute('required') && value === '') {
      return input.type === 'email'
        ? '⚠ Introduce tu correo electrónico.'
        : '⚠ Este campo es obligatorio.';
    }
    if (input.hasAttribute('minlength') && value.length < Number(input.getAttribute('minlength'))) {
      return '⚠ Introduce al menos 2 caracteres.';
    }
    if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return '⚠ Formato de correo no válido (ejemplo: nombre@correo.com).';
    }
    return '';
  };

  const validateField = (input) => {
    const errorEl = document.getElementById(input.getAttribute('aria-describedby'));
    const message = getErrorMessage(input);

    if (message) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
      return false;
    }

    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
    return true;
  };

  forms.forEach((form) => {
    const inputs = Array.from(form.querySelectorAll('input'));
    const statusEl = form.querySelector('.form-status');

    inputs.forEach((input) => {
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          validateField(input);
        }
      });
      input.addEventListener('blur', () => {
        if (input.value.trim() !== '') {
          validateField(input);
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;

      inputs.forEach((input) => {
        const isValid = validateField(input);
        if (!isValid && !firstInvalid) {
          firstInvalid = input;
        }
      });

      if (firstInvalid) {
        if (statusEl) {
          statusEl.hidden = true;
          statusEl.textContent = '';
        }
        firstInvalid.focus();
        return;
      }

      if (statusEl) {
        const isPreorder = form.dataset.form === 'preorder';
        statusEl.textContent = isPreorder
          ? '✓ Solicitud registrada. Recibirás acceso anticipado en tu correo.'
          : '✓ Suscripción confirmada al boletín de YE_ARCHIVE.';
        statusEl.hidden = false;
      }
      form.reset();
    });
  });
})();
