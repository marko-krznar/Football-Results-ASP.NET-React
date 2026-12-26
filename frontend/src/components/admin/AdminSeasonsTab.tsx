import {
	Alert,
	Box,
	Button,
	Card,
	CardContent,
	CircularProgress,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
	FormControl,
	FormControlLabel,
	FormLabel,
	IconButton,
	Radio,
	RadioGroup,
	Stack,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useState } from "react";
import {
	useAddSeasonMutation,
	useDeleteSeasonMutation,
	useGetSeasonsQuery,
	useUpdateSeasonMutation,
	type Season,
} from "../../redux/api/seasonsApi";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs, { Dayjs } from "dayjs";

export default function AdminSeasonsTab() {
	const { data: seasons = [], isLoading, isError } = useGetSeasonsQuery();
	const [addSeason, { isLoading: isAdding }] = useAddSeasonMutation();
	const [updateSeason, { isLoading: isUpdating }] = useUpdateSeasonMutation();
	const [deleteSeason, { isLoading: isDeleting }] = useDeleteSeasonMutation();

	const [formModalOpen, setFormModalOpen] = useState(false);
	const [editingSeason, setEditingSeason] = useState<Season | null>(null);
	const [formError, setFormError] = useState<string>("");
	const [yearVal, setYearVal] = useState<Dayjs | null>(dayjs());
	const [type, setType] = useState<string>("Spring");
	const [startDate, setStartDate] = useState<Dayjs | null>(null);
	const [endDate, setEndDate] = useState<Dayjs | null>(null);

	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [deletingSeason, setDeletingSeason] = useState<Season | null>(null);

	const handleOpenAdd = () => {
		setEditingSeason(null);
		setFormError("");
		setYearVal(dayjs());
		setType("Spring");
		setStartDate(null);
		setEndDate(null);
		setFormModalOpen(true);
	};

	const handleOpenEdit = (season: Season) => {
		setEditingSeason(season);
		setFormError("");
		setYearVal(dayjs().year(season.year));
		setType(season.type || "Spring");
		setStartDate(dayjs(season.startDate));
		setEndDate(dayjs(season.endDate));
		setFormModalOpen(true);
	};

	const handleCloseForm = () => {
		setFormModalOpen(false);
		setEditingSeason(null);
		setFormError("");
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setFormError("");

		if (!yearVal || !type || !startDate || !endDate) {
			setFormError("Sva polja su obavezna.");
			return;
		}
		if (startDate.isAfter(endDate)) {
			setFormError("Datum završetka mora biti nakon datuma početka.");
			return;
		}

		const payload = {
			year: yearVal.year(),
			type,
			startDate: startDate.format("YYYY-MM-DD"),
			endDate: endDate.format("YYYY-MM-DD"),
		};

		try {
			if (editingSeason) {
				await updateSeason({ id: editingSeason.id, ...payload }).unwrap();
			} else {
				await addSeason(payload).unwrap();
			}
			handleCloseForm();
		} catch (err: unknown) {
			const apiError = err as { data?: { message?: string } };
			setFormError(
				apiError?.data?.message ||
					(editingSeason ? "Greška pri uređivanju sezone." : "Greška pri dodavanju sezone.")
			);
		}
	};

	const handleOpenDelete = (season: Season) => {
		setDeletingSeason(season);
		setDeleteDialogOpen(true);
	};

	const handleConfirmDelete = async () => {
		if (!deletingSeason) return;
		try {
			await deleteSeason(deletingSeason.id).unwrap();
			setDeleteDialogOpen(false);
			setDeletingSeason(null);
		} catch {
			setDeleteDialogOpen(false);
			setDeletingSeason(null);
		}
	};

	const isSaving = isAdding || isUpdating;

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
					<Typography variant="h3" component="h1" gutterBottom>
						Upravljanje sezonama
					</Typography>
					<Typography variant="body2" sx={{ color: "text.secondary" }}>
						Pregled svih natjecateljskih sezona i otvaranje nove sezone.
					</Typography>
				</Box>

				<Button
					variant="contained"
					color="primary"
					startIcon={<AddIcon />}
					onClick={handleOpenAdd}
					sx={{
						borderRadius: (t) => t.radii.lg,
						px: 2.5,
						py: 1,
						fontWeight: 600,
						textTransform: "none",
						whiteSpace: "nowrap",
					}}
				>
					Nova sezona
				</Button>
			</Stack>

			<Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", pb: { xs: 2.5, md: 3.5 } }}>
				<Card
					variant="outlined"
					sx={{
						backgroundColor: "background.paper",
						borderColor: "divider",
						borderRadius: (t) => t.radii.md,
					}}
				>
					<CardContent>
						{isLoading ? (
							<Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
								<CircularProgress />
							</Box>
						) : isError ? (
							<Alert severity="error">Učitavanje sezona nije uspjelo.</Alert>
						) : seasons.length === 0 ? (
							<Typography variant="body2" sx={{ color: "text.secondary", py: 2 }}>
								Nema kreiranih sezona.
							</Typography>
						) : (
							<TableContainer>
								<Table size="small">
									<TableHead>
										<TableRow>
											<TableCell sx={{ fontWeight: 700 }}>Naziv</TableCell>
											<TableCell sx={{ fontWeight: 700 }}>Početak</TableCell>
											<TableCell sx={{ fontWeight: 700 }}>Kraj</TableCell>
											<TableCell align="right" sx={{ fontWeight: 700 }}>
												Akcije
											</TableCell>
										</TableRow>
									</TableHead>
									<TableBody>
										{seasons.map((season) => (
											<TableRow key={season.id} hover>
												<TableCell sx={{ fontWeight: 500 }}>{season.name}</TableCell>
												<TableCell>
													{dayjs(season.startDate).format("DD.MM.YYYY.")}
												</TableCell>
												<TableCell>
													{dayjs(season.endDate).format("DD.MM.YYYY.")}
												</TableCell>
												<TableCell align="right">
													<IconButton
														size="small"
														color="primary"
														onClick={() => handleOpenEdit(season)}
														aria-label={`Uredi sezonu ${season.name}`}
													>
														<EditIcon fontSize="small" />
													</IconButton>
													<IconButton
														size="small"
														color="error"
														onClick={() => handleOpenDelete(season)}
														aria-label={`Izbriši sezonu ${season.name}`}
													>
														<DeleteOutlineIcon fontSize="small" />
													</IconButton>
												</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							</TableContainer>
						)}
					</CardContent>
				</Card>
			</Box>

			<Dialog open={formModalOpen} onClose={handleCloseForm} fullWidth maxWidth="xs">
				<DialogTitle>{editingSeason ? "Uredi sezonu" : "Nova sezona"}</DialogTitle>
				<Box component="form" onSubmit={handleSubmit}>
					<DialogContent>
						<LocalizationProvider dateAdapter={AdapterDayjs}>
							<Stack spacing={3} sx={{ pt: 1 }}>
								{formError && <Alert severity="error">{formError}</Alert>}

								<DatePicker
									label="Godina"
									views={["year"]}
									value={yearVal}
									onChange={(val) => setYearVal(val)}
									slotProps={{ textField: { required: true, fullWidth: true } }}
								/>

								<FormControl>
									<FormLabel id="season-type-label">Tip sezone</FormLabel>
									<RadioGroup
										row
										aria-labelledby="season-type-label"
										value={type}
										onChange={(e) => setType(e.target.value)}
									>
										<FormControlLabel value="Spring" control={<Radio />} label="Proljeće" />
										<FormControlLabel value="Autumn" control={<Radio />} label="Jesen" />
									</RadioGroup>
								</FormControl>

								<DatePicker
									label="Datum početka"
									value={startDate}
									onChange={(val) => setStartDate(val)}
									slotProps={{ textField: { required: true, fullWidth: true } }}
								/>

								<DatePicker
									label="Datum završetka"
									value={endDate}
									onChange={(val) => setEndDate(val)}
									slotProps={{ textField: { required: true, fullWidth: true } }}
								/>
							</Stack>
						</LocalizationProvider>
					</DialogContent>
					<DialogActions>
						<Button onClick={handleCloseForm} variant="outlined">
							Odustani
						</Button>
						<Button type="submit" variant="contained" color="primary" disabled={isSaving}>
							{isSaving ? <CircularProgress size={24} /> : "Spremi sezonu"}
						</Button>
					</DialogActions>
				</Box>
			</Dialog>

			<Dialog
				open={deleteDialogOpen}
				onClose={() => {
					setDeleteDialogOpen(false);
					setDeletingSeason(null);
				}}
				aria-labelledby="delete-season-dialog-title"
			>
				<DialogTitle id="delete-season-dialog-title">Potvrda brisanja</DialogTitle>
				<DialogContent>
					<DialogContentText>
						Jeste li sigurni da želite trajno izbrisati sezonu{" "}
						<strong>{deletingSeason?.name}</strong>? Ova radnja se ne može poništiti.
					</DialogContentText>
				</DialogContent>
				<DialogActions>
					<Button
						onClick={() => {
							setDeleteDialogOpen(false);
							setDeletingSeason(null);
						}}
						variant="outlined"
					>
						Odustani
					</Button>
					<Button
						onClick={handleConfirmDelete}
						color="error"
						variant="contained"
						disabled={isDeleting}
					>
						{isDeleting ? <CircularProgress size={24} /> : "Izbriši"}
					</Button>
				</DialogActions>
			</Dialog>
		</Stack>
	);
}
