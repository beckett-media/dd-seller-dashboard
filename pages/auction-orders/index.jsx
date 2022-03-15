import React, { useEffect } from "react";
import ContainerDefault from "~/components/layouts/ContainerDefault";
import TableOrdersItems from "~/components/shared/tables/TableOrdersItems";
import Pagination from "~/components/elements/basic/Pagination";
import { Select } from "antd";
import Link from "next/link";
import HeaderDashboard from "~/components/shared/headers/HeaderDashboard";
import { connect, useDispatch } from "react-redux";
import { toggleDrawerMenu } from "~/store/app/action";
import { getAuctionInvoicesRequest } from "~/store/invoices/actions";
import { getAuctionData } from "~/store/invoices/selectors";

const { Option } = Select;
const OrdersPage = (props) => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAuctionInvoicesRequest());
    dispatch(toggleDrawerMenu(false));
  }, []);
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
