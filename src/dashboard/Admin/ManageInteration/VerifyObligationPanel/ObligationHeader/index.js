import React from "react";

import { Link, useLocation } from "react-router-dom";
import Breadcrum from "../../../../../common/breadCrum";
import BackIcon from "../../../../../common/icons/BackIcon";

const ObligationHeader = () => {
  const location = useLocation();
  return (
    <div>
      <Breadcrum />
      <div className="flex pt-2p pb-1 justify-between">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          {location?.pathname == "/admin/verify-requirement-panel" && (
            <Link className="mr-1" to="/admin/verify-requirement">
              <BackIcon />
            </Link>
          )}
          {"Verify Integration"}
        </div>
      </div>
    </div>
  );
};

export default ObligationHeader;
