import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { seasonsApi } from "./api/seasonsApi";
import { getClosestSeasonId } from "../utils/getClosestSeasonIdUtils";

interface SeasonState {
	selectedSeasonId: number | null;
}

const initialState: SeasonState = {
	selectedSeasonId: null,
};

export const seasonSlice = createSlice({
	name: "season",
	initialState,
	reducers: {
		setSelectedSeasonId: (state, action: PayloadAction<number | null>) => {
			state.selectedSeasonId = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder.addMatcher(seasonsApi.endpoints.getSeasons.matchFulfilled, (state, action) => {
			if (state.selectedSeasonId === null) {
				state.selectedSeasonId = getClosestSeasonId(action.payload);
			}
		});
	},
});

export const { setSelectedSeasonId } = seasonSlice.actions;
export default seasonSlice.reducer;
