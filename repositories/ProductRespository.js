import Repository, { baseUrl } from "./Repository";

const routes = {
	create: "/listing/create",
};

class ProductRespository {
	async createProduct(product) {
		const request = await Repository.post(`${baseUrl}${routes.create}`, product);
		return request.data;
	}
	async addImageToProduct(productId, images) {}
}

export default new ProductRespository();
