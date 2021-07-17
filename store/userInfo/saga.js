import { all, call, put, takeLatest } from "redux-saga/effects";
import actionTypes from "./actionTypes";
import UserService from "~/repositories/UserRespository";
import { loginSuccess, logOutSuccess } from "../auth/action";
import { toggleUserInfoLoading } from "./action";

function* getUserDetails() {
	try {
		put(toggleUserInfoLoading(true));
		const userInfo = yield call(UserService.getUserInfo);
		yield put(loginSuccess(userInfo.user));
		yield put(toggleUserInfoLoading(false));
	} catch (error) {
		yield put(toggleUserInfoLoading(false));
		yield put(logOutSuccess());
	}
}

export default function* rootSaga() {
	yield all([takeLatest(actionTypes.GET_USER_DETAILS_REQUEST, getUserDetails)]);
}
