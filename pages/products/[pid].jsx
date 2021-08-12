import React from "react";
import CreateProduct from "./create-product";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { handleProductEditRequest } from "~/store/product/action";
import { getEditLoader } from "~/store/product/selectors";
import { Spin, Row } from "antd";
import Authenticated from "~/repositories/AuthHoc";

const ProductEdit = () => {
	const { query = {} } = useRouter();

	const dispatch = useDispatch();
	const isEditLoading = useSelector(getEditLoader);

	React.useEffect(() => {
		if (query.pid && !isEditLoading) dispatch(handleProductEditRequest(query.pid));
	}, [query.pid]);

	return (
		<>
			<CreateProduct isEdit />
		</>
	);

	return isEditLoading ? (
		<Row align="middle" justify="center" style={{ height: "100vh" }}>
			<Spin size="large" />
		</Row>
	) : (
		<CreateProduct isEdit />
	);
};

export default Authenticated(ProductEdit);

/*

 <Link href="/product/[pid]" as={`/product/${product._id}`}>
                        <a className="ps-product__title">{product.title}</a>
                    </Link>
*/
