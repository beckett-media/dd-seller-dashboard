import actionTypes from "./actionTypes";
import { all, call, put, takeLatest, select } from "redux-saga/effects";
import { getPagination, getSelectedProduct as getSelectedProductSelect } from "./selectors";
import ProductRespository from "~/repositories/ProductRespository";
import { handleProductListLoading, handleProductLoading, setProductListings, getProductListings as getMainProductListings, handleProductDeleteLoading, handleProductEdit, handleEditLoading } from "./action";
import Router from "next/router";
import { notification } from "antd";
const log = console.log;

function* getProductListings() {
	try {
		put(handleProductListLoading(true));
		const pagination = yield select(getPagination);
		const products = yield call(ProductRespository.productList, pagination);
		yield put(setProductListings(pagination.page, products?.data?.listing || []));
		yield put(handleProductListLoading(false));
	} catch (error) {
		log("error:getProductListings ", error);
	}
}

function* addProduct({ product, isEdit }) {
	try {
		yield put(handleProductLoading(true));

		const { images = [], ...productRest } = product;
		if (!productRest.isPublic) productRest.isPublic = false;
		if (!productRest.cardId) productRest.cardId = "";

		if (isEdit) {
			yield call(ProductRespository.editProduct, productRest);
		} else {
			const addedProduct = yield call(ProductRespository.createProduct, productRest);

			if (!isEdit && images && images.length) {
				const listingId = addedProduct?.data?.listing?.id || null;

				if (Boolean(listingId)) {
					yield call(ProductRespository.addImagesToProduct, listingId, images);
				}
			}
		}

		yield put(handleProductLoading(false));
		yield put(getMainProductListings());
		Router.replace("/products");
		notification.success({ message: isEdit ? "Updated" : "Created", description: `The product has been successfully ${isEdit ? "updated" : "created"} ` });
	} catch (error) {
		notification.error({ message: "Error", description: error + "" });
		yield put(handleProductLoading(false));
		log("error:addProduct ", error);
	}
}

function* deleteProduct({ product }) {
	try {
		yield put(handleProductDeleteLoading(true));
		yield call(ProductRespository.deleteProduct, product._id);
		yield put(getMainProductListings());
		notification.success({ message: "Deleted", description: "The product has been successfully deleted" });
		yield put(handleProductDeleteLoading(false));
	} catch (error) {
		notification.error({ message: "Error", description: error + "" });
		yield put(handleProductDeleteLoading(false));
		log("error:deleteProduct ", error);
	}
}

function* getSelectedProduct({ productId }) {
	try {
		put(handleEditLoading(true));
		const selectedItem = yield select(getSelectedProductSelect);
		if (selectedItem) return put(handleEditLoading(false));
		const { data } = yield call(ProductRespository.getSelectedProduct, productId);
		const item = data.cardDetail[0];
		yield put(handleProductEdit(item));
		yield put(handleEditLoading(false));
	} catch (error) {
		notification.error({ message: "Error", description: error + "" });
		yield put(handleEditLoading(false));
	}
}

export default function* rootSaga() {
	yield all([takeLatest(actionTypes.GET_PRODUCT_LISTINGS_REQUEST, getProductListings)]);
	yield all([takeLatest(actionTypes.ADD_NEW_PRODUCT_REQUEST, addProduct)]);
	yield all([takeLatest(actionTypes.HANDLE_DELETE_PRODUCT_REQUEST, deleteProduct)]);
	yield all([takeLatest(actionTypes.HANDLE_PRODUCT_EDIT_REQUEST, getSelectedProduct)]);
}
