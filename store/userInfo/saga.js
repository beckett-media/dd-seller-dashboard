import { all, call, put, takeLatest } from 'redux-saga/effects';
import actionTypes from './actionTypes';
import UserService from '~/repositories/UserRespository';
import { loginSuccess, logOutSuccess } from '../auth/action';
import { toggleUserInfoLoading } from './action';
import { notification } from 'antd';
import Router from 'next/router';

const showNotification = (type = 'error', payload) => {
  /*
	payload:{
		message: string,
		description: string,
	}

*/
  notification[type](payload);
};

function* getUserDetails({ isAdmin }) {
  try {
    yield put(toggleUserInfoLoading(true));
    const userInfo = yield call(UserService.getUserInfo, isAdmin);

    yield put(loginSuccess(userInfo.user));
    yield put(toggleUserInfoLoading(false));
  } catch (error) {
    // notification.error({ message: "Failed", description: error + "" });
    yield put(toggleUserInfoLoading(false));
    yield put(logOutSuccess());
  }
}

function* stripeCodeVerification(action) {
  try {
    let stripeResp = yield call(UserService.stripeVerification, action.code);

    if (stripeResp.success)
      notification.success({
        message: 'Verification Complete',
        description: 'The stripe verifcation has been completed',
      });
    else
      notification.error({
        message: 'Verification Failed',
        description: stripeResp.data,
      });
    const path = action.redirectPath
      ? action.redirectPath
      : '/products/create-product';

    Router.replace(path);
  } catch (error) {
    notification.error({
      message: 'Verification Failed',
      description: error + '',
    });
  }
}

function* updateUserName({ userName }) {
  try {
    const userInfo = yield call(UserService.updateUserName, userName);
    yield put(loginSuccess(userInfo.data.user));
    notification.success({
      message: 'Updated',
      description: 'User Name Updated',
    });
  } catch (error) {
    notification.error({ message: 'Failed', description: error + '' });
  }
}

function* updateProfilePhoto({ imageUrl }) {
  try {
    const userInfo = yield call(UserService.updateProfilePhoto, imageUrl);
    yield put(loginSuccess({ ...userInfo.data.user, number: Math.random() }));
    notification.success({
      message: 'Updated',
      description: 'Profile Photo Updated',
    });
  } catch (error) {
    notification.error({ message: 'Failed', description: error + '' });
  }
}

export default function* rootSaga() {
  yield all([takeLatest(actionTypes.GET_USER_DETAILS_REQUEST, getUserDetails)]);
  yield all([
    takeLatest(
      actionTypes.STRIPE_CODE_VERIFICTION_REQUEST,
      stripeCodeVerification
    ),
  ]);
  yield all([takeLatest(actionTypes.UPDATE_USER_NAME, updateUserName)]);
  yield all([takeLatest(actionTypes.UPDATE_PROFILE_PHOTO, updateProfilePhoto)]);
}
