import Head from "next/head";
import { Typography, Divider } from "antd";
import { Row, Col, Spin } from "antd";
import stripe from "~/contants/stripe";
const { Text } = Typography;

const Stripe = () => {
	return (
		<>
			<Head>
				<script src="https://js.stripe.com/v3/"></script>
			</Head>

			<>
				<Row className="stripediv" justify="center" align="middle" style={{ height: "100vh" }}>
					<Col style={{ textAlign: "center" }}>
						<Spin size="large" />
						<Divider />
						<Text strong>In Order to complete the signup proccess</Text>
						<Divider />
						<a href={`https://connect.stripe.com/express/oauth/authorize?redirect_uri=https://${window.location.hostname + "/" +stripe.redirectURl}&client_id=${stripe.stripePk}&state=${stripe.stripeState}`} class="stripe-connect slate">
							<span>Connect with</span>
						</a>
						<Divider />
						<Text strong>You will redirected back to app after the process is completed</Text>
					</Col>
				</Row>
			</>
		</>
	);
};

export default Stripe;
