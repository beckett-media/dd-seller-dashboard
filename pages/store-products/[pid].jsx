import React from "react";
import CreateProduct from "./create-product";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { handleProductEditRequest } from "~/store/store-product/action";
import { getEditLoader } from "~/store/store-product/selectors";
import { Spin, Row } from "antd";
// import Authenticated from "~/repositories/AuthHoc";

const StoreProductEdit = () => {
	const { query = {} } = useRouter();

	const dispatch = useDispatch();

	React.useEffect(() => {
		query.pid && dispatch(handleProductEditRequest(query.pid));
	}, [query.pid]);

	return (
		<>
			<CreateProduct isEdit />
		</>
	);
};

export default StoreProductEdit;