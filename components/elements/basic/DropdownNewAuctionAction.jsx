import React from 'react';
import { Tooltip } from 'antd';

const DropdownnewAuctionAction = ({ addAuctionAction, itemToHandle }) => {
  return (
    <Tooltip title="Add new Auction">
      <span
        style={{ cursor: 'pointer' }}
        onClick={() => addAuctionAction(itemToHandle)}>
        <i className="icon-plus mr-2"></i>
      </span>
    </Tooltip>
  );
};

export default DropdownnewAuctionAction;
