import React from 'react';
import ThumbnailDefault from '~/components/elements/detail/thumbnail/ThumbnailDefault';
import ModuleProductDetailDescription from '~/components/elements/detail/modules/ModuleProductDetailDescription';
import ModuleDetailTopInformation from '~/components/elements/detail/modules/ModuleDetailTopInformation';
import ModuleAuctionDetails from '~/components/elements/detail/modules/ModuleAuctionDetails';

const ProductDetailFullwidth = ({ product }) => {
  return (
    <div className="ps-product--detail ps-product--fullwidth">
      <div className="ps-product__header">
        <ThumbnailDefault product={product} />
        <div className="ps-product__info">
          <ModuleDetailTopInformation product={product} />
          <ModuleProductDetailDescription product={product} />
        </div>
        <ModuleAuctionDetails auctionDetails={product.auctionDetails} />
      </div>
    </div>
  );
};

export default ProductDetailFullwidth;
