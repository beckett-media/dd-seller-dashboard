import Repository, { baseUrl } from "./Repository";

const routes = {
	getUserInfo: "/user/user-details",
	stripeCodeVerification: "/user/stripe-auth",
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

	async stripeVerification(code) {
		try {
			console.log("code: stripeVerification", code);
			const request = await Repository.post(`${baseUrl}${routes.stripeCodeVerification}`, { code });
			return request.data;
		} catch (error) {
			throw "Auth token invalid or expired";
		}
	}
}

export default new AuthenticationRepository();
