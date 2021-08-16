import React from "react";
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
      width: "25%",
      render: (text, record) => (
        <>
          {" "}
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
      title: "Condition",
      rowKey: "Condition",
      dataIndex: "Condition",
      key: "Condition",
      render: (text, item) => item.condition || "",
    },

    {
      title: "Grade",
      rowKey: "Grade",
      dataIndex: "Grade",
      key: "Grade",
      render: (text, item) => item.grade || "",
    },

    {
      title: "Price",
      rowKey: "Price",
      dataIndex: "Price",
      key: "Price",
      render: (text, item) => (item.price ? <strong>${item.price || "N/A"}</strong> : ""),
    },

    {
      title: "Tags",
      rowKey: "Tags",
      dataIndex: "Tags",
      key: "Tags",
      render: (text, item) => (
        <p className="ps-item-categories m-0">
          {item.tags.map((tag) => (
            <a key={tag}>{tag}</a>
          ))}
        </p>
      ),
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
      <Table locale={locale} columns={tableColumn} dataSource={tableData} rowKey={(record) => record.id || record._id} />
    </div>
  );

  const onMenuClick = (key, value) => {
    if (key === "edit") {
      Router.push({
        pathname: "/products/create-product",
        query: { editValue: JSON.stringify(value) },
      });
    }
  };

  const tableItems = list.map((item, index) => {
    let badgeView;
    if (item.stock) {
      badgeView = <span className="ps-badge success">Stock</span>;
    } else {
      badgeView = <span className="ps-badge gray">Out of stock</span>;
    }
    return (
      <tr key={item.sku}>
        <td>{index + 1}</td>
        <td>
          <a href="#">
            <strong>{item.title}</strong>
          </a>
        </td>
        <td>{item.quantity || ""}</td>
        <td>{item.condition || ""}</td>
        <td>{item.grade || ""}</td>
        <td>
          <strong>{item.price || "nill"}</strong>
        </td>
        <td>
          <p className="ps-item-categories">
            {item.tags.map((tag) => (
              <a key={tag}>{tag}</a>
            ))}
          </p>
        </td>
        <td>
          <p className="ps-item-categories">
            {item.playerNames.map((tag) => (
              <a key={tag}>{tag}</a>
            ))}
          </p>
        </td>
        <td>{item.updatedAt}</td>
        <td>
          <DropdownAction onMenuClick={(key) => onMenuClick(key, item)} />
        </td>
      </tr>
    );
  });
  return (
    <div className="table-responsive">
      <table className="table ps-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Quantity</th>
            <th>Condition</th>
            <th>Grade</th>
            <th>Price</th>
            <th>Tags</th>
            <th>PlayerNames</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>
        <tbody>{tableItems}</tbody>
      </table>
    </div>
  );
};

export default TableProjectItems;
