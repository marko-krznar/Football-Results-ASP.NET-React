import { Paper, type PaperProps } from "@mui/material";

export interface SurfaceCardProps extends PaperProps {
	level?: "low" | "high" | "highest";
}

/**
 * Tonal surface container following the Velocity Dark "No-Line" rule.
 * Uses background tonal shifts and large corner radii instead of borders.
 */
export const SurfaceCard = ({
	level = "high",
	sx,
	children,
	...props
}: SurfaceCardProps) => {
	return (
		<Paper
			elevation={0}
			sx={[
				(theme) => ({
					backgroundColor: theme.palette.surface[level],
					borderRadius: { xs: "1.5rem", sm: theme.radii.card },
					p: { xs: 2.5, sm: theme.customSpacing[6] },
					border: "none",
				}),
				...(Array.isArray(sx) ? sx : sx ? [sx] : []),
			]}
			{...props}
		>
			{children}
		</Paper>
	);
};
