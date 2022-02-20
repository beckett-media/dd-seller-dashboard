import Repository, { baseUrl, getError } from './Repository';

const routes = {
  auctionBase: '/auction',
};

class AuctionListingRespository {
  async sellerAuctionList({ page = 1, perPage = 10 }) {
    try {
      const url = `${baseUrl}${routes.auctionBase}/${perPage}/${page}`;
      const request = await Repository.get(url);
      return request.data;
    } catch (error) {
      throw getError(error);
    }
  }

  async editAuctionList(auctionId, auctionListing) {
    try {
      const request = await Repository.put(
        `${baseUrl}${routes.auctionBase}/${auctionId}`,
        auctionListing
      );
      return request.data;
    } catch (error) {
      return getError(error);
    }
  }

  async createAuctionProduct(auctionValues) {
    try {
      const request = await Repository.post(
        `${baseUrl}${routes.auctionBase}`,
        auctionValues
      );
      return request.data;
    } catch (error) {
      throw getError(error);
    }
  }
  async deleteAuction(auctionId) {
    try {
      const request = await Repository.delete(
        `${baseUrl}${routes.auctionBase}/${auctionId}`
      );
      return request.data;
    } catch (error) {
      throw getError(error);
    }
  }

  async getAuctionProductsById(payload) {
    const reponse = await Repository.get(
      `${baseUrl}/auction/detailed/${payload}`
    )
      .then((response) => {
        return response.data;
      })
      .catch((error) => ({ error: JSON.stringify(error) }));
    return reponse;
  }
}

export default new AuctionListingRespository();
