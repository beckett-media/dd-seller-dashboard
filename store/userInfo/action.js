import actionTypes from "./actionTypes";

export function getUserDetails() {
	return { type: actionTypes.GET_USER_DETAILS_REQUEST };
}

export function toggleUserInfoLoading(value) {
	return { type: actionTypes.TOGGLE_USER_INFO_LOADING, value };
}

export function verifyStripeToken(code) {
	return { type: actionTypes.STRIPE_CODE_VERIFICTION_REQUEST, code };
}
