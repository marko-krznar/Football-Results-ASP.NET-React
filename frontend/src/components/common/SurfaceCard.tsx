import { Paper, type PaperProps } from "@mui/material";

export interface SurfaceCardProps extends PaperProps {
	level?: "low" | "high" | "highest";
	interactive?: boolean;
}

/**
 * Tonal surface container following the Velocity Dark "No-Line" rule.
 * Uses background tonal shifts and large corner radii instead of borders.
 * Use `<Card>` for content cards; use `SurfaceCard` for non-Card tonal containers or when `level` is needed.
 */
export const SurfaceCard = ({
	level = "high",
	interactive = false,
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
					...(interactive
						? {
								transition: theme.transitions.create("background-color", {
									duration: theme.transitions.duration.short,
								}),
								"&:hover": {
									backgroundColor: theme.palette.surface.bright,
								},
							}
						: {}),
				}),
				...(Array.isArray(sx) ? sx : sx ? [sx] : []),
			]}
			{...props}
		>
			{children}
		</Paper>
	);
};
