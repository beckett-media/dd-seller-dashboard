import React, { useState, useEffect } from "react";
import DropdownAction, { TableActions } from "~/components/elements/basic/DropdownAction";
import Router from "next/router";
import { Table } from "antd";
import { handleDeleteProductRequest, handleProductEdit } from "~/store/product/action";
import { getProductDeleteLoader } from "~/store/product/selectors";
import { CodeSandboxOutlined } from "@ant-design/icons";
const dayjs = require("dayjs");

const TableProjectItems = ({ list = [] }) => {
  const tableData = list;
  let locale = {
    emptyText: (
      <div>
        <CodeSandboxOutlined style={{ fontSize: 50, marginBottom: 20 }} /> <p>NOTHING TO SHOW HERE</p>
      </div>
    ),
  };

 

  const tableColumn = [
    {
      title: "Name",
      dataIndex: "Name",
      rowKey: "Name",
      key: "Name",
      width:"25%",
      render: (text, record) => (
        <>
          <small className="text-secondary" style={{ opacity: 0.5 }}>
            {record.id}
          </small>
          <p>{record.title}</p>
          {!record.isPublic && <span className="badge badge-pill badge-secondary p-3">Draft</span>}
        </>
      ),
    },
    {
      title: "Quantity",
      rowKey: "Quantity",
      dataIndex: "Quantity",
      key: "Quantity",
      render: (text, item) => <strong>{item.quantity || ""}</strong>,
    },


 

    {
      title: "Price",
      rowKey: "Price",
      dataIndex: "Price",
      key: "Price",
      render: (text, item) => (item.price ? <strong>${item.price || "N/A"}</strong> : ""),
    },

    {
      title: "Player Names",
      rowKey: "PlayerNames",
      dataIndex: "PlayerNames",
      key: "PlayerNames",
      render: (text, item) => (
        <p className="ps-item-categories m-0">
          {item.playerNames.map((tag) => (
            <a key={tag}>{tag}</a>
          ))}
        </p>
      ),
    },

    {
      title: "Date",
      rowKey: "Date",
      dataIndex: "Date",
      key: "Date",
      render: (text, item) => dayjs(item.updatedAt).format("MM-DD-YYYY"),
    },
    {
      title: "",
      rowKey: "menu",
      dataIndex: "menu",
      key: "menu",
      render: (text, item) => <TableActions editDisabled={item.status === "sold"} editAction={handleProductEdit} item={item} deleteAction={handleDeleteProductRequest} loaderSelector={getProductDeleteLoader} editPath={`/products/${item._id}`} />,
    },
  ];
  return (
    <div className="table-responsive">
      <Table className="product-table"  locale={locale} columns={tableColumn} dataSource={tableData} rowKey={(record) => record.id || record._id} />
    </div>
  );
};

export default TableProjectItems;
