import { all, call, put, takeLatest, select } from 'redux-saga/effects';
import actionTypes from './actionTypes';
import InvoicesRepository from '~/repositories/InvoicesRespository';
import { getInvoicesSuccess, getAuctionInvoicesSuccess } from './actions';
import { notification } from 'antd';
const log = console.log;

function* getInvoices() {
  try {
    const { data: { data = {} } = {} } = yield call(
      InvoicesRepository.getInvoices
    );

    yield put(getInvoicesSuccess(data));
  } catch (error) {
    notification.error({
      message: 'Failed',
      description: error,
    });
    log(error, '[getInvoices]');
  }
}
function* getAuctionInvoices() {
  try {
    const { data: { data = {} } = {} } = yield call(
      InvoicesRepository.getAuctionInvoices
    );

    yield put(getAuctionInvoicesSuccess(data));
  } catch (error) {
    notification.error({
      message: 'Failed',
      description: error,
    });
    log(error, '[getAuctionInvoices]');
  }
}

export default function* rootSaga() {
  yield all([takeLatest(actionTypes.GET_INVOICES_REQUEST, getInvoices)]);
  yield all([
    takeLatest(actionTypes.GET_AUCTION_INVOICES_REQUEST, getAuctionInvoices),
  ]);
}
