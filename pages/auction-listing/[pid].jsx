import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';
import { notification } from 'antd';
import ContainerAuctionProductDetail from '~/components/layouts/ContainerAuctionProductDetail';
import AuctionListingRespository from '~/repositories/AuctionListingRespository';
import SkeletonProductDetail from '~/components/elements/skeltons/SkeltonProductDetail';
import ProductDetailFullwidth from '~/components/elements/detail/ProductDetailFullwidth';
import { appName, baseUrl } from '~/repositories/Repository';
import io from 'socket.io-client';
import ContainerDefault from '~/components/layouts/ContainerDefault';

const AuctionProductDefaultPage = () => {
  const router = useRouter();
  const userId = useSelector((store) => store.auth.user?.id);
  const { pid } = router.query;
  console.log(pid);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const socketIo = io(baseUrl);
  async function getProduct(pid) {
    setLoading(true);
    const responseData = await AuctionListingRespository.getAuctionProductsById(
      pid
    );
    const payload = responseData?.data?.auction;

    if (payload) {
      setProduct({
        ...payload.listing,
        seller: payload.seller,
        auctionDetails: { ...payload, listing: null },
      });
    }
  }

  useEffect(() => {
    if (pid)
      socketIo.emit('join auction room', {
        room: pid,
      });

    return () => {
      if (pid)
        socketIo.emit('leave auction room', {
          room: pid,
        });
    };
  }, [product]);

  useEffect(() => {
    setLoading(false);
  }, [product]);

  useEffect(() => {
    if (pid) getProduct(pid);
  }, [pid]);

  useEffect(() => {
    console.log('Joining room');
    socketIo.emit('join auction room', { room: pid });

    socketIo.on('new bid', (payload) => {
      console.log('new bid');
      console.log(payload);
    });

    return () => {
      socketIo.emit('leave auction room', {
        room: pid,
      });
      socketIo.off('new bid');
    };
  }, []);

  const placeBid = ({ bidAmount }) => {
    console.log('Placing new bid');
    let newBid = {
      bidAmount: bidAmount,
      jwt: localStorage.getItem(`${appName}_xAuthToken`),
    };
    socketIo.emit('new bid', {
      room: pid,
      bidInfo: newBid,
    });
  };

  socketIo.on('new bid', async (response) => {
    if (response.success) {
      const responseData = await AuctionListingRespository.getAuctionProductsById(
        pid
      );
      const payload = responseData?.data?.auction;

      if (payload) {
        setProduct({
          ...product,
          auctionDetails: { ...payload, listing: null },
        });
      }
      notification.info({
        message: 'New Bid',
        description: 'Some one placed a new bid',
      });
    }
  });
  // Views
  let productView;
  if (!loading) {
    if (product) {
      productView = (
        <ProductDetailFullwidth
          product={product}
          placeBid={placeBid}
          bidding={true}
        />
      );
    }
  } else {
    productView = <SkeletonProductDetail />;
  }
  return (
    <ContainerDefault title="Listings">
      <ContainerAuctionProductDetail
        title={product ? product.title : 'Loading...'}>
        <div className="ps-page--product">
          <div className="ps-container">
            <div className="ps-page__container">
              <div className="ps-page__left">{productView}</div>
            </div>
          </div>
        </div>
      </ContainerAuctionProductDetail>
    </ContainerDefault>
  );
};

export default AuctionProductDefaultPage;
