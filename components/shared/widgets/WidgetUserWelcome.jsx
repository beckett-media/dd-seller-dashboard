import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { baseUrl } from "~/repositories/Repository";
import { logOut } from "~/store/auth/action";
import { getUserInfo } from "~/store/auth/selectors";
import { Avatar } from "antd";

const WidgetUserWelcome = () => {
	const [loading, setLoading] = React.useState(null);
	const dispatch = useDispatch();
	const userInfo = useSelector(getUserInfo);

	React.useEffect(() => {
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
		}, 1000);
	}, [userInfo]);

	const logout = () => dispatch(logOut());

	const photo = userInfo?.profilePicture && `${baseUrl}/${userInfo.profilePicture}`;

	const name = userInfo?.fullName || userInfo?.username || "";
	console.log("name: ", name);

	return (
		<div className="ps-block--user-wellcome">
			<div className="ps-block__left">
				{loading ? null : userInfo?.profilePicture ? (
					<Avatar size="large" src={photo} alt=""></Avatar>
				) : (
					<Avatar size="large" alt="">
						{((name || "").charAt(0) || "").toUpperCase()}
					</Avatar>
				)}
			</div>
			<div className="ps-block__right">
				<p>
					Hello,<a href="#">{name}</a>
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
