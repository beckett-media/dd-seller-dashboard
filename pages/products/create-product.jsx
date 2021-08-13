import React, { useEffect, useRef } from "react";
import ContainerDefault from "~/components/layouts/ContainerDefault";
import HeaderDashboard from "~/components/shared/headers/HeaderDashboard";
import { connect, useDispatch } from "react-redux";
import { toggleDrawerMenu } from "~/store/app/action";
import { Input, Form, Switch, Row, Select, Tag, InputNumber, Spin, Button, Col } from "antd";
import EditableTagGroup from "~/components/shared/tags/EditableTagGroup";
import PicturesWall from "~/components/shared/upload/PicturesWall";
import { createNewProduct, handleProductCardDataRequest, handleProductEdit, handleProductImageDeleteRequest } from "~/store/product/action";
import { getPublicProductAndGrade } from "~/store/common/selectors";
import { getProductCreateLoading, getSelectedProduct } from "~/store/product/selectors";
import { useRouter } from "next/router";
import { getPublicGradedAndProductsListings } from "~/store/common/action";
import AuthHoc from "~/repositories/AuthHoc";
import { StripeConnectWrapper } from "~/components/partials/account/StripeConnect";

const { Option } = Select;

const CreateProductPage = (props) => {
  const { selectedProduct, isEdit } = props;
  const checkRef = useRef();

  const { query = {}, ...router } = useRouter();

  const formRef = useRef();

  const dispatch = useDispatch();

  const { publicGrades = [], publicProducts = [], isLoading = false } = props;

  const cardDataCallback = (payload) => {
    if (formRef.current && query.cardId) {
      formRef.current.setFieldsValue({ ...payload, cardId: query.cardId });
    }
  };

  useEffect(() => {
    dispatch(toggleDrawerMenu(false));
    dispatch(getPublicGradedAndProductsListings());

    if (query.cardId) dispatch(handleProductCardDataRequest(query.cardId, cardDataCallback));

    return () => {
      if (Boolean(selectedProduct) && isEdit) dispatch(handleProductEdit(null));
    };
  }, []);

  useEffect(() => {
    if (Boolean(selectedProduct) && isEdit) {
      const obj = { brand: "", cardNumber: "", cardType: "", modelNo: "", sport: "", year: "", ...selectedProduct, gradeId: selectedProduct.grade, productId: selectedProduct.product };

      if (formRef.current) {
        formRef.current.setFieldsValue(obj);
      }
    }
  }, [publicGrades.length, isEdit, publicProducts.length]);

  const handleProductSubmit = (values) => {
    const isEdit = Boolean(values._id);
    if (!values.cardId) values.cardId = "";
    dispatch(createNewProduct(values, isEdit));
  };

  const onSaveAsDraft = (event) => {
    event.preventDefault();
    event.stopPropagation();
    formRef.current.setFieldsValue({ isPublic: false });
    if (checkRef.current) checkRef.current(() => formRef.current.submit());
    else formRef.current.submit();
  };
  const onSavePublic = (event) => {
    event.preventDefault();
    event.stopPropagation();
    formRef.current.setFieldsValue({ isPublic: true });
    if (checkRef.current) checkRef.current(() => formRef.current.submit());
    else formRef.current.submit();
  };

  const handleProductImageDelete = (value) => {
    dispatch(handleProductImageDeleteRequest(value));
  };

  return (
    <ContainerDefault title={Boolean(selectedProduct) && isEdit ? `Edit ${selectedProduct.title}` : "Create new product"}>
      <HeaderDashboard title={!Boolean(selectedProduct) && !isEdit ? "Create Product" : "Edit Product"} description={`Due Dilly ${!Boolean(selectedProduct) ? "Create New Product" : "Edit product"} `} />
      <section className="ps-new-item">
        <Form ref={formRef} className="ps-form ps-form--new-product" onFinish={handleProductSubmit} scrollToFirstError={true} layout="vertical">
          <div className="ps-form__content">
            <div className="row">
              <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12 col-12">
                <figure className="ps-block--form-box">
                  <div className="ps-block__content">
                    <div style={{ display: "none" }} className="form-group">
                      <Form.Item name="_id" rules={[{ required: false }]}>
                        <Input className="form-control" />
                      </Form.Item>
                    </div>
                    <div style={{ display: "none" }} className="form-group">
                      <Form.Item name="cardId" rules={[{ required: false }]}>
                        <Input className="form-control" />
                      </Form.Item>
                    </div>
                    <div style={{ display: "none" }} className="form-group">
                      <Form.Item name="isPublic" rules={[{ required: false }]}>
                        <Input className="form-control" />
                      </Form.Item>
                    </div>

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
                        <Input className="form-control" type="text" placeholder="Enter card name" />
                      </Form.Item>
                    </div>
                    <Col sm={12}>
                      <Row gutter={[8, 8]}>
                        <Col sm={12} md={12}>
                          <div className="form-group">
                            <Form.Item
                              sh
                              label="Listing Type"
                              name="productId"
                              shouldUpdate={(prevValues, curValues) => prevValues.productId !== curValues.productId}
                              rules={[
                                {
                                  required: true,
                                  message: "Please choose Listing Type",
                                },
                              ]}
                            >
                              <Selector options={publicProducts} />
                            </Form.Item>
                          </div>
                        </Col>
                        <Col sm={12} md={12}>
                          <div className="form-group">
                            <Form.Item
                              label="Card Year"
                              name="year"
                              style={{ width: "100%" }}
                              rules={[
                                {
                                  required: true,
                                  message: "Please enter the card year",
                                },
                              ]}
                            >
                              <InputNumber min={1900} style={{ width: "100%" }} className="form-control" type="text" placeholder="Eg. 1986" />
                            </Form.Item>
                          </div>
                        </Col>
                      </Row>
                    </Col>

                    <Row gutter={[8, 8]}>
                      <Col md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Card Type"
                            name="cardType"
                            shouldUpdate
                            rules={[
                              {
                                required: true,
                                message: "Please enter Card Type",
                              },
                            ]}
                            style={{ width: "100%" }}
                          >
                            <Input style={{ width: "100%" }} className="form-control" placeholder="Card Type" />
                          </Form.Item>
                        </div>
                      </Col>
                      <Col md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Card Brand"
                            name="brand"
                            shouldUpdate
                            rules={[
                              {
                                required: true,
                                message: "Please enter Card Brand",
                              },
                            ]}
                            style={{ width: "100%" }}
                          >
                            <Input style={{ width: "100%" }} className="form-control" placeholder="Card Brand" />
                          </Form.Item>
                        </div>
                      </Col>
                    </Row>

                    <Row gutter={[8, 8]}>
                      <Col md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Set Name"
                            name="modelNo"
                            shouldUpdate
                            rules={[
                              {
                                required: true,
                                message: "Please enter Set Name",
                              },
                            ]}
                            style={{ width: "100%" }}
                          >
                            <Input style={{ width: "100%" }} className="form-control" placeholder="Set Name" />
                          </Form.Item>
                        </div>
                      </Col>
                      <Col md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Sport"
                            name="sport"
                            rules={[
                              {
                                required: true,
                                message: "Please enter Sport Name",
                              },
                            ]}
                            style={{ width: "100%" }}
                          >
                            <Input style={{ width: "100%" }} className="form-control" placeholder="Eg. Basketball" />
                          </Form.Item>
                        </div>
                      </Col>
                    </Row>

                    <Row gutter={[8, 8]}>
                      <Col md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Print Run"
                            name="cardNumber"
                            rules={[
                              {
                                required: true,
                                message: "Please enter Print Run",
                              },
                            ]}
                            style={{ width: "100%" }}
                          >
                            <Input style={{ width: "100%" }} className="form-control" placeholder="Print Run" />
                          </Form.Item>
                        </div>
                      </Col>
                      <Col md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Grading"
                            name="gradeId"
                            shouldUpdate={(prevValues, curValues) => prevValues.additional !== curValues.additional}
                            rules={[
                              {
                                required: true,
                                message: "Please choose Grading",
                              },
                            ]}
                          >
                            <Selector options={publicGrades} />
                          </Form.Item>
                        </div>
                      </Col>
                    </Row>

                    <Row gutter={[8, 8]}>
                      <Col md={12}>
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
                            style={{ width: "100%" }}
                          >
                            <InputNumber min={1} style={{ width: "100%" }} className="form-control" type="number" placeholder="Quantity available" />
                          </Form.Item>
                        </div>
                      </Col>
                      <Col md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Price"
                            name="price"
                            style={{ width: "100%" }}
                            rules={[
                              {
                                required: true,
                                message: "Please input your price",
                              },
                            ]}
                          >
                            <InputNumber min={1} formatter={(value) => `$ ${value}`} style={{ width: "100%" }} className="form-control" type="text" placeholder="Price of Card" />
                          </Form.Item>
                        </div>
                      </Col>
                    </Row>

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
                        <Input className="form-control" type="text" placeholder="Eg. Good, Slighly worn etc." />
                      </Form.Item>
                    </div>
                    <div className="form-group">
                      <Form.Item
                        label="Serial Number"
                        name="serialNumber"
                        rules={[
                          {
                            required: true,
                            message: "Please input your Product SerialNumber",
                          },
                        ]}
                      >
                        <Input className="form-control" type="text" placeholder="Enter Card Serial Number" />
                      </Form.Item>
                    </div>

                    <div>
                      <Form.Item
                        label="Player Names"
                        shouldUpdate={() => {
                          return true;
                        }}
                        name="playerNames"
                        rules={[
                          {
                            required: true,
                            message: "Add Player Names",
                          },
                        ]}
                      >
                        <Select className="chip-select" mode="tags" size={"middle"} placeholder="Please select" defaultValue={[]} style={{ width: "100%" }}></Select>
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
                        <Input.TextArea rows={6} className="form-control" type="text" placeholder="Enter brief product description" />
                      </Form.Item>
                    </div>
                  </div>
                </figure>
              </div>
              <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12 col-12">
                <figure className="ps-block--form-box">
                  <figcaption>Product Images</figcaption>
                  <div className="ps-block__content">
                    <div className="form-group">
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
                          <PicturesWall handleProductImageDelete={handleProductImageDelete} />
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
                        <Select className="chip-select" mode="tags" size={"middle"} placeholder="Enter Tags" defaultValue={[]} style={{ width: "100%" }}></Select>
                      </Form.Item>
                    </div>
                  </div>
                </figure>
              </div>
            </div>
          </div>

          <div className="ps-form__bottom">
            <button
              onClick={(event) => {
                event.preventDefault();
                router.replace("/products");
              }}
              className="ps-btn ps-btn--gray"
            >
              Cancel
            </button>

            <Row align="middle" justify="center">
              {!isLoading && (
                <button disabled={isLoading} className="ps-btn ps-btn--outline" onClick={onSaveAsDraft}>
                  {selectedProduct?.isPublic ? "Unpublish" : "Save as Draft"}
                </button>
              )}

              <div>
                {!isLoading ? (
                  <button disabled={isLoading} className="ps-btn success" onClick={onSavePublic}>
                    {selectedProduct?.isPublic ? "Save" : "Publish"}
                  </button>
                ) : (
                  <Spin />
                )}
              </div>
            </Row>
          </div>
        </Form>
      </section>
      {!isEdit && <StripeConnectWrapper checkRef={checkRef} />}
    </ContainerDefault>
  );
};

const connectStateToProps = (state) => {
  return {
    ...getPublicProductAndGrade(state),
    isLoading: getProductCreateLoading(state),
    selectedProduct: getSelectedProduct(state),
  };
};

export default connect(connectStateToProps)(AuthHoc(CreateProductPage));

const SwitchWrapper = (props) => {
  const value = props.value;
  return <Switch checked={value} {...props} />;
};
const Selector = (props) => {
  const { options = [], value, onChange } = props;

  return (
    <Select value={value} placeholder="Select a option" allowClear onChange={onChange}>
      <Option disabled value="">
        Choose
      </Option>
      {options && options.length
        ? options.map(({ _id, name }) => (
            <Option key={_id} value={_id}>
              {name}
            </Option>
          ))
        : null}
    </Select>
  );
};

const ValueAsChip = (props) => {
  const { value, id, formRef } = props;
  const [state, setState] = React.useState("");

  const inputVal = React.useRef();
  const inputRef = React.useRef();

  const onAdd = (event) => {
    event.preventDefault();

    if (!Boolean(inputVal.current)) return;

    if (formRef) formRef.current.setFieldsValue({ [id]: [...(value || []), inputVal.current] });
    if (inputRef.current) inputRef.current.input.value = "";

    const elem = document.getElementById("InputID");

    if (elem) elem.value = "";

    setState("");
    inputVal.current = "";
  };

  const onInputChange = (e) => {
    const value = e.target.value;
    inputVal.current = value;
    setState(value);
  };

  const onTagDelete = (index) => {
    const clone = [...(value || [])];
    clone.splice(index, 1);
    if (formRef) formRef.current.setFieldsValue({ [id]: clone });
  };

  return (
    <React.Fragment>
      <div className="form-group">
        <Row align="stretch" justify="start" style={{ marginBottom: 10, overflowX: "auto" }}>
          {value && value.length
            ? value.map((i, index) => (
                <Tag closable={true} key={i + index} onClose={() => onTagDelete(index)} style={{ marginTop: 10, padding: "5px 10px" }}>
                  {i}
                </Tag>
              ))
            : null}
        </Row>
        <Input
          value={state}
          allowClear
          ref={inputRef}
          onPressEnter={onAdd}
          onChange={onInputChange}
          suffix={
            <Button onClick={onAdd}>
              <i class="fa fa-check"></i>
            </Button>
          }
          type="text"
          placeholder=""
        />
      </div>
    </React.Fragment>
  );
};
/*
<Form.Item
								shouldUpdate={() => {
									return true;
								}}
								name="isPublic"
								label="Publish"
								style={{ marginRight: 20 }}
							>
								<SwitchWrapper disabled={isLoading} />
							</Form.Item> 

*/
