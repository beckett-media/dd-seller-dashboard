import React, { useEffect, useRef } from "react";
import ContainerDefault from "~/components/layouts/ContainerDefault";
import HeaderDashboard from "~/components/shared/headers/HeaderDashboard";
import { connect, useDispatch } from "react-redux";
import { toggleDrawerMenu } from "~/store/app/action";
import { Input, Form, Switch, Row, Select, InputNumber, Spin } from "antd";
import EditableTagGroup from "~/components/shared/tags/EditableTagGroup";
import PicturesWall from "~/components/shared/upload/PicturesWall";
import { createNewProduct } from "~/store/product/action";
import { getPublicProductAndGrade } from "~/store/common/selectors";
import { getProductCreateLoading } from "~/store/product/selectors";
import { useRouter } from "next/router";
import { getPublicGradedAndProductsListings } from "~/store/common/action";
import AuthHoc from "~/repositories/AuthHoc";

const { Option } = Select;

const CreateProductPage = (props) => {
	const formRef = useRef();

	const router = useRouter();

	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(toggleDrawerMenu(false));
		dispatch(getPublicGradedAndProductsListings());
		if (Boolean(router?.query?.editValue)) {
			const value = JSON.parse(router.query.editValue);

			formRef.current.setFieldsValue({
				...value,
			});
		}
	}, []);

	const handleProductSubmit = (values) => {
		dispatch(createNewProduct(values));
	};

	const { publicGrades = [], publicProducts = [], isLoading = false } = props;

	return (
		<ContainerDefault title="Create new product">
			<HeaderDashboard title="Create Product" description="Due Dilly Create New Product " />
			<section className="ps-new-item">
				<Form
					ref={formRef}
					className="ps-form ps-form--new-product"
					onFinish={handleProductSubmit}
					layout="vertical"
					initialValue={{ cardId: "", productId: "teamSetCard", gradeId: "Grade100", title: "sdf", description: "sdf", quantity: 1, price: 1, condition: "good", serialNumber: "2342343432", tags: ["sportsCard", "music"], isPublic: true, playerNames: ["Naem"] }}
				>
					<div className="ps-form__content">
						<div className="row">
							<div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
								<figure className="ps-block--form-box">
									<figcaption>General</figcaption>
									<div className="ps-block__content">
										<div className="form-group">
											<Form.Item
												label="Product Name"
												name="title"
												rules={[
													{
														required: true,
														message: "Please input your title",
													},
												]}
											>
												<Input className="form-control" type="text" placeholder="Enter product name..." />
											</Form.Item>
										</div>

										<div className="form-group">
											<Row align="middle" justify="space-between">
												<Form.Item
													label="Price"
													name="price"
													rules={[
														{
															required: true,
															message: "Please input your price",
														},
													]}
												>
													<InputNumber className="form-control" type="text" placeholder="" />
												</Form.Item>
												<Form.Item
													label="Quantity"
													name="quantity"
													rules={[
														{
															required: true,
															message: "Please input your quantity",
														},
													]}
												>
													<InputNumber className="form-control" type="number" placeholder="" />
												</Form.Item>
											</Row>
										</div>

										<div className="form-group">
											<Form.Item
												label="Product Condition"
												name="condition"
												rules={[
													{
														required: true,
														message: "Please input your Product Condition",
													},
												]}
											>
												<Input className="form-control" type="text" placeholder="" />
											</Form.Item>
										</div>
										<div className="form-group">
											<Form.Item
												label="Product SerialNumber"
												name="serialNumber"
												rules={[
													{
														required: true,
														message: "Please input your Product SerialNumber",
													},
												]}
											>
												<Input className="form-control" type="text" placeholder="" />
											</Form.Item>
										</div>

										<div className="form-group">
											<Form.Item
												label="Product Card Id"
												name="cardId"
												rules={[
													{
														required: false,
														message: "Please input your Card Id",
													},
												]}
											>
												<Input className="form-control" type="text" placeholder="" />
											</Form.Item>
										</div>

										<div className="form-group">
											<Form.Item
												label="Product Id"
												name="productId"
												rules={[
													{
														required: true,
														message: "Please input your Product Id",
													},
												]}
											>
												<Select placeholder="Select a option" allowClear>
													<Option disabled value="">
														Choose
													</Option>
													{publicProducts && publicProducts.length ? publicProducts.map(({ _id, name }) => <Option value={_id}>{name}</Option>) : null}
												</Select>
											</Form.Item>
										</div>

										<div className="form-group">
											<Form.Item
												label="Product Grade Id"
												name="gradeId"
												rules={[
													{
														required: true,
														message: "Please input your Grade Id",
													},
												]}
											>
												<Select placeholder="Select a option" allowClear>
													<Option disabled value="">
														Choose
													</Option>
													{publicGrades && publicGrades.length ? publicGrades.map(({ _id, name }) => <Option value={_id}>{name}</Option>) : null}
												</Select>
											</Form.Item>
										</div>

										<div className="form-group">
											<Form.Item
												label="Product Serial Number"
												name="serialNumber"
												rules={[
													{
														required: true,
														message: "Please input your Serial Number",
													},
												]}
											>
												<Input className="form-control" type="text" placeholder="" />
											</Form.Item>
										</div>

										<div className="form-group">
											<Form.Item
												label="Product Description"
												name="description"
												rules={[
													{
														required: true,
														message: "Please input your Description",
													},
												]}
											>
												<Input.TextArea rows={6} className="form-control" type="text" placeholder="" />
											</Form.Item>
										</div>
									</div>
								</figure>
							</div>
							<div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
								<figure className="ps-block--form-box">
									<figcaption>Product Images</figcaption>
									<div className="ps-block__content">
										<div className="form-group">
											<label>Product Gallery</label>
											<div className="form-group--nest">
												<Form.Item
													name="images"
													rules={[
														{
															required: false,
															message: "Add Images",
														},
													]}
												>
													<PicturesWall />
												</Form.Item>
											</div>
										</div>
									</div>
								</figure>
								<figure className="ps-block--form-box">
									<figcaption>Tags</figcaption>
									<div className="ps-block__content">
										<div className="form-group">
											<Form.Item
												name="tags"
												rules={[
													{
														required: true,
														message: "Add tags",
													},
												]}
											>
												<EditableTagGroup />
											</Form.Item>
										</div>
									</div>
								</figure>
								<figure className="ps-block--form-box">
									<figcaption>player Names</figcaption>
									<div className="ps-block__content">
										<div className="ps-block__content">
											<div className="form-group">
												<Form.Item
													name="playerNames"
													rules={[
														{
															required: true,
															message: "Add Player Names",
														},
													]}
												>
													<EditableTagGroup />
												</Form.Item>
											</div>
										</div>
									</div>
								</figure>
							</div>
						</div>
					</div>
					<div className="ps-form__bottom">
						<button onClick={() => router.replace("/products")} className="ps-btn ps-btn--gray">
							Cancel
						</button>

						<Row align="middle" justify="center">
							<Form.Item name="isPublic" label="Publish" style={{ marginRight: 20 }}>
								<Switch disabled={isLoading} />
							</Form.Item>
							<div>
								{!isLoading ? (
									<button disabled={isLoading} className="ps-btn" type="submit">
										Submit
									</button>
								) : (
									<Spin />
								)}
							</div>
						</Row>
					</div>
				</Form>
			</section>
		</ContainerDefault>
	);
};

const connectStateToProps = (state) => {
	return {
		...getPublicProductAndGrade(state),
		isLoading: getProductCreateLoading(state),
	};
};

export default connect(connectStateToProps)(AuthHoc(CreateProductPage));
