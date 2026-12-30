/**
 * Brand palette for charts (recharts takes literal colors, not CSS vars).
 * Navy #020c45 is the primary series; olive #81815D the secondary.
 * Dark Neon uses luminous tints of the same hues so lines stay visible on
 * charcoal surfaces.
 *
 * Score-tier colors follow the score badges: olive = best, navy = good,
 * grey = fair, light burgundy = needs attention, burgundy = low.
 */
export function getChartColors(theme: 'light' | 'dark') {
  const dark = theme === 'dark';
  return {
    primary: dark ? '#7b8cff' : '#020c45',
    secondary: dark ? '#c4c497' : '#81815D',
    tiers: {
      excellent: dark ? ['#81815D', '#c4c497'] : ['#6b6b4c', '#81815D'],
      good: dark ? ['#4a5ee0', '#7b8cff'] : ['#020c45', '#3a4887'],
      fair: dark ? ['#5b5f68', '#8c9099'] : ['#878ea0', '#b2b7c4'],
      attention: dark ? ['#e07583', '#f0b3bc'] : ['#b87077', '#dfb8bc'],
      low: dark ? ['#8f2f3a', '#c4495a'] : ['#340A0E', '#732930'],
    },
  };
}
