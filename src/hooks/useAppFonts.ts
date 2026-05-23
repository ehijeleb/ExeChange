import { useFonts } from 'expo-font';

// Loads the Cabinet Grotesk family under the names referenced by the type scale
// (see src/theme/typography.ts). The real font files were obtained from
// Fontshare and live in assets/fonts; if they are ever removed, swap these
// requires for a clean geometric sans fallback and leave a TODO — never a serif.
export function useAppFonts(): { loaded: boolean; error: Error | null } {
  const [loaded, error] = useFonts({
    'CabinetGrotesk-Regular': require('../../assets/fonts/CabinetGrotesk-Regular.ttf'),
    'CabinetGrotesk-Medium': require('../../assets/fonts/CabinetGrotesk-Medium.ttf'),
    'CabinetGrotesk-Bold': require('../../assets/fonts/CabinetGrotesk-Bold.ttf'),
  });

  return { loaded, error: error ?? null };
}
