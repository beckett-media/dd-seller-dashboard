import Repository, { baseUrl, getError } from "./Repository";
import axios from "axios";

const routes = {
  profilePic: "/aws-s3/profile-picture",
};

class AuthenticationRepository {
  async getProfilePicPreSignedURL(fileType, fileName, fileExtension) {
    try {
      const res = await Repository.post(`${baseUrl}${routes.profilePic}`, {
        fileType,
        fileName,
        fileExtension,
      });
      if (res.data?.data) return res.data.data;
      return null;
    } catch (error) {
      throw getError(error);
    }
  }

  async pushProfilePicToS3(signedRequest, file, options) {
    try {
      const formData = new FormData();

      // Object.entries({ file }).forEach(([key, value]) => {
      //   formData.append(key, value);
      // });
      const res = await axios.put(signedRequest, file, options);
      res;
    } catch (error) {
      throw getError(error);
    }
  }
}

export default new AuthenticationRepository();
