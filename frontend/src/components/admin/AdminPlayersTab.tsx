import {
	Alert,
	Box,
	Button,
	Card,
	CardContent,
	CircularProgress,
	IconButton,
	Stack,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TextField,
	Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import { AppDialog } from "../common/AppDialog";
import { useState } from "react";
import {
	useAddPlayerMutation,
	useGetPlayersQuery,
	useUpdatePlayerMutation,
	type Player,
} from "../../redux/api/playersApi";

export default function AdminPlayersTab() {
	const { data: playersList, isLoading: isFetching } = useGetPlayersQuery();
	const [addPlayer, { isLoading: isAdding }] = useAddPlayerMutation();
	const [updatePlayer, { isLoading: isUpdating }] = useUpdatePlayerMutation();

	const [newPlayerName, setNewPlayerName] = useState("");
	const [addModalOpen, setAddModalOpen] = useState(false);
	const [successMsg, setSuccessMsg] = useState("");
	const [formError, setFormError] = useState("");

	// Edit modal state
	const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
	const [editPlayerName, setEditPlayerName] = useState("");
	const [editModalOpen, setEditModalOpen] = useState(false);
	const [editError, setEditError] = useState("");

	const handleAddSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setSuccessMsg("");
		setFormError("");

		if (!newPlayerName.trim()) {
			setFormError("Unesite ime igrača.");
			return;
		}

		try {
			await addPlayer({ name: newPlayerName.trim() }).unwrap();
			setSuccessMsg("Igrač je uspješno dodan!");
			setNewPlayerName("");
		} catch (err: unknown) {
			const apiError = err as { data?: { message?: string } };
			setFormError(apiError?.data?.message || "Greška pri dodavanju igrača.");
		}
	};

	const handleOpenEditModal = (player: Player) => {
		setEditingPlayer(player);
		setEditPlayerName(player.name);
		setEditError("");
		setEditModalOpen(true);
	};

	const handleCloseEditModal = () => {
		setEditModalOpen(false);
		setEditingPlayer(null);
		setEditPlayerName("");
		setEditError("");
	};

	const handleEditSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!editingPlayer || !editPlayerName.trim()) return;

		try {
			await updatePlayer({ id: editingPlayer.id, name: editPlayerName.trim() }).unwrap();
			handleCloseEditModal();
			setSuccessMsg("Igrač je uspješno ažuriran!");
		} catch (err: unknown) {
			const apiError = err as { data?: { message?: string } };
			setEditError(apiError?.data?.message || "Greška pri uređivanju igrača.");
		}
	};

	return (
		<Stack spacing={3} sx={{ flex: 1, minHeight: 0 }}>
			<Stack
				direction={{ xs: "column", sm: "row" }}
				alignItems={{ xs: "flex-start", sm: "center" }}
				justifyContent="space-between"
				spacing={2}
				sx={{ flexShrink: 0 }}
			>
				<Box>
					<Typography variant="h3" component="h2" gutterBottom>
						Upravljanje igračima
					</Typography>
					<Typography variant="body2" sx={{ color: "text.secondary" }}>
						Popis registriranih igrača lige i brzo dodavanje novih članova.
					</Typography>
				</Box>

				<Button
					variant="contained"
					color="primary"
					startIcon={<AddIcon />}
					onClick={() => {
						setFormError("");
						setNewPlayerName("");
						setAddModalOpen(true);
					}}
					sx={{
						borderRadius: (t) => t.radii.lg,
						px: 2.5,
						py: 1,
						fontWeight: 600,
						textTransform: "none",
						whiteSpace: "nowrap",
					}}
				>
					Dodaj igrača
				</Button>
			</Stack>

			<Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", pb: { xs: 2.5, md: 3.5 } }}>
				<Stack spacing={3}>
					<Card
				sx={{
					backgroundColor: "background.paper",
					borderColor: "divider",
					borderRadius: (t) => t.radii.md,
				}}
			>
				<CardContent>
					{formError && (
						<Alert severity="error" sx={{ mb: 2 }}>
							{formError}
						</Alert>
					)}
					{successMsg && (
						<Alert severity="success" sx={{ mb: 2 }}>
							{successMsg}
						</Alert>
					)}

					{/* Players table */}
					<Box sx={{ mt: 1 }}>
						{isFetching ? (
							<CircularProgress sx={{ display: "block", mx: "auto", my: 2 }} />
						) : (
							<TableContainer>
								<Table size="small">
									<TableHead>
										<TableRow>
											<TableCell sx={{ color: "text.primary", fontWeight: "bold", width: 70 }}>
												ID
											</TableCell>
											<TableCell sx={{ color: "text.primary", fontWeight: "bold" }}>
												Ime i prezime
											</TableCell>
											<TableCell align="right" sx={{ color: "text.primary", fontWeight: "bold" }}>
												Akcije
											</TableCell>
										</TableRow>
									</TableHead>
									<TableBody>
										{playersList?.map((player) => (
											<TableRow
												key={player.id}
												sx={{ "&:hover": { backgroundColor: "action.hover" } }}
											>
												<TableCell sx={{ color: "text.secondary" }}>
													#{player.id}
												</TableCell>
												<TableCell sx={{ color: "text.primary", fontWeight: 500 }}>
													{player.name}
												</TableCell>
												<TableCell align="right">
													<IconButton
														color="primary"
														onClick={() => handleOpenEditModal(player)}
														aria-label={`Uredi ${player.name}`}
														size="small"
													>
														<EditIcon fontSize="small" />
													</IconButton>
												</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							</TableContainer>
						)}
					</Box>
				</CardContent>
			</Card>

			{/* Edit Player Modal */}
			<AppDialog
				open={editModalOpen}
				onClose={handleCloseEditModal}
				title="Uredi igrača"
				maxWidth="xs"
				actions={
					<>
						<Button onClick={handleCloseEditModal} variant="outlined">
							Odustani
						</Button>
						<Button
							type="submit"
							form="edit-player-form"
							variant="contained"
							color="primary"
							disabled={isUpdating}
						>
							{isUpdating ? <CircularProgress size={24} /> : "Spremi izmjene"}
						</Button>
					</>
				}
			>
				<Box id="edit-player-form" component="form" onSubmit={handleEditSubmit}>
					{editError && (
						<Alert severity="error" sx={{ mb: 2 }}>
							{editError}
						</Alert>
					)}
					<TextField
						autoFocus
						margin="dense"
						label="Ime i prezime"
						type="text"
						fullWidth
						value={editPlayerName}
						onChange={(e) => setEditPlayerName(e.target.value)}
						required
					/>
				</Box>
			</AppDialog>
			<AppDialog
				open={addModalOpen}
				onClose={() => setAddModalOpen(false)}
				title="Novi igrač"
				maxWidth="xs"
				actions={
					<>
						<Button onClick={() => setAddModalOpen(false)} variant="outlined">
							Odustani
						</Button>
						<Button
							type="submit"
							form="add-player-form"
							variant="contained"
							color="primary"
							disabled={isAdding}
						>
							{isAdding ? <CircularProgress size={24} /> : "Dodaj igrača"}
						</Button>
					</>
				}
			>
				<Box
					id="add-player-form"
					component="form"
					onSubmit={async (e) => {
						await handleAddSubmit(e);
						setAddModalOpen(false);
					}}
				>
					<TextField
						autoFocus
						margin="dense"
						label="Ime i prezime igrača"
						type="text"
						fullWidth
						value={newPlayerName}
						onChange={(e) => setNewPlayerName(e.target.value)}
						required
					/>
				</Box>
			</AppDialog>
				</Stack>
			</Box>
		</Stack>
	);
}
