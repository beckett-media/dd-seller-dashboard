import React from "react";
import { Dropdown, Menu } from "antd";

const DropdownAction = (props) => {
	const onClick = (key) => {
		if (props.onMenuClick) props.onMenuClick(key);
	};

	const menuView = (
		<Menu>
			<Menu.Item key={0} onClick={() => onClick("edit")}>
				<i className="icon-pencil mr-2"></i>
				Edit
			</Menu.Item>
			<Menu.Item key={0} onClick={() => onClick("delete")}>
				<i className="icon-trash2 mr-2"></i>
				Delete
			</Menu.Item>
		</Menu>
	);
	return (
		<Dropdown overlay={menuView} className="ps-dropdown">
			<a onClick={(e) => e.preventDefault()} className="ps-dropdown__toggle">
				<i className="icon-ellipsis"></i>
			</a>
		</Dropdown>
	);
};

export default DropdownAction;
