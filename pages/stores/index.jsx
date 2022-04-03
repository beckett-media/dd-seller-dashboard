import React, { useEffect, useState } from 'react';
import ContainerDefault from '~/components/layouts/ContainerDefault';
import StoreItems from '~/components/shared/tables/StoreItems';

import HeaderDashboard from '~/components/shared/headers/HeaderDashboard';
import { connect, useDispatch } from 'react-redux';
import { toggleDrawerMenu } from '~/store/app/action';
import { getUserStores } from '~/store/store/action';
import { getCurrentProductList } from '~/store/store/selectors';
import Authenticated from '~/repositories/AuthHoc';
import { getUserStripeId } from '~/store/auth/selectors';

import { useRouter } from 'next/router';
import StripeConnect from '~/components/partials/account/StripeConnect';

const StorePage = (props) => {
  const [isStripeModalVisible, setisStripeModalVisible] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const toggleModalValue = () => {
    setisStripeModalVisible((prev) => !prev);
  };

  useEffect(() => {
    dispatch(toggleDrawerMenu(false));
    dispatch(getUserStores());
  }, [dispatch]);

  const { list, stripeId } = props;

  const newProduct = (event) => {
    event.preventDefault();
    if (!stripeId) toggleModalValue();
    else router.push('/stores/create-store');
  };

  return (
    <ContainerDefault title="Listings">
      <HeaderDashboard
        title="My Stores"
        description="Due Dilly Product Stores "
      />
      <div className="ps-section__actions text-right my-5">
        <a className="ps-btn success" onClick={newProduct}>
          <i className="icon icon-plus mr-2" />
          Create New Store
        </a>
      </div>
      <section className="ps-items-listing">
        <div className="ps-section__content">
          <StoreItems list={list || []} />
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

export default connect(connectStateToProps)(Authenticated(StorePage));
