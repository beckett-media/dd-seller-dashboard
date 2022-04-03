import React from 'react';
import CreateProduct from './create-product';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { handleProductEditRequest } from '~/store/product/action';
import { getEditLoader } from '~/store/product/selectors';

const ProductEdit = () => {
  const { query = {} } = useRouter();

  const dispatch = useDispatch();
  const isEditLoading = useSelector(getEditLoader);

  React.useEffect(() => {
    if (query.pid && !isEditLoading)
      dispatch(handleProductEditRequest(query.pid));
  }, [query.pid, dispatch, isEditLoading]);

  return (
    <>
      <CreateProduct isEdit />
    </>
  );
};

export default ProductEdit;
