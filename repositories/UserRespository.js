import Repository, { baseUrl, getError } from "./Repository";

const routes = {
  getUserInfo: "/user/user-details",
  stripeCodeVerification: "/user/stripe-auth",
  updateUserName: "/user/add-update-username",
  profileUpdate: "/user/v1/add-update-profile-picture",
};

class AuthenticationRepository {
  async getUserInfo() {
    try {
      const request = await Repository.get(`${baseUrl}${routes.getUserInfo}`);
      return request.data.data;
    } catch (error) {
      getError(error);
    }
  }

  async stripeVerification(code) {
    try {
      const request = await Repository.post(
        `${baseUrl}${routes.stripeCodeVerification}`,
        { code }
      );
      return request.data;
    } catch (error) {
      throw getError(error);
    }
  }
  async updateUserName(username) {
    try {
      const request = await Repository.post(
        `${baseUrl}${routes.updateUserName}`,
        { username }
      );
      return request.data;
    } catch (error) {
      throw getError(error);
    }
  }
  async updateProfilePhoto(imageUrl) {
    try {
      const request = await Repository.post(
        `${baseUrl}${routes.profileUpdate}`,
        { imageUrl }
      );
      return request.data;
    } catch (error) {
      throw getError(error);
    }
  }
}

export default new AuthenticationRepository();
