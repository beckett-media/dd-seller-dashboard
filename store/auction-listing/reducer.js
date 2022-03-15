import actionTypes from './actionTypes';

export const initState = {
  lists: {},
  isListLoading: true,
  pagination: { page: 1, perPage: 100 },
  isProductDeleteLoading: false,
  isEditLoading: false,
};

function reducer(state = initState, action) {
  switch (action.type) {
    case actionTypes.TOOGLE_AUCTION_PRODUCT_LIST_LOADER:
      return {
        ...state,
        isListLoading: action.value,
      };

    case actionTypes.SET_AUCTION_PRODUCTS_LISTS:
      return {
        ...state,
        lists: {
          ...state.list,
          [action.page]: action.list,
        },
      };

    case actionTypes.HANDLE_AUCTION_DELETE_LOADING:
      return {
        ...state,
        isListLoading: action.value,
      };

    default:
      return state;
  }
}

export default reducer;
