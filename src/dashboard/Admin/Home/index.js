import React from "react";
import ActionCenterList from "../../../common/ActionCenterList";
import ActionCentreIcon from "../../../common/icons/ActionCentre";
import AnnouncementsBox from "./AnnouncementsBox";
import LearningCentre from "./LearningCentre";
import WhatNew from "./Whatnew";
import { AdminHomeBox } from "./styled";

const AdminHome = () => {
  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <AdminHomeBox>
        <div className="text-xl text-colorLightBlack font-bold mb-1">Home</div>
        <div className="rounded-[20px] p-12p lg:p-1 mb-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
          <div className="flex items-center text-left w-full text-colorLightBlack mb-1 pb-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight">
            <ActionCentreIcon className="flex-shrink-0 mr-5p" /> Pending Items
          </div>
          <ActionCenterList />{" "}
        </div>

        <div className="mb-1">
          <AnnouncementsBox />
        </div>
        <WhatNew />
        <LearningCentre />
      </AdminHomeBox>
    </div>
  );
};

export default AdminHome;
