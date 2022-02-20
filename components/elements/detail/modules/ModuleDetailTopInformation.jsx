import React from 'react';

const ModuleDetailTopInformation = ({ product }) => {
  let priceView;

  if (product.is_sale) {
    priceView = (
      <h4 className="ps-product__price sale">
        <del className="mr-2">&{product.sale_price}</del>${product.price}
      </h4>
    );
  } else {
    priceView = <h4 className="ps-product__price">${product.price}</h4>;
  }
  return (
    <header>
      <p className="ps-product__main-title">{product.title}</p>
      <h2>{product?.playerNames.join(', ')}</h2>
      <div className="ps-product__meta"></div>
      {priceView}
    </header>
  );
};

export default ModuleDetailTopInformation;
