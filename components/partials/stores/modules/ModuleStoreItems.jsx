import React, { useEffect, useState } from 'react';
import Product from '~/components/elements/products/Product';
import ProductWide from '~/components/elements/products/ProductWide';
import ModuleShopSortBy from '~/components/partials/shop/modules/ModuleShopSortBy';
import { generateTempArray } from '~/utilities/common-helpers';
import SkeletonProduct from '~/components/elements/skeletons/SkeletonProduct';

const ModuleStoreItems = ({ products }) => {
  const [listView, setListView] = useState(true);
  const [productItems, setProductItems] = useState(null);
  const [total, setTotal] = useState(0);
  const loading = false;
  const classes = 'col-xl-3 col-lg-3 col-md-4 col-sm-6 col-xs-12';

  function handleChangeViewMode(e) {
    e.preventDefault();
    setListView(!listView);
  }

  useEffect(() => {
    if (products) {
      setProductItems(products);
      setTotal(products.length);
    }
    // handleSetColumns();
  }, [products]);

  // Views
  let productItemsView;
  if (!loading) {
    if (productItems && productItems.length > 0) {
      if (listView) {
        const items = productItems.map((item) => (
          <div className={classes} key={item.id}>
            <Product product={item} />
          </div>
        ));
        productItemsView = (
          <div className="ps-shop-items">
            <div className="row">{items}</div>
          </div>
        );
      } else {
        productItemsView = productItems.map((item, index) => (
          <ProductWide key={index} product={item} />
        ));
      }
    } else {
      productItemsView = <p>No product found.</p>;
    }
  } else {
    const skeletonItems = generateTempArray(12).map((item) => (
      <div className={classes} key={item}>
        <SkeletonProduct />
      </div>
    ));
    productItemsView = <div className="row">{skeletonItems}</div>;
  }

  return (
    <div className="ps-shopping">
      <div className="ps-shopping__header">
        <p className="mr-2">
          <strong className="mr-2">{total}</strong>
          Products found
        </p>
        <div className="ps-shopping__actions">
          <ModuleShopSortBy />
          <div className="ps-shopping__view">
            <ul className="ps-tab-list">
              <li className={listView === true ? 'active' : ''}>
                <a href="#" onClick={(e) => handleChangeViewMode(e)}>
                  <i className="icon-grid"></i>
                </a>
              </li>
              <li className={listView !== true ? 'active' : ''}>
                <a href="#" onClick={(e) => handleChangeViewMode(e)}>
                  <i className="icon-list4"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="ps-shopping__content">{productItemsView}</div>
    </div>
  );
};

export default ModuleStoreItems;
