import { ReactNode } from 'react';
import { renderHook } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@material-ui/core/styles';
import { RitiTokensProvider } from './RitiTokensProvider';
import { darkTokens, lightTokens } from './tokens';
import { useRitiTokens } from './useRitiTokens';

function muiWrapper(type: 'light' | 'dark') {
  const theme = createTheme({ palette: { type } });
  return ({ children }: { children: ReactNode }) => (
    <ThemeProvider theme={theme}>{children}</ThemeProvider>
  );
}

describe('useRitiTokens', () => {
  it('falls back to the singletons picked by palette type', () => {
    const light = renderHook(() => useRitiTokens(), {
      wrapper: muiWrapper('light'),
    });
    expect(light.result.current).toBe(lightTokens);

    const dark = renderHook(() => useRitiTokens(), {
      wrapper: muiWrapper('dark'),
    });
    expect(dark.result.current).toBe(darkTokens);
  });

  it('prefers tokens from RitiTokensProvider', () => {
    const branded = { ...lightTokens, deletionWarning: '#123456' };
    const Mui = muiWrapper('light');
    const { result } = renderHook(() => useRitiTokens(), {
      wrapper: ({ children }) => (
        <Mui>
          <RitiTokensProvider tokens={branded}>{children}</RitiTokensProvider>
        </Mui>
      ),
    });
    expect(result.current).toBe(branded);
  });
});
