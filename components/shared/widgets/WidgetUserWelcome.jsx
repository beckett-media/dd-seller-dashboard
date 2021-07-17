import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { baseUrl } from "~/repositories/Repository";
import { logOut } from "~/store/auth/action";
import { getUserInfo } from "~/store/auth/selectors";
import { Avatar } from "antd";

const WidgetUserWelcome = () => {
	const dispatch = useDispatch();
	const userInfo = useSelector(getUserInfo);

	const logout = () => dispatch(logOut());

	const photo = userInfo?.profilePicture ? `${baseUrl}/${userInfo.profilePicture}` : "/img/user/admin.jpg";

	return (
		<div className="ps-block--user-wellcome">
			<div className="ps-block__left">
				<Avatar size="large" src={photo} alt="" />
			</div>
			<div className="ps-block__right">
				<p>
					Hello,<a href="#">{userInfo?.username || ""}</a>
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
