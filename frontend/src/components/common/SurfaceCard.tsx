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
					borderRadius: theme.radii.card,
					p: theme.customSpacing[6],
					border: "none",
					transition: theme.transitions.create("background-color", {
						duration: theme.transitions.duration.short,
					}),
					"&:hover": {
						backgroundColor: theme.palette.surface.bright,
					},
				}),
				...(Array.isArray(sx) ? sx : sx ? [sx] : []),
			]}
			{...props}
		>
			{children}
		</Paper>
	);
};
