import React from "react";
import { useNavigate } from "react-router-dom";
import BackIcon from "../../../common/icons/BackIcon";

const Heading = () => {
  const navigate = useNavigate();

  return (
    <div className="flex pt-24p pb-1 justify-between">
      <div className="font-bold text-xl leading-30p text-colorLightBlack flex items-center justify-center gap-x-12p">
        <span onClick={() => navigate(-1)} className="cursor-pointer">
          <BackIcon />
        </span>
        Manage NP Client
      </div>
    </div>
  );
};

export default Heading;
