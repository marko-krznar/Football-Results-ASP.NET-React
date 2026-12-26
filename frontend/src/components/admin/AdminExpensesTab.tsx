import React, { useState } from "react";
import { Box, Button, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import {
	useGetExpensesQuery,
	useCreateExpenseMutation,
	useUpdateExpenseMutation,
	useDeleteExpenseMutation,
} from "../../redux/api/expensesApi";
import ExpenseGrid from "../expenses/ExpensesGrid";
import ExpensesMobileCardList from "../expenses/ExpensesMobileCardList";
import ModalAddExpense from "../common/ModalAddExpense";
import ModalDeleteExpense from "../common/ModalDeleteExpense";
import type { Expense } from "../../types/expense";
import dayjs from "dayjs";

/**
 * Expenses management tab for the Admin dashboard.
 * Mirrors the content of the /expenses page, embedded inside the admin shell.
 */
export default function AdminExpensesTab() {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
	const { data: expenses = [], isLoading, isError } = useGetExpensesQuery();
	const [createExpense] = useCreateExpenseMutation();
	const [updateExpense] = useUpdateExpenseMutation();
	const [deleteExpense] = useDeleteExpenseMutation();

	const [expenseForm, setExpenseForm] = useState<Expense>({
		option: 0,
		amount: null,
		date: null,
		description: "",
	});
	const [editingId, setEditingId] = useState<number | null>(null);
	const [errorMsg, setErrorMsg] = useState<string>("");
	const [openModal, setOpenModal] = useState(false);
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [expenseToDelete, setExpenseToDelete] = useState<number | null>(null);

	const handleOpenAdd = () => {
		setEditingId(null);
		setExpenseForm({ option: 0, amount: null, date: null, description: "" });
		setErrorMsg("");
		setOpenModal(true);
	};

	const handleOpenEdit = (expense: Expense) => {
		setEditingId(expense.id ?? null);
		setExpenseForm({
			id: expense.id,
			option: expense.option,
			amount: expense.amount,
			date: expense.date ? dayjs(expense.date) : null,
			description: expense.description || "",
		});
		setErrorMsg("");
		setOpenModal(true);
	};

	const handleCloseModal = () => {
		setOpenModal(false);
		setEditingId(null);
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setExpenseForm((prev: Expense) => ({
			...prev,
			[name]: name === "amount" || name === "option" ? Number(value) : value,
		}));
	};

	const handleSubmit = async (e: React.SubmitEvent) => {
		e.preventDefault();
		try {
			if (editingId) {
				await updateExpense({ id: editingId, ...expenseForm }).unwrap();
			} else {
				await createExpense(expenseForm).unwrap();
			}
			setExpenseForm({ option: 0, amount: null, date: null, description: "" });
			setErrorMsg("");
			handleCloseModal();
		} catch (err) {
			console.error(err);
			setErrorMsg(editingId ? "Failed to update expense" : "Failed to create expense");
		}
	};

	const handleOpenDelete = (id: number) => {
		setExpenseToDelete(id);
		setDeleteDialogOpen(true);
	};

	const handleConfirmDelete = async () => {
		if (expenseToDelete !== null) {
			try {
				await deleteExpense(expenseToDelete).unwrap();
			} catch (err) {
				console.error("Failed to delete expense:", err);
			}
		}
		setDeleteDialogOpen(false);
		setExpenseToDelete(null);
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
				<Box flex={1}>
					<Typography variant="h3" component="h2" gutterBottom>
						Troškovi
					</Typography>
					<Typography variant="body2" sx={{ color: "text.secondary" }}>
						Evidencija troškova dvorane (standardni termin na ŠD Hotanj je 75€).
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
					Dodaj trošak
				</Button>
			</Stack>

			<Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", pb: { xs: 2.5, md: 3.5 } }}>
				<Stack spacing={3}>
					{isLoading && <Typography>Loading…</Typography>}
			{isError && <Typography color="error">Učitavanje troškova nije uspjelo.</Typography>}

			{expenses.length === 0 && !isLoading && (
				<Typography variant="body1" color="textSecondary">
					Nisu pronađeni troškovi.
				</Typography>
			)}

			{expenses.length > 0 &&
				(isMobile ? (
					<ExpensesMobileCardList
						expenses={expenses}
						onEdit={handleOpenEdit}
						onDelete={handleOpenDelete}
						onAddNew={handleOpenAdd}
					/>
				) : (
					<ExpenseGrid expenses={expenses} onEdit={handleOpenEdit} onDelete={handleOpenDelete} />
				))}

			<ModalAddExpense
				open={openModal}
				handleClose={handleCloseModal}
				newExpense={expenseForm}
				setNewExpense={setExpenseForm}
				handleChange={handleChange}
				handleSubmit={handleSubmit}
				errorMsg={errorMsg}
				isEdit={editingId !== null}
			/>

			<ModalDeleteExpense
				open={deleteDialogOpen}
				handleClose={() => setDeleteDialogOpen(false)}
				handleConfirm={handleConfirmDelete}
			/>
				</Stack>
			</Box>
		</Stack>
	);
}
