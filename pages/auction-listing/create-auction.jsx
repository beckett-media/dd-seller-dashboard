import React, { useEffect, useState } from 'react';
import { connect, useDispatch } from 'react-redux';
import ContainerDefault from '~/components/layouts/ContainerDefault';
import StripeConnect from '~/components/partials/account/StripeConnect';
import HeaderDashboard from '~/components/shared/headers/HeaderDashboard';
import TableAddNewAuction from '~/components/shared/tables/TableAddNewAuction';
import Authenticated from '~/repositories/AuthHoc';
import { toggleDrawerMenu } from '~/store/app/action';
import { getUserStripeId } from '~/store/auth/selectors';
import { getProductListings } from '~/store/product/action';
import { getCurrentProductList } from '~/store/product/selectors';

const ProductPage = (props) => {
  const [isStripeModalVisible, setisStripeModalVisible] = useState(false);
  const dispatch = useDispatch();

  const toggleModalValue = () => {
    setisStripeModalVisible((prev) => !prev);
  };

  useEffect(() => {
    dispatch(toggleDrawerMenu(false));
    dispatch(getProductListings(true));
  }, [dispatch]);

  const { list } = props;

  return (
    <ContainerDefault title="Listings">
      <HeaderDashboard
        title="Listings"
        description="Due Dilly Product Listing "
      />
      <section className="ps-items-listing">
        <div className="ps-section__content">
          <TableAddNewAuction list={list || []} />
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
    list: getCurrentProductList(state),
    stripeId: getUserStripeId(state),
  };
};

export default connect(connectStateToProps)(Authenticated(ProductPage));
