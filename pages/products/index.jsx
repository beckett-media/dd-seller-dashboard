import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { connect, useDispatch } from 'react-redux';
import ContainerDefault from '~/components/layouts/ContainerDefault';
import StripeConnect from '~/components/partials/account/StripeConnect';
import HeaderDashboard from '~/components/shared/headers/HeaderDashboard';
import TableProjectItems from '~/components/shared/tables/TableProjectItems';
import Authenticated from '~/repositories/AuthHoc';
import { toggleDrawerMenu } from '~/store/app/action';
import { getUserStripeId } from '~/store/auth/selectors';
import { getProductListings } from '~/store/product/action';
import { getCurrentProductList } from '~/store/product/selectors';

const ProductPage = (props) => {
  const [isStripeModalVisible, setisStripeModalVisible] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const toggleModalValue = () => {
    setisStripeModalVisible((prev) => !prev);
  };

  useEffect(() => {
    dispatch(toggleDrawerMenu(false));
    dispatch(getProductListings());
  }, [dispatch]);

  const { list, stripeId } = props;

  const newProduct = (event) => {
    event.preventDefault();
    if (!stripeId) toggleModalValue();
    else router.push('/products/create-product');
  };

  return (
    <ContainerDefault title="Listings">
      <HeaderDashboard
        title="Listings"
        description="Due Dilly Product Listing "
      />
      <div className="ps-section__actions text-right my-5">
        <a className="ps-btn success" onClick={newProduct}>
          <i className="icon icon-plus mr-2" />
          Create Listing
        </a>
      </div>
      <section className="ps-items-listing">
        <div className="ps-section__content">
          <TableProjectItems list={list || []} />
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
