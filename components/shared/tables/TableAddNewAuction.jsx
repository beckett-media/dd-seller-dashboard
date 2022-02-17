import React, { useState } from 'react';
import DropdownNewAuctionAction from '~/components/elements/basic/DropdownNewAuctionAction';
import { Table } from 'antd';
import { getProductDeleteLoader } from '~/store/product/selectors';
import { CodeSandboxOutlined } from '@ant-design/icons';
import { baseUrl, s3baseURL } from '~/repositories/Repository';
import dayjs from 'dayjs';
import NewAuctionModal from '~/components/newAuctionModal';
import Link from 'next/link';

const TableAddNewAuction = ({ list = [] }) => {
  const tableData = list;
  const [newAuctionModalVisible, setNewAuctionModalVisible] = useState(false);
  const [listing, setListing] = useState(null);
  let locale = {
    emptyText: (
      <div>
        <CodeSandboxOutlined style={{ fontSize: 50, marginBottom: 20 }} />{' '}
        <p>Add more products and they will show here</p>
        <Link href="/products">Click here</Link>
      </div>
    ),
  };

  const handleNewAuctionModal = (value) => {
    setNewAuctionModalVisible(value);
  };

  const tableColumn = [
    {
      title: '',
      rowKey: 'thumbnail',
      dataIndex: 'thumbnail',
      key: 'thumbnail',
      width: '50px',
      render: (_text, item) => (
        <>
          {item.images?.length > 0 ? (
            <img
              width={50}
              src={
                (item.images[0]?.startsWith && item.images[0].startsWith('card')
                  ? s3baseURL
                  : baseUrl) + `/${item.images[0]}`
              }
            />
          ) : (
            <div style={{ width: 50, height: 75, background: '#ccc' }}></div>
          )}
        </>
      ),
    },

    {
      title: 'Player Names',
      rowKey: 'PlayerNames',
      dataIndex: 'PlayerNames',
      key: 'PlayerNames',
      render: (_text, item) => {
        let {
          grade,
          card,
          createdAt,
          updatedAt,
          __v,
          id,
          availableQuantity,
          product,
          status,
          user,
          ...rest
        } = item;

        return (
          <>
            <p className="ps-item-categories m-0">
              {item.playerNames.map((tag) => (
                <a key={tag}>{tag}</a>
              ))}
            </p>
          </>
        );
      },
    },
    {
      title: 'Name',
      dataIndex: 'Name',
      rowKey: 'Name',
      key: 'Name',
      width: '25%',
      render: (_text, record) => (
        <>
          <small className="text-secondary" style={{ opacity: 0.5 }}>
            {record.id}
          </small>
          <p>{record.title}</p>
        </>
      ),
    },
    {
      title: 'Quantity',
      rowKey: 'Quantity',
      dataIndex: 'Quantity',
      key: 'Quantity',
      render: (_text, item) => <strong>{item.quantity || ''}</strong>,
    },

    {
      title: 'Price',
      rowKey: 'Price',
      dataIndex: 'Price',
      key: 'Price',
      render: (_text, item) =>
        item.price ? <strong>${item.price || 'N/A'}</strong> : '',
    },

    {
      title: 'Date',
      rowKey: 'Date',
      dataIndex: 'Date',
      key: 'Date',
      render: (_text, item) => dayjs(item.updatedAt).format('MM-DD-YYYY'),
    },
    {
      title: '',
      rowKey: 'menu',
      dataIndex: 'menu',
      key: 'menu',
      render: (_text, item) => (
        <DropdownNewAuctionAction
          addAuctionAction={(listing) => {
            setListing(listing);
            handleNewAuctionModal(true);
          }}
          itemToHandle={item}
        />
      ),
    },
  ];
  return (
    <div className="table-responsive">
      <NewAuctionModal
        isEdit={false}
        listing={listing}
        newAuctionModalVisible={newAuctionModalVisible}
        handleNewAuctionModal={handleNewAuctionModal}
      />
      <Table
        className="product-table"
        locale={locale}
        columns={tableColumn}
        dataSource={tableData}
        rowKey={(record) => record.id || record._id}
      />
    </div>
  );
};

export default TableAddNewAuction;
