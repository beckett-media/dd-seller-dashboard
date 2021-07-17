import { all, call, put, takeLatest } from "redux-saga/effects";
import actionTypes from "./actionTypes";
import UserService from "~/repositories/UserRespository";
import { loginSuccess, logOutSuccess } from "../auth/action";
import { toggleUserInfoLoading } from "./action";
import { notification } from "antd";

const showNotification = (type, payload) => {
	/*
	payload:{
		message: string,
		description: string,
	}

*/
	notification[type](payload);
};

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

function* stripeCodeVerification(action) {
	try {
		yield call(UserService.stripeVerification, action.code);
		showNotification("success", { message: "Verification Complete", description: "The stripe verifcation has been completed" });
	} catch (error) {
		showNotification("error", { message: "Verification Failed", description: error });
	}
}

export default function* rootSaga() {
	yield all([takeLatest(actionTypes.GET_USER_DETAILS_REQUEST, getUserDetails)]);
	yield all([takeLatest(actionTypes.STRIPE_CODE_VERIFICTION_REQUEST, stripeCodeVerification)]);
}
