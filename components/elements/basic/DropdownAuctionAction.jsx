import React from 'react';
import { Tooltip, Popconfirm } from 'antd';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';

const DropdownAuctionAction = ({
  editAuctionAction,
  deleteAction,
  itemToHandle,
}) => {
  const dispatch = useDispatch();
  let editAllowed = moment(itemToHandle.bidStart) > moment();
  const onDeleteConfirm = () => dispatch(deleteAction(itemToHandle._id));

  return (
    <>
      <Tooltip title="Show Live Auction">
        <span
          style={
            editAllowed ? { cursor: 'pointer' } : { cursor: 'not-allowed' }
          }
          onClick={() => {
            if (editAllowed) editAuctionAction(itemToHandle);
          }}>
          <i className="icon-eye mr-2"></i>
        </span>
      </Tooltip>
      <Tooltip title={editAllowed ? 'Edit Auction' : 'Already Started/Ended'}>
        <span
          style={
            editAllowed ? { cursor: 'pointer' } : { cursor: 'not-allowed' }
          }
          onClick={() => {
            if (editAllowed) editAuctionAction(itemToHandle);
          }}>
          <i className="icon-pencil mr-2"></i>
        </span>
      </Tooltip>

      <Popconfirm
        placement="leftTop"
        title="Are you sure to remove this auction?"
        onConfirm={onDeleteConfirm}
        okText="Yes"
        cancelText="No">
        <span style={{ marginLeft: 5, cursor: 'pointer' }}>
          <i className="icon-trash2 mr-2"></i>
        </span>
      </Popconfirm>
    </>
  );
};

export default DropdownAuctionAction;
