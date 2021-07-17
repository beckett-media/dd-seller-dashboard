import React, { useEffect } from "react";
import ContainerDefault from "~/components/layouts/ContainerDefault";
import HeaderDashboard from "~/components/shared/headers/HeaderDashboard";
import { connect, useDispatch } from "react-redux";
import { toggleDrawerMenu } from "~/store/app/action";
import { Input, Form, Switch, Row, Col } from "antd";
import EditableTagGroup from "~/components/shared/tags/EditableTagGroup";
import PicturesWall from "~/components/shared/upload/PicturesWall";
import { createNewProduct } from "~/store/product/action";

const CreateProductPage = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(toggleDrawerMenu(false));
	}, []);

	const handleProductSubmit = (values) => {
		dispatch(createNewProduct(values));
	};

	return (
		<ContainerDefault title="Create new product">
			<HeaderDashboard title="Create Product" description="Martfury Create New Product " />
			<section className="ps-new-item">
				<Form className="ps-form ps-form--new-product" onFinish={handleProductSubmit} layout="vertical">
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
												<Input className="form-control" type="text" placeholder="" />
											</Form.Item>
										</div>

										<div className="form-group">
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
												<Input className="form-control" type="number" placeholder="" />
											</Form.Item>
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
														required: true,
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
												<Input className="form-control" type="text" placeholder="" />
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
												<Input className="form-control" type="text" placeholder="" />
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
						<button className="ps-btn ps-btn--gray">Cancel</button>

						<Row align="middle" justify="center">
							<Form.Item name="isPublic" label="Is public" style={{ marginRight: 20 }}>
								<Switch />
							</Form.Item>
							<div>
								<button className="ps-btn" type="submit">
									Submit
								</button>
							</div>
						</Row>
					</div>
				</Form>
			</section>
		</ContainerDefault>
	);
};
export default connect((state) => state.app)(CreateProductPage);
