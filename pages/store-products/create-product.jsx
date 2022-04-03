import { Col, Form, Input, InputNumber, Row, Select, Spin } from 'antd';
import { useRouter } from 'next/router';
import React, { useEffect, useRef } from 'react';
import { connect, useDispatch } from 'react-redux';
import ContainerDefault from '~/components/layouts/ContainerDefault';
import { StripeConnectWrapper } from '~/components/partials/account/StripeConnect';
import HeaderDashboard from '~/components/shared/headers/HeaderDashboard';
import PicturesWall from '~/components/shared/upload/PicturesWall';
import AuthHoc from '~/repositories/AuthHoc';
import { toggleDrawerMenu } from '~/store/app/action';
import { getPublicGradedAndProductsListings } from '~/store/common/action';
import { getPublicProductAndGrade } from '~/store/common/selectors';
import {
  createNewStoreProduct,
  handleProductCardDataRequest,
  handleProductImageDeleteRequest,
} from '~/store/store-product/action';
import {
  getProductCreateLoading,
  getSelectedProduct,
} from '~/store/store-product/selectors';

const { Option } = Select;

const CreateProductPage = (props) => {
  const { selectedStoreProduct, isEdit } = props;
  const checkRef = useRef();

  const router = useRouter();

  const formRef = useRef();

  const dispatch = useDispatch();

  const { publicGrades = [], publicProducts = [], isLoading = false } = props;

  useEffect(() => {
    const cardDataCallback = (payload) => {
      if (formRef.current && query.cardId) {
        formRef.current.setFieldsValue({ ...payload, cardId: query.cardId });
      }
    };

    dispatch(toggleDrawerMenu(false));
    dispatch(getPublicGradedAndProductsListings());

    if (query.cardId)
      dispatch(handleProductCardDataRequest(query.cardId, cardDataCallback));

    // return () => {
    //   if (Boolean(selectedStoreProduct) && isEdit) dispatch(handleStoreProductEdit(null));
    // };
  }, [dispatch]);

  useEffect(() => {
    if (Boolean(selectedStoreProduct) && isEdit) {
      const obj = {
        brand: '',
        cardNumber: '',
        cardType: '',
        modelNo: '',
        sport: '',
        year: '',
        ...selectedStoreProduct,
        gradeId: selectedStoreProduct.grade,
        productId: selectedStoreProduct.product,
      };

      if (formRef.current) {
        formRef.current.setFieldsValue(obj);
      }
    }
  }, [
    publicGrades.length,
    isEdit,
    publicProducts.length,
    selectedStoreProduct,
  ]);

  const handleProductSubmit = (values) => {
    if (!values.cardId) values.cardId = '';
    dispatch(createNewStoreProduct(values, selectedStoreProduct.store, true));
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
    <ContainerDefault
      title={
        Boolean(selectedStoreProduct) && isEdit
          ? `Edit ${selectedStoreProduct.title}`
          : 'Create new product'
      }>
      <HeaderDashboard
        title={
          !Boolean(selectedStoreProduct) && !isEdit
            ? 'Create Listing'
            : 'Edit Listing'
        }
        description={`Due Dilly ${
          !Boolean(selectedStoreProduct) ? 'Create New Product' : 'Edit product'
        } `}
      />
      <section className="ps-new-item">
        <Form
          ref={formRef}
          className="ps-form ps-form--new-product"
          onFinish={handleProductSubmit}
          scrollToFirstError={true}
          layout="vertical">
          <div className="ps-form__content">
            <div className="row">
              <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12 col-12">
                <figure className="ps-block--form-box">
                  <div className="ps-block__content">
                    <div style={{ display: 'none' }} className="form-group">
                      <Form.Item name="_id" rules={[{ required: false }]}>
                        <Input className="form-control" />
                      </Form.Item>
                    </div>
                    <div style={{ display: 'none' }} className="form-group">
                      <Form.Item name="cardId" rules={[{ required: false }]}>
                        <Input className="form-control" />
                      </Form.Item>
                    </div>
                    <div style={{ display: 'none' }} className="form-group">
                      <Form.Item name="isPublic" rules={[{ required: false }]}>
                        <Input className="form-control" />
                      </Form.Item>
                    </div>

                    <div className="form-group">
                      <Form.Item
                        label="Listing title"
                        name="title"
                        rules={[
                          {
                            required: true,
                            message: 'Please enter a listing title.',
                          },
                          {
                            max: 255,
                            message:
                              'The title can be a maximum of 255 characters',
                          },
                        ]}>
                        <Input.TextArea
                          rows={1}
                          showCount={true}
                          onPressEnter={(e) => e.preventDefault()}
                          maxLength={255}
                          className="form-control"
                          type="text"
                          placeholder="Enter card name"
                        />
                      </Form.Item>
                    </div>
                    <Row gutter={[8, 8]}>
                      <Col xs={24} sm={12} md={12}>
                        <div className="form-group">
                          <Form.Item
                            sh
                            label="Listing Type"
                            name="productId"
                            shouldUpdate={(prevValues, curValues) =>
                              prevValues.productId !== curValues.productId
                            }
                            rules={[
                              {
                                required: true,
                                message: 'Please choose Listing Type',
                              },
                            ]}>
                            <Selector options={publicProducts} />
                          </Form.Item>
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Card Year"
                            name="year"
                            style={{ width: '100%' }}
                            rules={[
                              {
                                required: true,
                                message: 'Please enter the card year',
                              },
                            ]}>
                            <InputNumber
                              min={1900}
                              style={{ width: '100%' }}
                              className="form-control"
                              type="text"
                              placeholder="Eg. 1986"
                            />
                          </Form.Item>
                        </div>
                      </Col>
                    </Row>

                    <Row gutter={[8, 8]}>
                      <Col xs={24} sm={12} md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Card Type"
                            name="cardType"
                            shouldUpdate
                            rules={[
                              {
                                required: true,
                                message: 'Please enter Card Type',
                              },
                            ]}
                            style={{ width: '100%' }}>
                            <Input
                              style={{ width: '100%' }}
                              className="form-control"
                              placeholder="Card Type"
                            />
                          </Form.Item>
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Card Brand"
                            name="brand"
                            shouldUpdate
                            rules={[
                              {
                                required: true,
                                message: 'Please enter Card Brand',
                              },
                            ]}
                            style={{ width: '100%' }}>
                            <Input
                              style={{ width: '100%' }}
                              className="form-control"
                              placeholder="Card Brand"
                            />
                          </Form.Item>
                        </div>
                      </Col>
                    </Row>

                    <Row gutter={[8, 8]}>
                      <Col xs={24} sm={12} md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Set Name"
                            name="modelNo"
                            shouldUpdate
                            style={{ width: '100%' }}>
                            <Input
                              style={{ width: '100%' }}
                              className="form-control"
                              placeholder="Set Name"
                            />
                          </Form.Item>
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Sport"
                            name="sport"
                            rules={[
                              {
                                required: true,
                                message: 'Please enter Sport Name',
                              },
                            ]}
                            style={{ width: '100%' }}>
                            <Input
                              style={{ width: '100%' }}
                              className="form-control"
                              placeholder="Eg. Basketball"
                            />
                          </Form.Item>
                        </div>
                      </Col>
                    </Row>

                    <Row gutter={[8, 8]}>
                      <Col xs={24} sm={12} md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Print Run"
                            name="cardNumber"
                            style={{ width: '100%' }}>
                            <Input
                              style={{ width: '100%' }}
                              className="form-control"
                              placeholder="Print Run"
                            />
                          </Form.Item>
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Grading"
                            name="gradeId"
                            shouldUpdate={(prevValues, curValues) =>
                              prevValues.additional !== curValues.additional
                            }
                            rules={[
                              {
                                required: true,
                                message: 'Please choose Grading',
                              },
                            ]}>
                            <Selector options={publicGrades} />
                          </Form.Item>
                        </div>
                      </Col>
                    </Row>

                    <Row gutter={[8, 8]}>
                      <Col xs={24} sm={12} md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Quantity"
                            name="quantity"
                            rules={[
                              {
                                required: true,
                                message: 'Please input your quantity',
                              },
                            ]}
                            style={{ width: '100%' }}>
                            <InputNumber
                              min={1}
                              style={{ width: '100%' }}
                              className="form-control"
                              type="number"
                              placeholder="Quantity available"
                            />
                          </Form.Item>
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={12}>
                        <div className="form-group">
                          <Form.Item
                            label="Price"
                            name="price"
                            style={{ width: '100%' }}
                            rules={[
                              {
                                required: true,
                                message: 'Please input your price',
                              },
                            ]}>
                            <InputNumber
                              min={1}
                              formatter={(value) => `$ ${value}`}
                              style={{ width: '100%' }}
                              className="form-control"
                              type="text"
                              placeholder="Price of Card"
                            />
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
                            message: 'Please input your Product Condition',
                          },
                        ]}>
                        <Input
                          className="form-control"
                          type="text"
                          placeholder="Eg. Good, Slighly worn etc."
                        />
                      </Form.Item>
                    </div>
                    {/* <div className="form-group">
                      <Form.Item label="Serial Number" name="serialNumber">
                        <Input className="form-control" type="text" placeholder="Enter Card Serial Number" />
                      </Form.Item>
                    </div> */}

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
                            message: 'Add Player Names',
                          },
                        ]}>
                        <Select
                          className="chip-select"
                          mode="tags"
                          size={'middle'}
                          placeholder="Please select"
                          defaultValue={[]}
                          style={{ width: '100%' }}></Select>
                      </Form.Item>
                    </div>

                    <div className="form-group">
                      <Form.Item
                        label="Product Description"
                        name="description"
                        rules={[
                          {
                            required: true,
                            message: 'Please input your Description',
                          },
                          {
                            max: 500,
                            message:
                              'The description can be a maximum of 500 characters',
                          },
                        ]}>
                        <Input.TextArea
                          showCount={true}
                          maxLength={500}
                          rows={6}
                          className="form-control"
                          type="text"
                          placeholder="Enter brief product description"
                        />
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
                              message: 'Add Images',
                            },
                          ]}>
                          <PicturesWall
                            handleProductImageDelete={handleProductImageDelete}
                          />
                        </Form.Item>
                      </div>
                    </div>
                  </div>
                </figure>
              </div>
            </div>

            <Row align="middle" justify="space-between">
              <Col>
                <div className="ps-form__bottom">
                  <button
                    onClick={(event) => {
                      event.preventDefault();
                      router.replace(`/store/${selectedStoreProduct.store}`);
                    }}
                    className="ps-btn ps-btn--gray">
                    Cancel
                  </button>
                </div>
              </Col>
              <Col>
                <Row align="middle">
                  <Col>
                    {!isLoading && (
                      <button
                        style={{ marginRight: 10 }}
                        disabled={isLoading}
                        className="ps-btn ps-btn--outline"
                        onClick={onSaveAsDraft}>
                        {selectedStoreProduct?.isPublic
                          ? 'Unpublish'
                          : 'Save as Draft'}
                      </button>
                    )}
                  </Col>
                  <Col>
                    <div>
                      {!isLoading ? (
                        <button
                          disabled={isLoading}
                          className="ps-btn success"
                          onClick={onSavePublic}>
                          {selectedStoreProduct?.isPublic ? 'Save' : 'Publish'}
                        </button>
                      ) : (
                        <Spin />
                      )}
                    </div>
                  </Col>
                </Row>
              </Col>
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
    selectedStoreProduct: getSelectedProduct(state),
  };
};

export default connect(connectStateToProps)(AuthHoc(CreateProductPage));

const Selector = (props) => {
  const { options = [], value, onChange } = props;

  return (
    <Select
      value={value}
      placeholder="Select a option"
      allowClear
      onChange={onChange}>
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
