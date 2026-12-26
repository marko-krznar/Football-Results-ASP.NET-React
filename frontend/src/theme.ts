import { alpha, createTheme, responsiveFontSizes } from "@mui/material";

const TEXT_PRIMARY = "#FFFFFF";
const TEXT_SECONDARY = "#ADAAAA";

declare module "@mui/material/styles" {
	interface SurfacePalette {
		main: string;
		low: string;
		high: string;
		highest: string;
		bright: string;
		lowest: string;
	}

	interface Palette {
		surface: SurfacePalette;
		primaryContainer: string;
		tertiary: {
			main: string;
			contrastText: string;
		};
		neutral: {
			main: string;
		};
		outlineVariant: string;
	}

	interface PaletteOptions {
		surface?: Partial<SurfacePalette>;
		primaryContainer?: string;
		tertiary?: {
			main: string;
			contrastText?: string;
		};
		neutral?: {
			main: string;
		};
		outlineVariant?: string;
	}

	/**
	 * Velocity layout spacing scale in rem.
	 * Use `theme.spacing()` for fine-grained 8px steps.
	 */
	interface CustomSpacing {
		1: string;
		4: string;
		6: string;
		8: string;
		12: string;
		16: string;
	}

	interface Radii {
		card: string;
		container: string;
		lg: string;
		md: string;
		pill: string;
	}

	interface Gradients {
		primaryAction: string;
	}

	interface Glass {
		background: string;
		backdropFilter: string;
	}

	interface Theme {
		customSpacing: CustomSpacing;
		radii: Radii;
		gradients: Gradients;
		glass: Glass;
	}

	interface ThemeOptions {
		customSpacing?: CustomSpacing;
		radii?: Radii;
		gradients?: Gradients;
		glass?: Glass;
	}

	interface TypographyVariants {
		micro: React.CSSProperties;
	}

	interface TypographyVariantsOptions {
		micro?: React.CSSProperties;
	}
}

declare module "@mui/material/Typography" {
	interface TypographyPropsVariantOverrides {
		micro: true;
	}
}

const baseTheme = createTheme({
	palette: {
		mode: "dark",
		primary: {
			main: "#90CAF9",
			contrastText: "#0E0E0E",
		},
		primaryContainer: "#6CA6D4",
		secondary: {
			main: "#263238",
			contrastText: "#FFFFFF",
		},
		tertiary: {
			main: "#00E5FF",
			contrastText: "#0E0E0E",
		},
		neutral: {
			main: "#121212",
		},
		error: {
			main: "#F07970",
		},
		background: {
			default: "#0E0E0E",
			paper: "#1A1A1A",
		},
		surface: {
			main: "#0E0E0E",
			lowest: "#080808",
			low: "#131313",
			high: "#1A1A1A",
			highest: "#222222",
			bright: "#2C2C2C",
		},
		text: {
			primary: TEXT_PRIMARY,
			secondary: TEXT_SECONDARY,
		},
		divider: "rgba(255, 255, 255, 0.08)",
		outlineVariant: "rgba(255, 255, 255, 0.15)",
	},
	customSpacing: {
		1: "0.35rem",
		4: "1.4rem",
		6: "2rem",
		8: "2.75rem",
		12: "4rem",
		16: "5.5rem",
	},
	radii: {
		card: "2rem",
		container: "3rem",
		lg: "1.25rem",
		md: "1rem",
		pill: "9999px",
	},
	gradients: {
		primaryAction: "linear-gradient(135deg, #90CAF9 0%, #6CA6D4 100%)",
	},
	glass: {
		background: "rgba(44, 44, 44, 0.6)",
		backdropFilter: "blur(20px)",
	},
	shape: {
		borderRadius: 16,
	},
	typography: {
		fontFamily: '"Lexend", sans-serif',
		fontSize: 16,
		h1: {
			fontFamily: '"Lexend", sans-serif',
			color: "#FFFFFF",
			lineHeight: 1.05,
			fontWeight: 700,
		},
		h2: {
			fontFamily: '"Lexend", sans-serif',
			color: "#FFFFFF",
			fontWeight: 700,
		},
		h3: {
			fontFamily: '"Lexend", sans-serif',
			color: "#FFFFFF",
			fontWeight: 700,
		},
		h4: {
			fontFamily: '"Lexend", sans-serif',
			color: "#FFFFFF",
			fontWeight: 700,
		},
		h5: {
			fontFamily: '"Lexend", sans-serif',
			color: "#FFFFFF",
			fontWeight: 600,
		},
		h6: {
			fontFamily: '"Lexend", sans-serif',
			color: "#FFFFFF",
			fontWeight: 600,
		},
		subtitle1: {
			fontFamily: '"Lexend", sans-serif',
			lineHeight: 1.2,
			fontWeight: 700,
			color: "#FFFFFF",
		},
		subtitle2: {
			fontFamily: '"Lexend", sans-serif',
			fontSize: "0.875rem",
			fontWeight: 500,
			color: TEXT_PRIMARY,
		},
		micro: {
			fontFamily: '"Lexend", sans-serif',
			fontSize: "0.7rem",
			lineHeight: 1.3,
			fontWeight: 500,
		},
		body1: {
			fontFamily: '"Lexend", sans-serif',
			color: "#ADAAAA",
		},
		body2: {
			fontFamily: '"Lexend", sans-serif',
			color: "#ADAAAA",
		},
		overline: {
			fontFamily: '"Lexend", sans-serif',
			textTransform: "uppercase",
			letterSpacing: "0.05em",
			fontWeight: 600,
		},
		button: {
			fontFamily: '"Lexend", sans-serif',
			fontWeight: 600,
			textTransform: "none",
		},
	},
	components: {
		MuiCssBaseline: {
			styleOverrides: (theme) => ({
				body: {
					backgroundColor: theme.palette.surface.main,
					color: theme.palette.text.primary,
				},
				"*:focus-visible": {
					outline: `2px solid ${theme.palette.primary.main}`,
					outlineOffset: "2px",
				},
			}),
		},
		MuiStack: {
			defaultProps: {
				useFlexGap: true,
			},
		},
		MuiPaper: {
			styleOverrides: {
				root: {
					backgroundImage: "none",
					boxShadow: "none",
				},
			},
		},
		MuiCard: {
			styleOverrides: {
				root: ({ theme }) => ({
					backgroundColor: theme.palette.surface.high,
					backgroundImage: "none",
					boxShadow: "none",
					border: "none",
					borderRadius: theme.radii.card,
					padding: theme.customSpacing[6],
					transition: theme.transitions.create("background-color", {
						duration: theme.transitions.duration.short,
					}),
				}),
			},
		},
		MuiCardContent: {
			styleOverrides: {
				root: ({ theme }) => ({
					display: "flex",
					flexDirection: "column",
					gap: theme.customSpacing[6],
					padding: 0,
					"&:last-child": {
						paddingBottom: 0,
					},
				}),
			},
		},
		MuiButton: {
			styleOverrides: {
				root: ({ theme }) => ({
					borderRadius: theme.radii.pill,
					textTransform: "none",
					fontWeight: 600,
					"&:focus-visible": {
						outline: `2px solid ${theme.palette.primary.main}`,
						outlineOffset: "2px",
					},
				}),
				containedPrimary: ({ theme }) => ({
					background: theme.gradients.primaryAction,
					color: theme.palette.primary.contrastText,
					boxShadow: "none",
					"&:hover": {
						background: theme.gradients.primaryAction,
						filter: "brightness(1.06)",
						boxShadow: "none",
					},
				}),
				containedSecondary: ({ theme }) => ({
					backgroundColor: theme.palette.surface.highest,
					color: theme.palette.text.primary,
					boxShadow: "none",
					"&:hover": {
						backgroundColor: theme.palette.surface.bright,
						boxShadow: "none",
					},
				}),
				textPrimary: ({ theme }) => ({
					backgroundColor: "transparent",
					color: theme.palette.primary.main,
					"&:hover": {
						backgroundColor: alpha(theme.palette.primary.main, 0.08),
					},
				}),
				sizeLarge: ({ theme }) => ({
					padding: `${theme.customSpacing[4]} ${theme.customSpacing[8]}`,
				}),
				outlined: ({ theme }) => ({
					borderColor: theme.palette.outlineVariant,
					"&:hover": {
						borderColor: theme.palette.primary.main,
						backgroundColor: alpha(theme.palette.primary.main, 0.08),
					},
				}),
			},
		},
		MuiOutlinedInput: {
			styleOverrides: {
				root: ({ theme }) => ({
					backgroundColor: theme.palette.surface.low,
					borderRadius: theme.radii.md,
					"& .MuiOutlinedInput-notchedOutline": {
						borderColor: "transparent",
					},
					"&:hover .MuiOutlinedInput-notchedOutline": {
						borderColor: alpha(theme.palette.primary.main, 0.2),
					},
					"&.Mui-focused .MuiOutlinedInput-notchedOutline": {
						borderColor: alpha(theme.palette.primary.main, 0.4),
						borderWidth: "1px",
					},
				}),
			},
		},
		MuiChip: {
			styleOverrides: {
				root: ({ theme }) => ({
					borderRadius: theme.radii.pill,
				}),
			},
		},
		MuiDialog: {
			styleOverrides: {
				paper: ({ theme }) => ({
					backgroundColor: theme.palette.surface.high,
					backgroundImage: "none",
					borderRadius: theme.radii.card,
					boxShadow: "0px 24px 48px rgba(0, 0, 0, 0.4)",
					border: "none",
				}),
			},
		},
		MuiTableCell: {
			styleOverrides: {
				root: {
					borderBottom: "none",
				},
			},
		},
	},
});

export const theme = responsiveFontSizes(baseTheme);
