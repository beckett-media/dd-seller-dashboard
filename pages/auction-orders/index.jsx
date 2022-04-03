import React, { useEffect } from 'react';
import { connect, useDispatch } from 'react-redux';
import ContainerDefault from '~/components/layouts/ContainerDefault';
import HeaderDashboard from '~/components/shared/headers/HeaderDashboard';
import TableOrdersItems from '~/components/shared/tables/TableOrdersItems';
import { toggleDrawerMenu } from '~/store/app/action';
import { getAuctionInvoicesRequest } from '~/store/invoices/actions';
import { getAuctionData } from '~/store/invoices/selectors';

const OrdersPage = (props) => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAuctionInvoicesRequest());
    dispatch(toggleDrawerMenu(false));
  }, [dispatch]);
  return (
    <ContainerDefault>
      <HeaderDashboard title="Orders" description="Due Dilly Orders Listing" />
      <section className="ps-items-listing">
        <div className="ps-section__content">
          <TableOrdersItems orders={props.orders || []} />
        </div>
        {/* <div className="ps-section__footer">
					<p>Show 10 in 30 items.</p>
					<Pagination />
				</div> */}
      </section>
    </ContainerDefault>
  );
};

const connectStateToProps = (state) => {
  return {
    orders: getAuctionData(state),
  };
};

export default connect(connectStateToProps)(OrdersPage);
