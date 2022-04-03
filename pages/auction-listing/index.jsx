import React, { useEffect, useState } from 'react';
import ContainerDefault from '~/components/layouts/ContainerDefault';
import TableAuctionListing from '~/components/shared/tables/TableAuctionListing';

import HeaderDashboard from '~/components/shared/headers/HeaderDashboard';
import { connect, useDispatch } from 'react-redux';
import { toggleDrawerMenu } from '~/store/app/action';
import { getAuctionProductListings } from '~/store/auction-listing/action';
import { getAuctionProductList } from '~/store/auction-listing/selectors';
import Authenticated from '~/repositories/AuthHoc';
import { getUserStripeId } from '~/store/auth/selectors';

import { useRouter } from 'next/router';
import StripeConnect from '~/components/partials/account/StripeConnect';

const ProductPage = (props) => {
  const [isStripeModalVisible, setisStripeModalVisible] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const toggleModalValue = () => {
    setisStripeModalVisible((prev) => !prev);
  };

  useEffect(() => {
    dispatch(toggleDrawerMenu(false));
    dispatch(getAuctionProductListings());
  }, [dispatch]);

  const { list, stripeId } = props;

  const newAuction = (event) => {
    event.preventDefault();
    if (!stripeId) toggleModalValue();
    else router.push('/auction-listing/create-auction');
  };

  return (
    <ContainerDefault title="Listings">
      <HeaderDashboard
        title="Listings"
        description="Due Dilly Product Listing "
      />
      <div className="ps-section__actions text-right my-5">
        <a className="ps-btn success" onClick={newAuction}>
          <i className="icon icon-plus mr-2" />
          Create Auction
        </a>
      </div>
      <section className="ps-items-listing">
        <div className="ps-section__content">
          <TableAuctionListing list={list || []} />
        </div>
      </section>

      {isStripeModalVisible && (
        <StripeConnect
          visible={isStripeModalVisible}
          onOk={toggleModalValue}
          onCancel={toggleModalValue}
        />
      )}
    </ContainerDefault>
  );
};

const connectStateToProps = (state) => {
  return {
    list: getAuctionProductList(state),
    stripeId: getUserStripeId(state),
  };
};

export default connect(connectStateToProps)(Authenticated(ProductPage));
