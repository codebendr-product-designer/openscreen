/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./index.html',
		'./src/**/*.{js,ts,jsx,tsx}',
		'./node_modules/@justpixelrepo/workspace-design-system/dist/**/*.{js,ts,jsx,tsx}',
	],
	theme: {
		extend: {
			/* ========================================
			   DRIFT BORDER RADIUS SYSTEM
			   ======================================== */
			borderRadius: {
				sm: 'var(--radius-sm)',   // 8px
				md: 'var(--radius-md)',   // 12px
				lg: 'var(--radius-lg)',   // 16px
				DEFAULT: 'var(--radius)', // 12px
			},

			/* ========================================
			   DRIFT ELEVATION/SHADOW SYSTEM
			   ======================================== */
			boxShadow: {
				'elevation-1': 'var(--shadow-sm)',
				'elevation-2': 'var(--shadow-md)',
				'elevation-3': 'var(--shadow-lg)',
				'glass': 'var(--shadow-glass)',
			},

			/* ========================================
			   DRIFT DURATION SYSTEM
			   ======================================== */
			transitionDuration: {
				'fast': 'var(--duration-fast)',     // 150ms
				'normal': 'var(--duration-normal)', // 200ms
				'slow': 'var(--duration-slow)',     // 300ms
			},

			/* ========================================
			   DRIFT EASING SYSTEM
			   ======================================== */
			transitionTimingFunction: {
				'fall': 'var(--ease-fall)',
				'bounce': 'var(--ease-bounce)',
				'stack': 'var(--ease-stack)',
			},

			/* ========================================
			   COLOR SYSTEM (Using CSS Variables)
			   ======================================== */
			colors: {
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
					green: 'hsl(var(--accent-green))',
					blue: 'hsl(var(--accent-blue))',
					pink: 'hsl(var(--accent-pink))',
					red: 'hsl(var(--accent-red))',
					yellow: 'hsl(var(--accent-yellow))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))',
				},
			},

			/* ========================================
			   ANIMATION KEYFRAMES
			   ======================================== */
			keyframes: {
				'float-in': {
					from: { opacity: '0', transform: 'translateY(-20px) scale(0.95)' },
					to: { opacity: '1', transform: 'translateY(0) scale(1)' },
				},
				'slide-up': {
					from: { opacity: '0', transform: 'translateY(20px)' },
					to: { opacity: '1', transform: 'translateY(0)' },
				},
				'scale-in': {
					from: { opacity: '0', transform: 'scale(0.95)' },
					to: { opacity: '1', transform: 'scale(1)' },
				},
				'fade-in': {
					from: { opacity: '0' },
					to: { opacity: '1' },
				},
			},

			/* ========================================
			   ANIMATION UTILITIES
			   ======================================== */
			animation: {
				'float-in': 'float-in 0.4s var(--ease-fall) forwards',
				'slide-up': 'slide-up 0.3s var(--ease-fall) forwards',
				'scale-in': 'scale-in 0.2s var(--ease-fall) forwards',
				'fade-in': 'fade-in 0.2s var(--ease-fall) forwards',
			},
		},
	},
	plugins: [
		require('tailwindcss-animate'),
	],
};
