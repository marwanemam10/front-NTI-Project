/**
 * Brand palette for charts (recharts takes literal colors, not CSS vars).
 * Navy #020c45 and burgundy #340A0E vanish on the dark theme's navy
 * surfaces, so dark mode uses lighter tints of the same hues.
 */
export function getChartColors(theme: 'light' | 'dark') {
  const dark = theme === 'dark';
  return {
    navy: dark ? '#7a8ee0' : '#020c45',
    navyMid: dark ? '#4b61b8' : '#1f317a',
    navyDeep: dark ? '#2d4094' : '#16225c',
    navySoft: dark ? '#9aaae8' : '#3a4887',
    olive: dark ? '#b5b592' : '#81815D',
    oliveDeep: dark ? '#9c9c74' : '#6b6b4c',
    oliveSoft: dark ? '#cfcfb4' : '#999974',
    burgundy: dark ? '#c96b74' : '#340A0E',
    burgundySoft: dark ? '#de9299' : '#732930',
  };
}
