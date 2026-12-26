import { useState } from "react";
import { useNavigate } from "react-router";
import {
	alpha,
	Box,
	Button,
	Container,
	IconButton,
	InputAdornment,
	TextField,
	Typography,
	Alert,
	CircularProgress,
	CssBaseline,
	ThemeProvider,
} from "@mui/material";
import { theme } from "../theme";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useLoginMutation } from "../redux/api/authApi";

export default function LoginPage() {
	const navigate = useNavigate();
	const [login, { isLoading }] = useLoginMutation();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [errorMsg, setErrorMsg] = useState<string | null>(null);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setErrorMsg(null);
		try {
			await login({ email, password }).unwrap();
			navigate("/admin");
		} catch {
			setErrorMsg("Pogrešan email ili lozinka. Pokušajte ponovo.");
		}
	};

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box
			sx={{
				minHeight: "100vh",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				background: (theme) =>
					`radial-gradient(ellipse at 50% 0%, rgba(144, 202, 249, 0.14) 0%, transparent 60%), ${theme.palette.surface.main}`,
				position: "relative",
				overflow: "hidden",
				"&::before": {
					content: '""',
					position: "absolute",
					top: "-20%",
					left: "50%",
					transform: "translateX(-50%)",
					width: "600px",
					height: "600px",
					borderRadius: "50%",
					background:
						"radial-gradient(circle, rgba(144, 202, 249, 0.08) 0%, transparent 70%)",
					pointerEvents: "none",
				},
			}}
		>
			<Container maxWidth="xs">
				<Box
					sx={(theme) => ({
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						gap: 3,
						backgroundColor: theme.palette.surface.high,
						borderRadius: theme.radii.card,
						padding: { xs: "2rem 1.5rem", sm: "3rem 2.5rem" },
						boxShadow: "0px 24px 48px rgba(0,0,0,0.4)",
					})}
				>
					{/* Logo */}
					<Box
						sx={{
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 1,
						}}
					>
						<Box
							sx={(theme) => ({
								width: 64,
								height: 64,
								borderRadius: theme.radii.pill,
								background: theme.gradients.primaryAction,
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								mb: 0.5,
							})}
						>
							<SportsSoccerIcon
								sx={{ fontSize: "2rem", color: "primary.contrastText" }}
							/>
						</Box>
						<Typography
							variant="h5"
							fontWeight={700}
							sx={{ color: "text.primary", letterSpacing: "-0.5px" }}
						>
							HPD PRSTEN
						</Typography>
						<Typography
							variant="body2"
							sx={{
								color: "rgba(255,255,255,0.4)",
								letterSpacing: "0.08em",
								textTransform: "uppercase",
								typography: "micro",
							}}
						>
							Admin portal
						</Typography>
					</Box>

					{/* Naslov */}
					<Box sx={{ textAlign: "center", mt: -1 }}>
						<Box
							sx={{
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								gap: 1,
								mb: 0.5,
							}}
						>
							<LockOutlinedIcon
								sx={{
									fontSize: "1.1rem",
									color: "rgba(255,255,255,0.5)",
								}}
							/>
							<Typography
								variant="body1"
								sx={{ color: "rgba(255,255,255,0.7)", fontWeight: 500 }}
							>
								Prijavite se
							</Typography>
						</Box>
					</Box>

					{/* Forma */}
					<Box
						component="form"
						onSubmit={handleSubmit}
						sx={{
							width: "100%",
							display: "flex",
							flexDirection: "column",
							gap: 2,
						}}
					>
						{errorMsg && (
							<Alert
								severity="error"
								sx={(theme) => ({
									borderRadius: theme.radii.md,
									backgroundColor: alpha(theme.palette.error.main, 0.12),
									color: theme.palette.error.main,
									"& .MuiAlert-icon": { color: theme.palette.error.main },
								})}
							>
								{errorMsg}
							</Alert>
						)}

						<TextField
							id="login-email"
							label="Email adresa"
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
							fullWidth
							autoComplete="email"
							autoFocus
							size="small"
						/>

						<TextField
							id="login-password"
							label="Lozinka"
							type={showPassword ? "text" : "password"}
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
							fullWidth
							autoComplete="current-password"
							size="small"
							InputProps={{
								endAdornment: (
									<InputAdornment position="end">
										<IconButton
											aria-label="toggle password visibility"
											onClick={() => setShowPassword((v) => !v)}
											edge="end"
											size="small"
											sx={{ color: "text.secondary" }}
										>
											{showPassword ? (
												<VisibilityOff fontSize="small" />
											) : (
												<Visibility fontSize="small" />
											)}
										</IconButton>
									</InputAdornment>
								),
							}}
						/>

						<Button
							id="login-submit"
							type="submit"
							variant="contained"
							fullWidth
							disabled={isLoading}
							sx={{
								mt: 1,
								py: 1.5,
							}}
						>
							{isLoading ? (
								<CircularProgress size={20} sx={{ color: "primary.contrastText" }} />
							) : (
								"Prijava"
							)}
						</Button>
					</Box>
				</Box>
			</Container>
		</Box>
		</ThemeProvider>
	);
}
