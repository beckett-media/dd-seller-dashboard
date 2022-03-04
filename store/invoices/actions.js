import actionTypes from './actionTypes';

export function getInvoicesRequest() {
  return { type: actionTypes.GET_INVOICES_REQUEST };
}
export function getAuctionInvoicesRequest() {
  return { type: actionTypes.GET_AUCTION_INVOICES_REQUEST };
}
export function getAuctionInvoicesSuccess(auctionOrders) {
  return {
    type: actionTypes.GET_AUCTION_INVOICES_SUCCESS,
    payload: { auctionOrders },
  };
}

export function getInvoicesSuccess(orders) {
  return { type: actionTypes.GET_INVOICES_SUCCESS, orders };
}
