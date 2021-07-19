import { all } from "redux-saga/effects";
import AppSaga from "./app/saga";
import AuthSaga from "./auth/saga";
import UserSaga from "./userInfo/saga";
import ProductSaga from "./product/saga";
import CommonSaga from "./common/saga";
import OrderSaga from "./invoices/saga";

export default function* rootSaga() {
	yield all([AppSaga(), AuthSaga(), UserSaga(), ProductSaga(), CommonSaga(), OrderSaga()]);
}
