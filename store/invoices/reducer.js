import actionTypes from './actionTypes';
const initState = {
  orders: [],
  auctionOrders: [],
};

export default function reducer(state = initState, action) {
  switch (action.type) {
    case actionTypes.GET_INVOICES_SUCCESS:
      return {
        ...state,
        orders: action.orders,
      };
    case actionTypes.GET_AUCTION_INVOICES_SUCCESS:
      return {
        ...state,
        auctionOrders: action.payload.auctionOrders,
      };

    default:
      return state;
  }
}
