import AuthService from "~/repositories/AuthenticationRespository";
import { all, call, put, takeLatest } from "redux-saga/effects";
import { notification } from "antd";
import actionTypes from "./actionTypes";
import { logOutSuccess } from "./action";
import { appName } from "~/repositories/Repository";

const modalSuccess = (type) => {
	notification[type]({
		message: "Wellcome back",
		description: "You are login successful!",
	});
};

const modalWarning = (type) => {
	notification[type]({
		message: "Good bye!",
		description: "Your account has been logged out!",
	});
};

function* signUpSaga(action) {
	try {
		yield call(AuthService.register, action.payload);
		modalSuccess("success");
	} catch (err) {
		throw err;
	}
}

function* loginSaga(action) {
	try {
		const { payload, tokens } = yield call(AuthService.login, action.payload);
		for (const key of Object.keys(tokens)) {
			localStorage.setItem(`${appName}_${key}`, tokens[key]);
		}

		modalSuccess("success");
	} catch (error) {
		throw error;
	}
}

function* logOutSaga() {
	try {
		yield put(logOutSuccess());
		modalWarning("warning");
	} catch (err) {}
}

export default function* rootSaga() {
	yield all([takeLatest(actionTypes.SIGNUP_REQUEST, signUpSaga)]);
	yield all([takeLatest(actionTypes.LOGIN_REQUEST, loginSaga)]);
	yield all([takeLatest(actionTypes.LOGOUT, logOutSaga)]);
}
