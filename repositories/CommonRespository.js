import Repository, { baseUrl } from "./Repository";

const routes = {
	products: "/public-products",
	grades: "/public-grade",
};

class CommonRespository {
	async gePublicGradesAndProducts() {
		const productRequest = await Repository.get(`${baseUrl}${routes.products}`);
		const gradeRequest = await Repository.get(`${baseUrl}${routes.grades}`);
		return {
			products: productRequest?.data?.data?.products || [],
			grades: gradeRequest?.data?.data?.grades || [],
		};
	}
}

export default new CommonRespository();
