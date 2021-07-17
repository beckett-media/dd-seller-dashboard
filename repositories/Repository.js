import axios from "axios";
const baseDomain = "http://3.139.34.166"; // API for products

const xAppToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcHBOYW1lIjoiRENHUyIsImlhdCI6MTYwNzg2NDcwMX0.F_3ZTAs_7MbboyzrNCkg0oOyV3yIacP81wee8LPTHJw`;

export const appName = "dilly";

export const customHeaders = {
	Accept: "application/json",
	"content-type": "application/json",
	"x-app-token": xAppToken,
};

export const baseUrl = `${baseDomain}`;

axios.interceptors.request.use(
	(config) => {
		const _xAuthToken = localStorage.getItem(`${appName}_xAuthToken`) || null;
		console.log("_xAuthToken: interceptors.request", _xAuthToken);
		if (_xAuthToken) config.headers["x-auth-token"] = _xAuthToken;
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

export default axios.create({
	baseUrl,
	headers: customHeaders,
});

export const serializeQuery = (query) => {
	return Object.keys(query)
		.map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(query[key])}`)
		.join("&");
};
