import {
	Box,
	Button,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	Link,
	Stack,
	Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { LEAGUE_RULE_ANNEXES, LEAGUE_RULE_SECTIONS } from "../../data/rules";

interface RulesDialogProps {
	open: boolean;
	onClose: () => void;
}

export default function RulesDialog({ open, onClose }: RulesDialogProps) {
	return (
		<Dialog
			open={open}
			onClose={onClose}
			maxWidth="md"
			fullWidth
			scroll="paper"
			aria-labelledby="league-rules-dialog-title"
		>
			<DialogTitle
				id="league-rules-dialog-title"
				sx={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 2,
				}}
			>
				<Typography variant="h4" component="span" fontWeight="bold">
					Propozicije HPD Prsten Superlige
				</Typography>
				<IconButton aria-label="Zatvori" onClick={onClose} size="small">
					<CloseIcon />
				</IconButton>
			</DialogTitle>

			<DialogContent dividers>
				<Stack spacing={3}>
					{LEAGUE_RULE_SECTIONS.map((section) => (
						<Box
							key={section.title}
							sx={{
								p: 2,
								borderRadius: (theme) => theme.radii.card,
								backgroundColor: "surface.containerLow",
							}}
						>
							<Typography variant="h5" fontWeight="bold" color="primary.main" gutterBottom>
								{section.title}
							</Typography>
							<Stack component="ul" spacing={1} sx={{ pl: 2.5, m: 0 }}>
								{section.items.map((item, idx) => (
									<Box component="li" key={idx}>
										<Typography variant="body2" color="text.primary">
											{item.text}
											{item.link && (
												<>
													{" "}
													<Link
														href={item.link.url}
														target="_blank"
														rel="noopener noreferrer"
														sx={{
															display: "inline-flex",
															alignItems: "center",
															gap: 0.5,
														}}
													>
														{item.link.label}
														<OpenInNewIcon fontSize="inherit" />
													</Link>
												</>
											)}
										</Typography>
										{item.subItems && (
											<Stack component="ul" spacing={0.5} sx={{ pl: 2.5, mt: 0.5 }}>
												{item.subItems.map((sub, subIdx) => (
													<Box component="li" key={subIdx}>
														<Typography variant="body2" color="text.secondary">
															{sub}
														</Typography>
													</Box>
												))}
											</Stack>
										)}
									</Box>
								))}
							</Stack>
						</Box>
					))}

					<Box
						sx={{
							p: 2,
							borderRadius: (theme) => theme.radii.card,
							backgroundColor: "surface.containerHigh",
						}}
					>
						<Typography variant="h5" fontWeight="bold" color="tertiary.main" gutterBottom>
							Aneksi
						</Typography>
						<Stack spacing={2}>
							{LEAGUE_RULE_ANNEXES.map((annex, idx) => (
								<Box key={`${annex.date}-${idx}`}>
									<Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75, flexWrap: "wrap" }}>
										<Chip label={annex.date} size="small" color="primary" variant="outlined" />
										{annex.title && (
											<Chip label={annex.title} size="small" color="secondary" variant="filled" />
										)}
									</Box>
									<Stack component="ul" spacing={0.5} sx={{ pl: 2.5, m: 0 }}>
										{annex.items.map((item, itemIdx) => (
											<Box component="li" key={itemIdx}>
												<Typography variant="body2" color="text.primary">
													{item}
												</Typography>
											</Box>
										))}
									</Stack>
								</Box>
							))}
						</Stack>
					</Box>
				</Stack>
			</DialogContent>

			<DialogActions>
				<Button onClick={onClose} variant="contained">
					Zatvori
				</Button>
			</DialogActions>
		</Dialog>
	);
}
