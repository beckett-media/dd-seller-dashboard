import React from "react";
import { marketplaceURL } from "~/repositories/Repository";

const CrossDomainIFrame = () => {
  return <iframe height="0" src={marketplaceURL + "/cross-login"}></iframe>;
};

export default CrossDomainIFrame;
