import React, { useEffect, useState } from "react";
import AdminContainerDefault from "~/components/layouts/AdminContainerDefault";
import TableProjectItems from "~/components/shared/tables/TableProjectItems";

import HeaderDashboard from "~/components/shared/headers/HeaderDashboard";
import { connect, useDispatch, useSelector } from "react-redux";
import { toggleDrawerMenu } from "~/store/app/action";
import { getCurrentProductList } from "~/store/product/selectors";
import Authenticated from "~/repositories/AuthHoc";
import { getUserStripeId } from "~/store/auth/selectors";
import Router from "next/router";
import { useRouter } from "next/router";
import StripeConnect from "~/components/partials/account/StripeConnect";

const ProductPage = (props) => {
  const [isStripeModalVisible, setisStripeModalVisible] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const toggleModalValue = () => {
    setisStripeModalVisible((prev) => !prev);
  };

  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    if (user?.role == "admin") {
      Router.replace("/admin");
    } else {
      Router.replace("/products");
    }
    dispatch(toggleDrawerMenu(false));
  }, []);

  const { list, stripeId } = props;

  const newProduct = (event) => {
    event.preventDefault();
    if (!stripeId) toggleModalValue();
    else router.push("/products/create-product");
  };

  return (
    <AdminContainerDefault title="Admin Dashboard">
      <HeaderDashboard
        title="Admin Dashboard"
        description="Due Dilly Admin Dashboard "
      />
    </AdminContainerDefault>
  );
};

const connectStateToProps = (state) => {
  return {
    list: getCurrentProductList(state),
    stripeId: getUserStripeId(state),
  };
};

export default connect(connectStateToProps)(Authenticated(ProductPage));
