import actionTypes from "./actionTypes";
import { all, call, put, takeLatest, select } from "redux-saga/effects";
import { getFilters, getPagination } from "./selectors";
import ProductRespository from "~/repositories/ProductRespository";

function* getProductListings() {
	const filters = yield select(getFilters);
	const pagination = yield select(getPagination);
}

function* addProduct({ product }) {
	const { images, ...productRest } = product;
	console.log("action: addProduct", { images, productRest });
	const addedProduct = yield call(ProductRespository.createProduct, productRest);
	console.log("addedProduct: ", addedProduct);
}

export default function* rootSaga() {
	yield all([takeLatest(actionTypes.GET_PRODUCT_LISTINGS_REQUEST, getProductListings)]);
	yield all([takeLatest(actionTypes.ADD_NEW_PRODUCT_REQUEST, addProduct)]);
}
