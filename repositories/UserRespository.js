import Repository, { baseUrl } from "./Repository";

const routes = {
	getUserInfo: "/user/user-details",
};

class AuthenticationRepository {
	async getUserInfo() {
		try {
			const request = await Repository.get(`${baseUrl}${routes.getUserInfo}`);
			return request.data.data;
		} catch (error) {
			throw error;
		}
	}
}

export default new AuthenticationRepository();
