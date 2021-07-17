import { all } from "redux-saga/effects";
import AppSaga from "./app/saga";
import AuthSaga from "./auth/saga";
import UserSaga from "./userInfo/saga";

export default function* rootSaga() {
	yield all([AppSaga(), AuthSaga(), UserSaga()]);
}
