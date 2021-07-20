import React from "react";
import { message, Upload, Modal } from "antd";
export function getBase64(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.readAsDataURL(file);
		reader.onload = () => resolve(reader.result);
		reader.onerror = (error) => reject(error);
	});
}

class PicturesWall extends React.Component {
	state = {
		previewVisible: false,
		previewImage: "",
		previewTitle: "",
		fileList: [],
	};

	handleCancel = () => this.setState({ previewVisible: false });

	handlePreview = async (file) => {
		if (!file.url && !file.preview) {
			file.preview = await getBase64(file.originFileObj);
		}

		this.setState({
			previewImage: file.url || file.preview,
			previewVisible: true,
			previewTitle: file.name || file.url.substring(file.url.lastIndexOf("/") + 1),
		});
	};

	handleChange = ({ fileList }) =>
		this.setState({ fileList }, () => {
			if (this.props.onChange) this.props.onChange(fileList);
		});

	beforeUpload = (file) => {
		if (file.type !== "image/png") {
			message.error(`${file.name} is not a png file`);
		}
		return file.type === "image/png" ? true : Upload.LIST_IGNORE;
	};

	render() {
		const { previewVisible, previewImage, fileList, previewTitle } = this.state;
		const uploadButton = (
			<div>
				<i class="fa fa-plus"></i>
				<div style={{ marginTop: 8 }}>Upload</div>
			</div>
		);
		return (
			<>
				<Upload response={false} listType="picture-card" fileList={fileList} onPreview={this.handlePreview} onChange={this.handleChange} beforeUpload={this.beforeUpload}>
					{fileList.length >= 8 ? null : uploadButton}
				</Upload>
				<Modal visible={previewVisible} title={previewTitle} footer={null} onCancel={this.handleCancel}>
					<img alt="example" style={{ width: "100%" }} src={previewImage} />
				</Modal>
			</>
		);
	}
}

export default PicturesWall;

/*
 beforeUpload: file => {
     
    },

*/
