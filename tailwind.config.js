/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Gold and navy come from the Siren, Ithaca, Argo and Ephemeris icons.
        sun: '#F5B83D',
        navy: '#0F2440',
        ink: '#14181F',
        muted: '#4A5361',
        mist: '#EDF1F5',
        // One flat ground per featured app, taken from that app's own screens.
        siren: '#0B5560',
        argo: '#275C9E',
        mise: '#AE5237',
        space: '#05080D',
        sator: '#393384',
        ithaca: '#173A66',
        ephemeris: '#0B1B27',
      },
      fontFamily: {
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        title: '630',
      },
    },
  },
  plugins: [],
}
