import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Modal, notification, DatePicker, Checkbox, Button } from 'antd';
import { Form, Input } from 'antd';
import Title from '~/components/elements/basic/Title';
import { getAuctionProductListings } from '~/store/auction-listing/action';
import AuctionListingRespository from '~/repositories/AuctionListingRespository';
import Router from 'next/router';
import moment from 'moment';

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

  const handleCancel = () => {
    if (isEdit) {
      setAuctionListing(null);
    }
    form.resetFields();
    handleNewAuctionModal(false);
  };

  const addToListing = async (values) => {
    let resp;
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
        bidStart: moment(auctionListing.bidStart),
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
      maskClosable={false}>
      <div>
        <Form form={form} className="ps-form--account" onFinish={addToListing}>
          <div className="ps-tab active" id="sign-in">
            <Title
              title="Bidding Mela"
              subtitle="Place Your Bid And Try Your LUCK!!"
            />
            {auctionListing && `Auction id: ${auctionListing?._id}`}
            <br />
            {listing && `Listing id: ${listing?._id}`}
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
                  type="number"
                  prefix="$"
                  placeholder="Auction starting price"
                />
              </Form.Item>
              <Form.Item name="bidStart" label="Bid Start" {...config}>
                <DatePicker showTime format="YYYY-MM-DD HH:mm:ss" />
              </Form.Item>
              <Form.Item name="bidEnd" label="Bid End" {...config}>
                <DatePicker showTime format="YYYY-MM-DD HH:mm:ss" />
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
