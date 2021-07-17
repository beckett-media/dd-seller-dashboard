import actionTypes from "./actionTypes";

export function getUserDetails() {
	return { type: actionTypes.GET_USER_DETAILS_REQUEST };
}

export function toggleUserInfoLoading() {
	return { type: actionTypes.TOGGLE_USER_INFO_LOADING };
}
