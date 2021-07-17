import Repository, { baseUrl } from "./Repository";

const routes = {
	create: "/listing/create",
	list: "/listing",
	uploadImages: "/listing/update-lsiting-images",
};

class ProductRespository {
	async productList({ page = 1, perPage = 10 }, payload) {
		const url = `${baseUrl}${routes.list}/${perPage}/${page}`;
		const request = await Repository.get(url);
		return request.data;
	}
	async createProduct(product) {
		const request = await Repository.post(`${baseUrl}${routes.create}`, product);
		return request.data;
	}
	async addImagesToProduct(productId, images) {
		const url = `${baseUrl}${routes.uploadImages}/${productId}`;
		const formData = new FormData();

		for (const image of images) {
			formData.append("images", image.originFileObj);
		}

		const request = await Repository.post(url, formData);

		return request.data;
	}
}

export default new ProductRespository();
