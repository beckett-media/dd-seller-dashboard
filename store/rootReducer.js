import { combineReducers } from "redux";

import auth from "./auth/reducer";
import app from "./app/reducer";
import userInfo from "./userInfo/reducer";

export default combineReducers({
	auth,
	app,
	userInfo,
});
