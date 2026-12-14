import { definePreset } from '@openng/optimus-ui-themes';
import Aura from '@openng/optimus-ui-themes/aura';

export const FudoshinPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#EEF1FD', 100: '#D9DFFB', 200: '#B3BFF7', 300: '#8C9EF3', 400: '#5670E4',
      500: '#1F3FD0', 600: '#1B37B8', 700: '#172E99', 800: '#12247A', 900: '#0E1B5C', 950: '#09123D'
    }
  }
});