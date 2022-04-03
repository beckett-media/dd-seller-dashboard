import React from 'react';
import EditStore from './edit-store';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { handleStoreEditRequest } from '~/store/store/action';
import { getStoreEditLoader } from '~/store/store/selectors';

const StoreEdit = () => {
  const { query = {} } = useRouter();

  const dispatch = useDispatch();
  const isEditLoading = useSelector(getStoreEditLoader);

  React.useEffect(() => {
    if (query.sid && !isEditLoading)
      dispatch(handleStoreEditRequest(query.sid));
  }, [query.sid, dispatch, isEditLoading]);

  return (
    <>
      <EditStore isEdit />
    </>
  );
};

export default StoreEdit;
