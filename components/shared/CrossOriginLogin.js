import { useDispatch } from "react-redux";
import React, { useEffect } from "react";
import { login, logOut } from "~/store/auth/action";
import { marketplaceURL, marketplaceDomain } from "~/repositories/Repository";

const CrossOriginLogin = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    document.domain = marketplaceDomain;
    window.addEventListener(
      "message",
      (event) => {
        if (event.origin.startsWith(marketplaceURL)) {
          var payload = JSON.parse(event.data);

          if (payload.action === "login") dispatch(login({ tokens: payload.tokens }));
          if (payload.action === "logout") dispatch(logOut());
        } else {
          return;
        }
      },
      []
    );
  });

  return null;
};

export default CrossOriginLogin;
