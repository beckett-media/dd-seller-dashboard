import { useRouter } from 'next/router';
import React from 'react';
import { useDispatch } from 'react-redux';
import { handleProductEditRequest } from '~/store/store-product/action';
import CreateProduct from './create-product';
// import Authenticated from "~/repositories/AuthHoc";

const StoreProductEdit = () => {
  const { query = {} } = useRouter();

  const dispatch = useDispatch();

  React.useEffect(() => {
    query.pid && dispatch(handleProductEditRequest(query.pid));
  }, [query.pid, dispatch]);

  return (
    <>
      <CreateProduct isEdit />
    </>
  );
};

export default StoreProductEdit;
