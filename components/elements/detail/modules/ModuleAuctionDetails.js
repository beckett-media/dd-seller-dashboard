import { useState, useEffect } from 'react';
import { Table } from 'antd';
import moment from 'moment';

const tableColumn = [
  {
    title: 'Email',
    dataIndex: 'email',
    rowKey: 'email',
    key: 'email',
    width: '25%',
    render: (_text, record) => (
      <>
        <small className="text-secondary" style={{ opacity: 0.5 }}>
          {record.bidder.email}
        </small>
        <p>{record.title}</p>
      </>
    ),
  },
  {
    title: 'Name',
    dataIndex: 'fullName',
    rowKey: 'fullName',
    key: 'fullName',
    width: '25%',
    render: (_text, record) => (
      <>
        <small className="text-secondary" style={{ opacity: 0.5 }}>
          {record.bidder.fullName}
        </small>
        <p>{record.title}</p>
      </>
    ),
  },

  {
    title: 'Price',
    rowKey: 'bidAmount',
    dataIndex: 'bidAmount',
    key: 'bidAmount',
    render: (_text, item) =>
      item.bidAmount ? <strong>${item.bidAmount || 'N/A'}</strong> : '',
  },

  {
    title: 'Date',
    rowKey: 'Date',
    dataIndex: 'updatedAt',
    key: 'updatedAt',
    render: (_text, item) => moment(item.updatedAt).format('MM-DD-YYYY'),
  },
];

const ModuleProductDetailDescription = ({ auctionDetails }) => {
  const [auctions, setAuctions] = useState(null);

  useEffect(() => {
    setAuctions(auctionDetails);
  }, [auctionDetails]);

  return (
    <div className="ps-product__desc">
      <Table columns={tableColumn} dataSource={auctionDetails.bids} />
    </div>
  );
};

export default ModuleProductDetailDescription;
