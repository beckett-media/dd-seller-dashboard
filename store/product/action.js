import actionTypes from "./actionTypes";

export function getProductListings() {
	return { type: actionTypes.GET_PRODUCT_LISTINGS_REQUEST };
}

export function setProductListings(page, lists) {
	return { type: actionTypes.SET_PRODUCTS_LISTS, page, lists };
}

export function createNewProduct(product) {
	console.log("product: createNewProduct", product);
	return { type: actionTypes.ADD_NEW_PRODUCT_REQUEST, product };
}

export function handleProductLoading(value) {
	return { type: actionTypes.TOOGLE_PRODUCT_CREATE_LOADER, value };
}

export function handleProductListLoading(value) {
	return { type: actionTypes.TOOGLE_PRODUCT_LIST_LOADER, value };
}
