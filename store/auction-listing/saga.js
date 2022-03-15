import actionTypes from './actionTypes';
import { all, call, put, takeLatest, select } from 'redux-saga/effects';
import {
  getPagination,
} from './selectors';
import AuctionListingRespository from '~/repositories/AuctionListingRespository';
import {
  handleAuctionProductListLoading,
  setAuctionListings,
  getAuctionProductListings as getMainAuctionListings,
  handleAuctionDeleteLoading,
} from './action';
import { notification } from 'antd';
const log = console.log;

function* getAuctionProductListings() {
  try {
    put(handleAuctionProductListLoading(true));
    const pagination = yield select(getPagination);
    const auctionList = yield call(
      AuctionListingRespository.sellerAuctionList,
      pagination
    );
    yield put(
      setAuctionListings(pagination.page, auctionList?.data?.auctions || [])
    );
    yield put(handleAuctionProductListLoading(false));
  } catch (error) {
    log('error:getProductListings ', error);
  }
}

function* deleteAuction({ auctionId }) {
  try {
    yield put(handleAuctionDeleteLoading(true));
    yield call(AuctionListingRespository.deleteAuction, auctionId);
    yield put(getMainAuctionListings());
    notification.success({
      message: 'Deleted',
      description: 'The auction has been successfully deleted',
    });
    yield put(handleAuctionDeleteLoading(false));
  } catch (error) {
    notification.error({ message: 'Error', description: error + '' });
    yield put(handleAuctionDeleteLoading(false));
    log('error:deleteProduct ', error);
  }
}

export default function* rootSaga() {
  yield all([
    takeLatest(
      actionTypes.GET_AUCTION_PRODUCT_LISTINGS_REQUEST,
      getAuctionProductListings
    ),
  ]);
  yield all([
    takeLatest(actionTypes.HANDLE_DELETE_AUCTION_REQUEST, deleteAuction),
  ]);
}
