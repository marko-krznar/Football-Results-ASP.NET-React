import { DialogContentText, Button } from "@mui/material";
import { AppDialog } from "./AppDialog";

interface ModalDeleteExpenseProps {
	open: boolean;
	handleClose: () => void;
	handleConfirm: () => Promise<void> | void;
}

export default function ModalDeleteExpense({
	open,
	handleClose,
	handleConfirm,
}: ModalDeleteExpenseProps) {
	return (
		<AppDialog
			open={open}
			onClose={handleClose}
			title="Potvrda brisanja"
			maxWidth="xs"
			actions={
				<>
					<Button onClick={handleClose}>Odustani</Button>
					<Button onClick={handleConfirm} color="error" variant="contained">
						Obriši
					</Button>
				</>
			}
		>
			<DialogContentText>
				Jeste li sigurni da želite obrisati ovaj trošak?
			</DialogContentText>
		</AppDialog>
	);
}
