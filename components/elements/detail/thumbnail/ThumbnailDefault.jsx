import React from 'react';
import { baseUrl, s3baseURL } from '~/repositories/Repository';

const ThumbnailDefault = ({ product }) => {
  let imageOfProduct = `${
    product.images[0]?.startsWith && product.images[0]?.startsWith('card')
      ? s3baseURL
      : baseUrl
  }/${product.images[0]}`;

  return (
    <div
      className="ps-product__thumbnail"
      style={{
        width: '60px',
      }}
      data-vertical="true">
      <figure>
        <div className="ps-wrapper">
          <div className="item">
            <img src={imageOfProduct} alt={product.images[0]} />
          </div>
        </div>
      </figure>
    </div>
  );
};

export default ThumbnailDefault;
