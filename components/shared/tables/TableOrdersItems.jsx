import React from "react";
import Link from "next/link";
import { Table, Menu } from "antd";
import DropdownAction from "~/components/elements/basic/DropdownAction";
import { CodeSandboxOutlined } from "@ant-design/icons";
const dayjs = require("dayjs");

const TableOrdersItems = (props) => {
  const { orders = [] } = props;

  let locale = {
    emptyText: (
      <div>
        <CodeSandboxOutlined style={{ fontSize: 50, marginBottom: 20 }} /> <p>NOTHING TO SHOW HERE</p>
      </div>
    ),
  };

  const tableData = orders;
  const tableColumn = [
    {
      title: "ID",
      dataIndex: "id",
      rowKey: "id",
      key: "invoiceId",
      width: "120px",
      render: (text, record) => record.orderId,
    },
    {
      title: "Products",
      dataIndex: "listing.title",
      rowKey: "title",
      key: "title",
      render: (text, record) => {
        let productTitle = "";

        record.items.forEach(({ title, quantity }) => {
          productTitle += `${title} x ${quantity} \n`;
        });

        return productTitle || "";
      },
    },
    {
      title: "Price",
      rowKey: "Price",
      dataIndex: "Price",
      key: "Price",
      width: "120px",
      render: (text, record) => <strong>{record?.price ? `$ ${record?.price}` : ""}</strong>,
    },
    {
      title: "Buyer Name",
      rowKey: "dateBuyer",
      dataIndex: "dateBuyer",
      key: "dateBuyer",
      // width: "120px",
      render: (text, record) => {
        return `${record?.buyer?.fullName || ""}`;
      },
    },
    {
      title: "Buyer Address",
      rowKey: "dateAddress",
      dataIndex: "dateAddress",
      key: "dateAddress",
      // width: "120px",
      render: (text, record) => {
        return `${record?.buyer?.email || ""}`;
      },
    },
    {
      title: "Date",
      rowKey: "dateCreate",
      dataIndex: "dateCreate",
      key: "dateCreate",
      width: "120px",
      render: (text, record) => dayjs(record.createdAt).format("DD-MMM-YYYY"),
    },

    {
      title: "Status",
      key: "status",
      dataIndex: "status",
      rowKey: "status",
      width: "150px",
      render: (text, record) => {
        let fullfillmentView;
        switch (record.status) {
          case "pending":
            fullfillmentView = <span className="ps-fullfillment warning">Pending</span>;
            break;
          case "Cancel":
            fullfillmentView = <span className="ps-fullfillment danger">Cancel</span>;
            break;
          case "completed":
            fullfillmentView = <span className="ps-fullfillment success">Completed</span>;
            break;
        }
        return fullfillmentView;
      },
    },
  ];
  return (
    <div className="table-responsive">
      <Table locale={locale} columns={tableColumn} dataSource={tableData} rowKey={(record) => record.id} />
    </div>
  );

  const orderItems = [
    {
      id: "#A580",
      date: "Aug 15, 2020",
      product: "Unero Black Military",
      payment: true,
      fullfillment: "delivered",
      total: "$56.00",
    },
    {
      id: "#B260",
      date: "Aug 16, 2020",
      product: "Marsh Speaker",
      payment: false,
      fullfillment: "delivered",
      total: "$56.00",
    },
    {
      id: "#A583",
      date: "Aug 17, 2020",
      product: "Lined Blend T-Shirt",
      payment: true,
      fullfillment: "In Progress",
      total: "$516.00",
    },
    {
      id: "#A523",
      date: "Aug 18, 2020",
      product: "DJI MAcvic Quadcopter",
      payment: false,
      fullfillment: "delivered",
      total: "$112.00",
    },
    {
      id: "#A112",
      date: "Aug 19, 2020",
      product: "Black T-Shirt",
      payment: true,
      fullfillment: "Cancel",
      total: "$30.00",
    },
  ];

  const tableItemsView = orderItems.map((item) => {
    let badgeView, fullfillmentView;
    const menuView = (
      <Menu>
        <Menu.Item key={0}>
          <a className="dropdown-item" href="#">
            Edit
          </a>
        </Menu.Item>
        <Menu.Item key={0}>
          <a className="dropdown-item" href="#">
            <i className="icon-t"></i>
            Delete
          </a>
        </Menu.Item>
      </Menu>
    );
    if (item.payment) {
      badgeView = <span className="ps-badge success">Paid</span>;
    } else {
      badgeView = <span className="ps-badge gray">Unpaid</span>;
    }
    switch (item.fullfillment) {
      case "In Progress":
        fullfillmentView = <span className="ps-fullfillment warning">In Progress</span>;
        break;
      case "Cancel":
        fullfillmentView = <span className="ps-fullfillment danger">Cancel</span>;
        break;
      default:
        fullfillmentView = <span className="ps-fullfillment success">delivered</span>;
        break;
    }
    return (
      <tr key={item.id}>
        <td>{item.id}</td>
        <td>
          <Link href="/orders/order-detail">
            <a>
              <strong>{item.product}</strong>
            </a>
          </Link>
        </td>
        <td>
          <strong> Aug 15, 2020</strong>
        </td>
        <td>{badgeView}</td>
        <td>{fullfillmentView}</td>
        <td>
          <strong>{item.total}</strong>
        </td>
        <td>
          <DropdownAction />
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
            <th>Date</th>
            <th>Product</th>
            <th>Payment</th>
            <th>Fullfillment</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>{tableItemsView}</tbody>
      </table>
    </div>
  );
};

export default TableOrdersItems;
