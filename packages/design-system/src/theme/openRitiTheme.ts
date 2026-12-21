import { buildOpenRitiTheme } from './buildOpenRitiTheme';
import { lightTokens } from './tokens';

/**
 * Default OpenRiti light theme. For the dark variant, see `openRitiDarkTheme`.
 * Both are produced by the same factory — to add a new theme, define a new
 * `ThemeTokens` object in `./tokens.ts` and build it here.
 */
export const openRitiTheme = buildOpenRitiTheme(lightTokens);
