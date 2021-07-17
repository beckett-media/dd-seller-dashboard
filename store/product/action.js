import actionTypes from "./actionTypes";

export function getProductListings() {
	return { type: actionTypes.GET_PRODUCT_LISTINGS_REQUEST };
}

export function createNewProduct(product) {
	return { type: actionTypes.ADD_NEW_PRODUCT_REQUEST, product };
}
