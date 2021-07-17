import React from "react";
import { useDispatch } from "react-redux";
import { logOut } from "~/store/auth/action";

const WidgetUserWelcome = () => {
	const dispatch = useDispatch();

	const logout = () => dispatch(logOut());

	return (
		<div className="ps-block--user-wellcome">
			<div className="ps-block__left">
				<img src="/img/user/admin.jpg" alt="" />
			</div>
			<div className="ps-block__right">
				<p>
					Hello,<a href="#">Soho Store</a>
				</p>
			</div>
			<div className="ps-block__action">
				<a onClick={logout}>
					<i className="icon-exit"></i>
				</a>
			</div>
		</div>
	);
};

export default WidgetUserWelcome;
