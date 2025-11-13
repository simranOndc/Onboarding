import React from "react";
import BackIcon from "../../../common/icons/BackIcon";

const ManageProfile = ({ setIsShowDetails }) => {
  return (
    <div className="flex pt-24p pb-1 justify-between">
      <div className="font-bold text-xl leading-30p text-colorLightBlack">
        <span
          onClick={() => setIsShowDetails(false)}
          className="cursor-pointer mr-6p"
        >
          <BackIcon />
        </span>
        ONDC Participant Details
      </div>
    </div>
  );
};

export default ManageProfile;
