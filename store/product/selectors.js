const getData = (state) => state.product;

export const getFilters = (state) => getData(state).filters;
export const getPagination = (state) => getData(state).pagination;

export const getProductCreateLoading = (state) => getData(state).isProductCreateLoading;
