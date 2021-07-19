import actionTypes from "./actionTypes";

export const initState = {
	lists: {},
	isListLoading: true,
	filters: {},
	pagination: { page: 1, perPage: 100 },
	isProductCreateLoading: false,
	gradesList: [],
};

function reducer(state = initState, action) {
	switch (action.type) {
		case actionTypes.TOOGLE_PRODUCT_CREATE_LOADER:
			console.log("action.value: ", action.value);
			return {
				...state,
				isProductCreateLoading: action.value,
			};
		case actionTypes.TOOGLE_PRODUCT_LIST_LOADER:
			return {
				...state,
				isListLoading: action.value,
			};

		case actionTypes.SET_PRODUCTS_LISTS:
			return {
				...state,
				lists: {
					...state.lists,
					[action.page]: action.lists,
				},
			};

		default:
			return state;
	}
}

export default reducer;
