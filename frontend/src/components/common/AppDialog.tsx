import {
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	type DialogProps,
} from "@mui/material";
import type { ReactNode } from "react";

export interface AppDialogProps {
	open: boolean;
	onClose: () => void;
	title: ReactNode;
	children: ReactNode;
	actions?: ReactNode;
	maxWidth?: DialogProps["maxWidth"];
	fullWidth?: boolean;
}

/**
 * Shared dialog wrapper that relies on the MuiDialog theme override for surface styling.
 */
export const AppDialog = ({
	open,
	onClose,
	title,
	children,
	actions,
	maxWidth = "sm",
	fullWidth = true,
}: AppDialogProps) => {
	return (
		<Dialog open={open} onClose={onClose} maxWidth={maxWidth} fullWidth={fullWidth}>
			<DialogTitle sx={{ px: 3, pt: 3, pb: 1.5 }}>{title}</DialogTitle>
			<DialogContent sx={{ px: 3, py: 1.5 }}>{children}</DialogContent>
			{actions ? (
				<DialogActions sx={{ px: 3, pb: 3, pt: 1.5 }}>{actions}</DialogActions>
			) : null}
		</Dialog>
	);
};
