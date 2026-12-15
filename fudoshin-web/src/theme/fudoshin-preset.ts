import { definePreset } from '@openng/optimus-ui-themes';
import Aura from '@openng/optimus-ui-themes/aura';

export const FudoshinPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#EEF0FF', 100: '#DFE2FF', 200: '#C2C7FE', 300: '#9BA2FC', 400: '#6A74F8',
      500: '#2D3BF5', 600: '#1E2BC9', 700: '#1A24A6', 800: '#161E85', 900: '#121866', 950: '#0B0F42'
    }
  }
});