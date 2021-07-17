import Link from "next/link";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { isUserAuthenticated, getUserInfo } from "~/store/auth/selectors";
import { getUserDetails } from "~/store/userInfo/action";
import { getUserInfoLoading } from "~/store/userInfo/selectors";

const Wrapper = (WrappedComponent) => {
	return (props) => {
		const [isAuthenticated, loading] = checkUserAuthentication();

		if (loading) return <div>...loading</div>;
		if (isAuthenticated && !loading) return <WrappedComponent {...props} />;
		else
			return (
				<>
					<Link href="/account/login">go to login</Link>
				</>
			);
	};
};

export default Wrapper;

const checkUserAuthentication = () => {
	const dispatch = useDispatch();
	React.useEffect(() => {
		dispatch(getUserDetails());
	}, []);
	const isAuthenticated = useSelector(isUserAuthenticated);
	const userInfoLoading = useSelector(getUserInfoLoading);
	return [isAuthenticated, userInfoLoading];
};
