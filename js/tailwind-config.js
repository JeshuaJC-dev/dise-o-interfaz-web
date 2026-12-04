/* ==========================================================================
   YE_ARCHIVE — Configuració tematitzada de Tailwind CDN
   Enllaça Tailwind exclusivament als tokens de css/tokens.css per evitar
   colors o mides per defecte fora del sistema de disseny.
   ========================================================================== */

tailwind.config = {
  corePlugins: {
    preflight: false
  },
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      fons: 'var(--color-fons)',
      superficie: 'var(--color-superficie)',
      elevada: 'var(--color-superficie-elevada)',
      primari: 'var(--color-primari)',
      'primari-hover': 'var(--color-primari-hover)',
      text: 'var(--color-text)',
      'text-secundari': 'var(--color-text-secundari)',
      'text-suau': 'var(--color-text-suau)',
      'text-invers': 'var(--color-text-invers)',
      vora: 'var(--color-vora)',
      'vora-forta': 'var(--color-vora-forta)',
      error: 'var(--color-error)',
      'error-fons': 'var(--color-error-fons)',
      exit: 'var(--color-exit)',
      'exit-fons': 'var(--color-exit-fons)'
    },
    fontFamily: {
      display: ['var(--font-display)'],
      marca: ['var(--font-marca)'],
      cos: ['var(--font-cos)']
    },
    borderRadius: {
      none: '0px',
      xs: 'var(--radius-xs)',
      sm: 'var(--radius-sm)',
      full: 'var(--radius-pill)'
    }
  }
};
