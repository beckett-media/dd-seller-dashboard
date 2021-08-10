import React, { Component } from "react";
import Link from "next/link";
import Router from "next/router";
import { login } from "../../../store/auth/action";

import { Col, Layout, Button, Form, Typography, Input, notification, Row } from "antd";
import { connect } from "react-redux";
import Title from "~/components/elements/basic/Title";

class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  static getDerivedStateFromProps(props) {
    if (props.isLoggedIn === true) {
      Router.push("/");
    }
    return false;
  }

  handleFeatureWillUpdate(e) {
    e.preventDefault();
    notification.open({
      message: "Opp! Something went wrong.",
      description: "This feature has been updated later!",
      duration: 500,
    });
  }

  handleLoginSubmit = (values) => {
    console.log("values: ", values);
    this.props.dispatch(login(values));
    Router.push("/products");
  };

  render() {
    return (
      <React.Fragment>
        <Layout style={{ height: "100vh", backgroundColor: "#fff" }}>
          <Layout.Content>
            <Row justify="center" align="middle" style={{ height: "100%", padding: 10 }}>
              <Form onFinish={this.handleLoginSubmit}>
                <Col align="center" justify="left">
                  <Row gutter={[8, 8]} className="auth-container">
                    <Col xs={24} className="text-left my-5">
                      <a className="ps-logo" href="#">
                        <img style={{ width: 150 }} src="/img/logo.png" alt="" />
                      </a>
                    </Col>
                    <Col xs={24}>
                      <Col align="middle" justify="left" className="mb-5">
                        <Title title="Welcome back" subtitle="Login to your Due Dilly account" />
                      </Col>
                    </Col>
                    <Col xs={24} className="text-left">
                      <label className="text-left">Email</label>

                      <Form.Item
                        name="email"
                        rules={[
                          {
                            required: true,
                            message: "Please input your email!",
                          },
                        ]}
                      >
                        <Input className="form-control" type="text" placeholder="Email address" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} className="text-left">
                      <label className="text-left">Password</label>

                      <Form.Item
                        name="password"
                        rules={[
                          {
                            required: true,
                            message: "Please input your password!",
                          },
                        ]}
                      >
                        <Input className="form-control" type="password" placeholder="Enter your secure password" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} className="text-right mt-0 mb-4">
                      <div>
                        <Link href="/account/forgotpassword">
                          <a>Forgot password?</a>
                        </Link>
                      </div>
                    </Col>
                    <Col xs={24} align="middle" justify="center">
                      <Button className="full" htmlType="submit" type="primary">
                        Sign In
                      </Button>
                    </Col>
                    <Col xs={24}>
                      <Row align="middle" justify="center">
                        <Typography style={{ marginRight: 5 }}>Dont't have an account? </Typography>
                        <Link href="/account/register">
                          <a>Sign Up</a>
                        </Link>
                      </Row>
                    </Col>
                  </Row>
                </Col>
              </Form>
            </Row>
          </Layout.Content>
        </Layout>
      </React.Fragment>
    );

    return (
      <div className="ps-my-account">
        <div className="container">
          <Form className="ps-form--account" onFinish={this.handleLoginSubmit}>
            <ul className="ps-tab-list">
              <li className="active">
                <Link href="/account/login">
                  <a>Login</a>
                </Link>
              </li>
              <li>
                <Link href="/account/register">
                  <a>Register</a>
                </Link>
              </li>
            </ul>
            <div className="ps-tab active" id="sign-in">
              <div className="ps-form__content">
                <h5>Log In Your Account</h5>
                <div className="form-group">
                  <Form.Item
                    name="email"
                    rules={[
                      {
                        required: true,
                        message: "Please input your email!",
                      },
                    ]}
                  >
                    <Input className="form-control" type="text" placeholder="Username or email address" />
                  </Form.Item>
                </div>
                <div className="form-group form-forgot">
                  <Form.Item
                    name="password"
                    rules={[
                      {
                        required: true,
                        message: "Please input your password!",
                      },
                    ]}
                  >
                    <Input className="form-control" type="password" placeholder="Password..." />
                  </Form.Item>
                </div>
                <div className="form-group">
                  <div className="ps-checkbox">
                    <input className="form-control" type="checkbox" id="remember-me" name="remember-me" />
                    <label htmlFor="remember-me">Rememeber me</label>
                  </div>
                </div>
                <div className="form-group submit">
                  <button type="submit" className="ps-btn ps-btn--fullwidth">
                    Login
                  </button>
                </div>
              </div>
              <div className="ps-form__footer">
                <p>Connect with:</p>
                <ul className="ps-list--social">
                  <li>
                    <a className="facebook" href="#" onClick={(e) => this.handleFeatureWillUpdate(e)}>
                      <i className="fa fa-facebook"></i>
                    </a>
                  </li>
                  <li>
                    <a className="google" href="#" onClick={(e) => this.handleFeatureWillUpdate(e)}>
                      <i className="fa fa-google-plus"></i>
                    </a>
                  </li>
                  <li>
                    <a className="twitter" href="#" onClick={(e) => this.handleFeatureWillUpdate(e)}>
                      <i className="fa fa-twitter"></i>
                    </a>
                  </li>
                  <li>
                    <a className="instagram" href="#" onClick={(e) => this.handleFeatureWillUpdate(e)}>
                      <i className="fa fa-instagram"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Form>
        </div>
      </div>
    );
  }
}
const mapStateToProps = (state) => {
  return state.auth;
};
export default connect(mapStateToProps)(Login);
