import React, { useEffect, useState } from 'react';
import ContainerDefault from '~/components/layouts/ContainerDefault';
import TableStoreProductItems from '~/components/shared/tables/TableStoreProductsItems';

import HeaderDashboard from '~/components/shared/headers/HeaderDashboard';
import { connect, useDispatch } from 'react-redux';
import { toggleDrawerMenu } from '~/store/app/action';
import { getSelectedStoreProducts } from '~/store/store-product/action';
import { getSelectedStoreProductList } from '~/store/store-product/selectors';
import Authenticated from '~/repositories/AuthHoc';
import { getUserStripeId } from '~/store/auth/selectors';

import { useRouter } from 'next/router';
import StripeConnect from '~/components/partials/account/StripeConnect';

const ProductPage = (props) => {
  const { query = {} } = useRouter();
  const router = useRouter();

  const dispatch = useDispatch();

  const [isStripeModalVisible, setisStripeModalVisible] = useState(false);

  const toggleModalValue = () => {
    setisStripeModalVisible((prev) => !prev);
  };

  useEffect(() => {
    dispatch(toggleDrawerMenu(false));
    dispatch(getSelectedStoreProducts(query.pid));
  }, [query.pid, dispatch]);

  const { list, stripeId } = props;

  const newProduct = (event) => {
    event.preventDefault();
    if (!stripeId) toggleModalValue();
    else router.push(`/store/new-product/${query.pid}`);
  };

  return (
    <ContainerDefault title="Listings">
      <HeaderDashboard
        title="Store Listings"
        description="Your Store Listing "
      />
      <div className="ps-section__actions text-right my-5">
        <a className="ps-btn success" onClick={newProduct}>
          <i className="icon icon-plus mr-2" />
          Add Product
        </a>

        <a
          className="ps-btn success ml-2"
          href={`https://marketplace.duedilly.co/store/${query.pid}`}
          target="_blank"
          rel="noreferrer">
          Visit Store Front
        </a>
      </div>
      <section className="ps-items-listing">
        <div className="ps-section__content">
          <TableStoreProductItems list={list || []} />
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
    list: getSelectedStoreProductList(state),
    stripeId: getUserStripeId(state),
  };
};

export default connect(connectStateToProps)(Authenticated(ProductPage));
