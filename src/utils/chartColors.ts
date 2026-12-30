/**
 * Brand palette for charts (recharts takes literal colors, not CSS vars).
 * Burgundy #340A0E is the dominant brand color; navy #020c45 and olive
 * #81815D support it. Dark mode uses lighter tints so lines and bars stay
 * visible on the dark surfaces.
 *
 * Score-tier colors follow the score badges: olive = best, navy = good,
 * grey = fair, light burgundy = needs attention, burgundy = low.
 */
export function getChartColors(theme: 'light' | 'dark') {
  const dark = theme === 'dark';
  return {
    primary: dark ? '#c96b74' : '#340A0E',
    secondary: dark ? '#b5b592' : '#81815D',
    tiers: {
      excellent: dark ? ['#b5b592', '#cfcfb4'] : ['#6b6b4c', '#81815D'],
      good: dark ? ['#7a8ee0', '#9aaae8'] : ['#020c45', '#3a4887'],
      fair: dark ? ['#878ea0', '#a8aebf'] : ['#878ea0', '#b2b7c4'],
      attention: dark ? ['#de9299', '#edb9be'] : ['#b87077', '#dfb8bc'],
      low: dark ? ['#852831', '#b04a54'] : ['#340A0E', '#732930'],
    },
  };
}
