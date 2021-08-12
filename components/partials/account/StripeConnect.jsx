import Head from "next/head";
import { Modal, Button, Row, Col, Typography, Spin, Divider } from "antd";
import { useEffect, useState } from "react";
import { getUserStripeId } from "~/store/auth/selectors";
import { useSelector } from "react-redux";
const { default: stripe } = require("~/contants/stripe");
const { Text } = Typography;

const StripeConnect = (props) => {
	const { visible, onOk, onCancel } = props;
	return (
		<Modal
			title="Strip Connect"
			visible={visible}
			onOk={onOk}
			onCancel={onCancel}
			footer={[
				<Button key="back" type="primary" onClick={onCancel} style={{ marginRight: 15 }}>
					Cancel
				</Button>,
				<a href={`https://connect.stripe.com/express/oauth/authorize?redirect_uri=${stripe.redirectURl}&client_id=${stripe.stripePk}&state=${stripe.stripeState}`} class="stripe-connect slate">
					<span>Connect with</span>
				</a>,
			]}
		>
			<>
				<Head>
					<script src="https://js.stripe.com/v3/"></script>
				</Head>

				<>
					<Row className="stripediv" justify="center" align="middle">
						<Col style={{ textAlign: "center" }}>
							<Spin size="large" />
							<Divider />
							{/* <Text strong>In Order to complete the signup proccess</Text> */}
							<Text strong>In Order to create a new product complete stripe connect process</Text>

							{/* <a href={`https://connect.stripe.com/express/oauth/authorize?redirect_uri=${stripe.redirectURl}&client_id=${stripe.stripePk}&state=${stripe.stripeState}`} class="stripe-connect slate">
                        <span>Connect with</span>
                    </a> */}
							<Divider />
							{/* <Text strong>You will redirected back to app after the process is completed</Text> */}
							<Text strong>You will redirected back to app after the process is completed</Text>
						</Col>
					</Row>
				</>
			</>
		</Modal>
	);
};

export default StripeConnect;

export const StripeConnectWrapper = ({ checkRef }) => {
	const [isStripeModalVisible, setisStripeModalVisible] = useState(false);
	const stripeId = useSelector(getUserStripeId);

	useEffect(() => {
		checkRef.current = check;
		check();
	}, [stripeId]);

	const check = (callback) => {
		if (!stripeId) return toggleModalValue();
		if (callback) callback();
	};

	const toggleModalValue = () => {
		setisStripeModalVisible((prev) => !prev);
	};

	return isStripeModalVisible ? <StripeConnect visible={isStripeModalVisible} onOk={toggleModalValue} onCancel={toggleModalValue} /> : <></>;
};
