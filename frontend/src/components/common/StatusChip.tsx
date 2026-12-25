import { Chip, type ChipProps } from "@mui/material";

export interface StatusChipProps extends ChipProps {
	active?: boolean;
}

/**
 * Pill status indicator with optional broadcast-lamp glow using the tertiary token.
 */
export const StatusChip = ({
	active = false,
	sx,
	...props
}: StatusChipProps) => {
	return (
		<Chip
			size="small"
			sx={[
				(theme) => ({
					borderRadius: theme.radii.pill,
					fontWeight: 600,
					letterSpacing: "0.05em",
					textTransform: "uppercase",
					...(active
						? {
								backgroundColor: "rgba(0, 229, 255, 0.14)",
								color: theme.palette.tertiary.main,
								boxShadow: "0 0 8px 2px rgba(0, 229, 255, 0.3)",
							}
						: {
								backgroundColor: theme.palette.surface.highest,
								color: theme.palette.text.secondary,
							}),
				}),
				...(Array.isArray(sx) ? sx : sx ? [sx] : []),
			]}
			{...props}
		/>
	);
};
