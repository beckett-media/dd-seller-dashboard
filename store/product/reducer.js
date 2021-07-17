import actionTypes from "./actionTypes";

export const initState = {
	lists: [],
	isListLoading: true,
	filters: {},
	pagination: { page: 0, perPage: 10 },
};

function reducer(state = initState, action) {
	switch (action.type) {
		default:
			return state;
	}
}

export default reducer;
