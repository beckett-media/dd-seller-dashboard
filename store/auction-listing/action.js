import actionTypes from './actionTypes';

export function getAuctionProductListings() {
  return { type: actionTypes.GET_AUCTION_PRODUCT_LISTINGS_REQUEST };
}

export function setAuctionListings(page, list) {
  return { type: actionTypes.SET_AUCTION_PRODUCTS_LISTS, page, list };
}

export function handleAuctionProductListLoading(value) {
  return { type: actionTypes.TOOGLE_AUCTION_PRODUCT_LIST_LOADER, value };
}

export function handleDeleteAuctionRequest(auctionId) {
  return { type: actionTypes.HANDLE_DELETE_AUCTION_REQUEST, auctionId };
}

export function handleAuctionDeleteLoading(value) {
  return { type: actionTypes.HANDLE_AUCTION_DELETE_LOADING, value };
}
