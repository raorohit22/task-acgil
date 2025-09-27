import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: "2rem",
			screens: {
				"2xl": "1400px",
			},
		},
		extend: {
			screens: {
				xs: "475px",
				sm: "640px",
				md: "768px",
				lg: "1024px",
				xl: "1280px",
				"2xl": "1536px",
				"3xl": "1920px",
				"4xl": "2560px",
				mobile: "480px",
				tablet: "768px",
				desktop: "1024px",
				wide: "1440px",
				ultrawide: "2560px",
			},
			colors: {
				border: "hsl(var(--border))",
				input: "hsl(var(--input))",
				ring: "hsl(var(--ring))",
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				primary: {
					DEFAULT: "hsl(var(--primary))",
					foreground: "hsl(var(--primary-foreground))",
					light: "hsl(var(--primary-light))",
					dark: "hsl(var(--primary-dark))",
				},
				secondary: {
					DEFAULT: "hsl(var(--secondary))",
					foreground: "hsl(var(--secondary-foreground))",
				},
				destructive: {
					DEFAULT: "hsl(var(--destructive))",
					foreground: "hsl(var(--destructive-foreground))",
				},
				muted: {
					DEFAULT: "hsl(var(--muted))",
					foreground: "hsl(var(--muted-foreground))",
				},
				accent: {
					DEFAULT: "hsl(var(--accent))",
					foreground: "hsl(var(--accent-foreground))",
					light: "hsl(var(--accent-light))",
				},
				success: {
					DEFAULT: "hsl(var(--success))",
					foreground: "hsl(var(--success-foreground))",
				},
				warning: {
					DEFAULT: "hsl(var(--warning))",
					foreground: "hsl(var(--warning-foreground))",
				},
				popover: {
					DEFAULT: "hsl(var(--popover))",
					foreground: "hsl(var(--popover-foreground))",
				},
				card: {
					DEFAULT: "hsl(var(--card))",
					foreground: "hsl(var(--card-foreground))",
				},
				sidebar: {
					DEFAULT: "hsl(var(--sidebar-background))",
					foreground: "hsl(var(--sidebar-foreground))",
					primary: "hsl(var(--sidebar-primary))",
					"primary-foreground": "hsl(var(--sidebar-primary-foreground))",
					accent: "hsl(var(--sidebar-accent))",
					"accent-foreground": "hsl(var(--sidebar-accent-foreground))",
					border: "hsl(var(--sidebar-border))",
					ring: "hsl(var(--sidebar-ring))",
				},
				brand: {
					blue: {
						50: "#eff6ff",
						100: "#dbeafe",
						200: "#bfdbfe",
						300: "#93c5fd",
						400: "#60a5fa",
						500: "#3b82f6",
						600: "#2563eb",
						700: "#1d4ed8",
						800: "#1e40af",
						900: "#1e3a8a",
					},
					green: {
						50: "#f0fdf4",
						100: "#dcfce7",
						200: "#bbf7d0",
						300: "#86efac",
						400: "#4ade80",
						500: "#22c55e",
						600: "#16a34a",
						700: "#15803d",
						800: "#166534",
						900: "#14532d",
					},
					purple: {
						50: "#faf5ff",
						100: "#f3e8ff",
						200: "#e9d5ff",
						300: "#d8b4fe",
						400: "#c084fc",
						500: "#a855f7",
						600: "#9333ea",
						700: "#7c3aed",
						800: "#6b21a8",
						900: "#581c87",
					},
					orange: {
						50: "#fff7ed",
						100: "#ffedd5",
						200: "#fed7aa",
						300: "#fdba74",
						400: "#fb923c",
						500: "#f97316",
						600: "#ea580c",
						700: "#c2410c",
						800: "#9a3412",
						900: "#7c2d12",
					},
					pink: {
						50: "#fdf2f8",
						100: "#fce7f3",
						200: "#fbcfe8",
						300: "#f9a8d4",
						400: "#f472b6",
						500: "#ec4899",
						600: "#db2777",
						700: "#be185d",
						800: "#9d174d",
						900: "#831843",
					},
					sky: {
						50: "#f0f9ff",
						100: "#e0f2fe",
						200: "#bae6fd",
						300: "#7dd3fc",
						400: "#38bdf8",
						500: "#0ea5e9",
						600: "#0284c7",
						700: "#0369a1",
						800: "#075985",
						900: "#0c4a6e",
					},
					cyan: {
						50: "#ecfeff",
						100: "#cffafe",
						200: "#a5f3fc",
						300: "#67e8f9",
						400: "#22d3ee",
						500: "#06b6d4",
						600: "#0891b2",
						700: "#0e7490",
						800: "#155e75",
						900: "#164e63",
					},
					indigo: {
						50: "#eef2ff",
						100: "#e0e7ff",
						200: "#c7d2fe",
						300: "#a5b4fc",
						400: "#818cf8",
						500: "#6366f1",
						600: "#4f46e5",
						700: "#4338ca",
						800: "#3730a3",
						900: "#312e81",
					},
				},
				// Social media brand colors
				social: {
					facebook: "#1877f2",
					twitter: "#1da1f2",
					linkedin: "#0077b5",
					instagram: "#e4405f",
				},
				white: "#ffffff",
				black: "#000000",
				transparent: "transparent",
				gray: {
					50: "#f9fafb",
					100: "#f3f4f6",
					200: "#e5e7eb",
					300: "#d1d5db",
					400: "#9ca3af",
					500: "#6b7280",
					600: "#4b5563",
					700: "#374151",
					800: "#1f2937",
					900: "#111827",
				},
				"css-primary": "hsl(217 91% 35%)", // Light mode primary
				"css-primary-dark": "hsl(217 91% 25%)", // Light mode primary dark
				"css-primary-light": "hsl(217 91% 45%)", // Light mode primary light
				"css-accent": "hsl(175 70% 41%)", // Light mode accent
				"css-accent-light": "hsl(175 70% 51%)", // Light mode accent light
				"css-success": "hsl(145 63% 42%)", // Light mode success
				"css-warning": "hsl(38 92% 50%)", // Light mode warning
				"css-destructive": "hsl(0 84% 60%)", // Light mode destructive
				"css-background": "hsl(0 0% 100%)", // Light mode background
				"css-foreground": "hsl(225 15% 15%)", // Light mode foreground
				"css-muted": "hsl(215 25% 97%)", // Light mode muted
				"css-muted-foreground": "hsl(225 7% 45%)", // Light mode muted foreground
				"css-border": "hsl(215 25% 88%)", // Light mode border
				"css-card": "hsl(0 0% 100%)", // Light mode card
				"css-card-foreground": "hsl(225 15% 15%)", // Light mode card foreground
				// Dark mode colors
				"css-primary-dark-mode": "hsl(217 91% 45%)", // Dark mode primary
				"css-accent-dark-mode": "hsl(175 70% 51%)", // Dark mode accent
				"css-success-dark-mode": "hsl(145 63% 52%)", // Dark mode success
				"css-warning-dark-mode": "hsl(38 92% 60%)", // Dark mode warning
				"css-destructive-dark-mode": "hsl(0 84% 70%)", // Dark mode destructive
				"css-background-dark-mode": "hsl(225 25% 8%)", // Dark mode background
				"css-foreground-dark-mode": "hsl(0 0% 95%)", // Dark mode foreground
				"css-muted-dark-mode": "hsl(225 25% 15%)", // Dark mode muted
				"css-muted-foreground-dark-mode": "hsl(225 7% 65%)", // Dark mode muted foreground
				"css-border-dark-mode": "hsl(225 25% 18%)", // Dark mode border
				"css-card-dark-mode": "hsl(225 25% 10%)", // Dark mode card
				"css-card-foreground-dark-mode": "hsl(0 0% 95%)", // Dark mode card foreground
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
			},
			backgroundImage: {
				"gradient-primary": "var(--gradient-primary)",
				"gradient-hero": "var(--gradient-hero)",
				"gradient-subtle": "var(--gradient-subtle)",
				// Additional gradients from CSS
				"gradient-primary-css":
					"linear-gradient(135deg, hsl(217 91% 35%), hsl(175 70% 41%))",
				"gradient-hero-css":
					"linear-gradient(135deg, hsl(217 91% 35%) 0%, hsl(175 70% 41%) 100%)",
				"gradient-subtle-css":
					"linear-gradient(180deg, hsl(0 0% 100%) 0%, hsl(215 25% 97%) 100%)",
				// Dark mode gradients
				"gradient-primary-dark":
					"linear-gradient(135deg, hsl(217 91% 45%), hsl(175 70% 51%))",
				"gradient-hero-dark":
					"linear-gradient(135deg, hsl(217 91% 45%) 0%, hsl(175 70% 51%) 100%)",
				"gradient-subtle-dark":
					"linear-gradient(180deg, hsl(225 25% 8%) 0%, hsl(225 25% 12%) 100%)",
			},
			boxShadow: {
				soft: "var(--shadow-soft)",
				medium: "var(--shadow-medium)",
				strong: "var(--shadow-strong)",
				// Additional shadows from CSS
				"soft-css": "0 4px 20px -2px hsl(217 91% 35% / 0.1)",
				"medium-css": "0 8px 30px -4px hsl(217 91% 35% / 0.15)",
				"strong-css": "0 20px 40px -8px hsl(217 91% 35% / 0.2)",
				// Dark mode shadows
				"soft-dark": "0 4px 20px -2px hsl(0 0% 0% / 0.3)",
				"medium-dark": "0 8px 30px -4px hsl(0 0% 0% / 0.4)",
				"strong-dark": "0 20px 40px -8px hsl(0 0% 0% / 0.5)",
			},
			fontFamily: {
				sans: ["Inter", "system-ui", "sans-serif"],
			},
			fontSize: {
				xs: ["0.75rem", { lineHeight: "1rem" }], // 12px
				sm: ["0.875rem", { lineHeight: "1.25rem" }], // 14px
				md: ["1rem", { lineHeight: "1.5rem" }], // 16px
				base: ["1.125rem", { lineHeight: "1.75rem" }], // 18px
				lg: ["1.25rem", { lineHeight: "1.75rem" }], // 20px
				xl: ["1.5rem", { lineHeight: "2rem" }], // 24px
				"2xl": ["1.75rem", { lineHeight: "2rem" }], // 28px
				"3xl": ["2.25rem", { lineHeight: "2.5rem" }], // 36px
				"4xl": ["2.5rem", { lineHeight: "2.75rem" }], // 40px
				"5xl": ["3.125rem", { lineHeight: "3.5rem" }], // 50px
			},
			// Additional utilities from CSS
			backgroundSize: {
				pattern: "24px 24px",
			},
			// Animation durations from CSS
			animationDuration: {
				"fade-in": "0.6s",
				"fade-in-up": "0.8s",
				"fade-in-up-delay": "0.8s",
				"fade-in-up-delay-2": "0.8s",
				gradient: "3s",
				float: "6s",
			},
			// Animation delays from CSS
			animationDelay: {
				"fade-in-up-delay": "0.2s",
				"fade-in-up-delay-2": "0.4s",
			},
			spacing: {
				"18": "4.5rem",
				"88": "22rem",
				"128": "32rem",
				"144": "36rem",
			},
			maxWidth: {
				"8xl": "88rem",
				"9xl": "96rem",
			},
			zIndex: {
				"60": "60",
				"70": "70",
				"80": "80",
				"90": "90",
				"100": "100",
			},
			keyframes: {
				"accordion-down": {
					from: {
						height: "0",
					},
					to: {
						height: "var(--radix-accordion-content-height)",
					},
				},
				"accordion-up": {
					from: {
						height: "var(--radix-accordion-content-height)",
					},
					to: {
						height: "0",
					},
				},
				fadeIn: {
					"0%": {
						opacity: "0",
					},
					"100%": {
						opacity: "1",
					},
				},
				fadeInUp: {
					"0%": {
						opacity: "0",
						transform: "translateY(30px)",
					},
					"100%": {
						opacity: "1",
						transform: "translateY(0)",
					},
				},
				gradient: {
					"0%, 100%": {
						"background-position": "0% 50%",
					},
					"50%": {
						"background-position": "100% 50%",
					},
				},
				float: {
					"0%, 100%": {
						transform: "translateY(0px)",
					},
					"50%": {
						transform: "translateY(-20px)",
					},
				},
			},
			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
				"fade-in": "fadeIn 0.6s ease-out",
				"fade-in-up": "fadeInUp 0.8s ease-out",
				"fade-in-up-delay": "fadeInUp 0.8s ease-out 0.2s both",
				"fade-in-up-delay-2": "fadeInUp 0.8s ease-out 0.4s both",
				gradient: "gradient 3s ease infinite",
				float: "float 6s ease-in-out infinite",
			},
		},
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
