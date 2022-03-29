import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Modal,
  notification,
  DatePicker,
  Checkbox,
  Button,
  Switch,
} from 'antd';
import { Form, Input } from 'antd';
import Title from '~/components/elements/basic/Title';
import { getAuctionProductListings } from '~/store/auction-listing/action';
import AuctionListingRespository from '~/repositories/AuctionListingRespository';
import Router from 'next/router';
import { baseUrl, s3baseURL } from '~/repositories/Repository';
import moment from 'moment';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';

const config = {
  rules: [{ required: true, message: 'Please select time!' }],
};

const NewAuctionModal = ({
  handleNewAuctionModal,
  newAuctionModalVisible,
  auctionListing,
  setAuctionListing,
  listing,
  isEdit,
}) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [disableBidStart, setDisableBidStart] = useState(false);

  const handleCancel = () => {
    if (isEdit) {
      setAuctionListing(null);
    }
    form.resetFields();
    handleNewAuctionModal(false);
  };

  const addToListing = async (values) => {
    let resp;

    if (!values.hasOwnProperty(startNow)) {
      values.startNow = false;
      alert(JSON.stringify(values));
    }
    try {
      if (isEdit) {
        resp = await AuctionListingRespository.editAuctionList(
          auctionListing._id,
          values
        );
      } else {
        resp = await AuctionListingRespository.createAuctionProduct({
          ...values,
          listingId: listing._id,
        });
      }
      if (resp.success) {
        notification.success({
          message: 'Success',
          description: resp.message,
        });
        handleNewAuctionModal(false);
        dispatch(getAuctionProductListings());

        Router.push('/auction-listing');
      } else {
        notification.error({
          message: 'Got Error',
          description: resp.message || resp.data?.message || resp,
        });
      }
    } catch (error) {
      notification.error({ message: 'Error', description: error });
    }
  };

  useEffect(() => {
    if (auctionListing) {
      const values = {
        startingBid: auctionListing.startingBid,
        bidStart:
          auctionListing?.startNow === false
            ? moment(auctionListing?.bidStart)
            : null,
        startNow: auctionListing?.startNow || false,
        bidEnd: moment(auctionListing.bidEnd),
      };
      form.setFieldsValue(values);
    }
  }, [auctionListing]);

  return (
    <Modal
      visible={newAuctionModalVisible}
      onCancel={handleCancel}
      width={500}
      footer={false}
      closeIcon={<CloseOutlined style={{ fontSize: '20px' }} />}
      maskClosable={false}>
      <div>
        <Form form={form} className="am--modalform" onFinish={addToListing}>
          <div className="" id="sign-in">
            <Title
              title="Bidding Mela"
              subtitle="Place Your Bid And Try Your LUCK!!"
            />
            {console.log(listing)}
            <div className="am--listingDetails">
              <div>
                <p>{auctionListing && `Auction id:${auctionListing?._id}`}</p>
                <p>{listing && `Listing id: ${listing?._id}`}</p>
                <p>{listing && `Listing Name: ${listing?.title}`}</p>
              </div>

              <div>
                {listing?.images?.length > 0 ? (
                  <img
                    width={70}
                    src={
                      (listing.images[0]?.startsWith &&
                      listing.images[0].startsWith('card')
                        ? s3baseURL
                        : baseUrl) + `/${listing.images[0]}`
                    }
                  />
                ) : (
                  <div
                    style={{
                      width: 50,
                      height: 75,
                      background: '#ccc',
                    }}></div>
                )}
              </div>
            </div>

            <div className="form-group dark">
              <Form.Item
                name="startingBid"
                label="Starting Bid"
                rules={[
                  {
                    required: true,
                    message: 'Please input the starting bid amount!',
                  },
                ]}>
                <Input
                  style={{ height: '32px' }}
                  type="number"
                  prefix="$"
                  placeholder="Auction starting price"
                />
              </Form.Item>
              <Form.Item
                name="startNow"
                label="Start Now"
                rules={[
                  {
                    required: disableBidStart,
                    message: 'Please select start now or add starting date',
                  },
                ]}>
                <Switch
                  className="am-startnow--button"
                  checkedChildren={<CheckOutlined />}
                  unCheckedChildren={<CloseOutlined />}
                  onChange={() => {
                    setDisableBidStart(!disableBidStart);
                  }}
                />
              </Form.Item>
              <Form.Item
                name="bidStart"
                label="Bid Start"
                className="am--fullwidth"
                rules={[
                  {
                    required: !disableBidStart,
                    message: 'Please select time!',
                  },
                ]}>
                <DatePicker
                  className="am--fullwidth"
                  disabled={disableBidStart}
                  showTime
                  format="YYYY-MM-DD HH:mm:ss"
                />
              </Form.Item>
              <Form.Item name="bidEnd" label="Bid End" {...config}>
                <DatePicker
                  className="am--fullwidth"
                  showTime
                  format="YYYY-MM-DD HH:mm:ss"
                />
              </Form.Item>
            </div>
            <div className="form-group submit">
              <button type="submit" className="ps-btn ps-btn--fullwidth">
                {isEdit ? 'Update this Auction' : 'Add to Auction'}
              </button>
            </div>
          </div>
        </Form>
      </div>
    </Modal>
  );
};

export default NewAuctionModal;
