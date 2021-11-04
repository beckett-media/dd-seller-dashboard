import React, { useEffect, useState } from "react";
import ContainerDefault from "~/components/layouts/ContainerDefault";
import Pagination from "~/components/elements/basic/Pagination";
import TableProjectItems from "~/components/shared/tables/TableProjectItems";
import { Select } from "antd";

import HeaderDashboard from "~/components/shared/headers/HeaderDashboard";
import { connect, useDispatch } from "react-redux";
import { toggleDrawerMenu } from "~/store/app/action";
import { getProductListings } from "~/store/product/action";
import { getPublicGradedAndProductsListings } from "~/store/common/action";
import { getCurrentProductList } from "~/store/product/selectors";
import Authenticated from "~/repositories/AuthHoc";
import { getUserStripeId } from "~/store/auth/selectors";

import { useRouter } from "next/router";
import StripeConnect from "~/components/partials/account/StripeConnect";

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
  }, []);

  const { list, stripeId } = props;

  const newProduct = (event) => {
    event.preventDefault();
    if (!stripeId) toggleModalValue();
    else router.push("/products/create-product");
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
        {/* <div className="ps-section__header">
					<div className="ps-section__filter">
						<form className="ps-form--filter" action="index.html" method="get">
							<div className="ps-form__left">
								<div className="form-group">
									<Select placeholder="Select Category" className="ps-ant-dropdown" listItemHeight={20}>
										<Option value="clothing-and-apparel">Clothing & Apparel</Option>
										<Option value="garden-and-kitchen">Garden & Kitchen</Option>
									</Select>
								</div>
								<div className="form-group">
									<Select placeholder="Select Category" className="ps-ant-dropdown" listItemHeight={20}>
										<Option value="simple-product">Simple Product</Option>
										<Option value="groupped-product">Groupped product</Option>
									</Select>
								</div>
								<div className="form-group">
									<Select placeholder="Status" className="ps-ant-dropdown" listItemHeight={20}>
										<Option value="active">Active</Option>
										<Option value="in-active">InActive</Option>
									</Select>
								</div>
							</div>
							<div className="ps-form__right">
								<button className="ps-btn ps-btn--gray">
									<i className="icon icon-funnel mr-2"></i>
									Filter
								</button>
							</div>
						</form>
					</div>
					<div className="ps-section__search">
						<form className="ps-form--search-simple" action="index.html" method="get">
							<input className="form-control" type="text" placeholder="Search product" />
							<button>
								<i className="icon icon-magnifier"></i>
							</button>
						</form>
					</div>
				</div> */}
        <div className="ps-section__content">
          <TableProjectItems list={list || []} />
        </div>
        {/* <div className="ps-section__footer">
					<p>Show 10 in 30 items.</p>
					<Pagination />
				</div> */}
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
