import { DialogContentText, Button } from "@mui/material";
import { AppDialog } from "../common/AppDialog";

interface LogoutModalProps {
	open: boolean;
	onClose: () => void;
	onConfirm: () => Promise<void> | void;
}

export default function LogoutModal({ open, onClose, onConfirm }: LogoutModalProps) {
	return (
		<AppDialog
			open={open}
			onClose={onClose}
			title="Odjava"
			maxWidth="xs"
			actions={
				<>
					<Button onClick={onClose} sx={{ color: "text.secondary" }}>
						Odustani
					</Button>
					<Button onClick={onConfirm} color="error" variant="contained">
						Odjavi se
					</Button>
				</>
			}
		>
			<DialogContentText sx={{ color: "text.secondary" }}>
				Jeste li sigurni da se želite odjaviti?
			</DialogContentText>
		</AppDialog>
	);
}
