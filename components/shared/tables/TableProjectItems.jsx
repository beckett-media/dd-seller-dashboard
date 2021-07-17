import React from "react";
import DropdownAction from "~/components/elements/basic/DropdownAction";
import Router from "next/router";

const TableProjectItems = ({ list = [] }) => {
	const onMenuClick = (key, value) => {
		console.log("key, value: ", key, value);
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
