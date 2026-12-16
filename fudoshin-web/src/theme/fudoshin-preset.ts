import { definePreset } from '@openng/optimus-ui-themes';
import Aura from '@openng/optimus-ui-themes/aura';

export const FudoshinPreset = definePreset(Aura, {
  primitive: {
    // Esquinas casi rectas, más sobrias y tradicionales
    borderRadius: {
      none: '0',
      xs: '1px',
      sm: '2px',
      md: '2px',
      lg: '3px',
      xl: '4px'
    }
  },
  semantic: {
    // Índigo tradicional (ai-iro)
    primary: {
      50: '#F2F3F8', 100: '#E6E8F1', 200: '#CACFE2', 300: '#9FA9D0', 400: '#5C6FBC',
      500: '#24357A', 600: '#1A2659', 700: '#16204B', 800: '#111A3B', 900: '#0E152F', 950: '#0A0E1F'
    },
    colorScheme: {
      light: {
        // Grises cálidos de papel y tinta en lugar de los grises azulados de Aura
        surface: {
          0: '#F7F3EA',
          50: '#EFE9DC',
          100: '#E7E0D1',
          200: '#DDD5C4',
          300: '#C9BFAB',
          400: '#A39D90',
          500: '#6A6457',
          600: '#545046',
          700: '#3A3731',
          800: '#2A2722',
          900: '#1C1A16',
          950: '#15130F'
        },
        // Fondo oscuro detrás del menú lateral, en tinta
        mask: {
          background: 'rgba(21, 19, 15, 0.5)'
        }
      }
    }
  }
});