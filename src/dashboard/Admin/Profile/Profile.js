import React, { useContext } from "react";
import Breadcrum from "../../../common/breadCrum";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";

const Profile = () => {
  const accessMeData = useContext(PermissionContext)?.meData?.user;

  const profileData = accessMeData;

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
        <div className="flex justify-between mb-22p font-bold text-base text-colorLightBlack">
          Basic Information
        </div>
        <div className="border rounded-lg border-colorGreyLight">
          <div className="border border-x-0 border-t-0 border-colorLightGrey px-12p py-1 flex">
            <label className="text-sm text-colorDarkGrey basis-1/2 md:basis-[203px]">
              Name
            </label>
            <span className="text-sm text-colorLightBlack basis-1/2 lg:basis-auto text-right md:text-left">
              {profileData?.first_name + " " + profileData?.last_name}
            </span>
          </div>
          <div className="border border-x-0 border-t-0 border-colorLightGrey px-12p py-1 flex">
            <label className="text-sm text-colorDarkGrey basis-1/2 md:basis-[203px]">
              Email
            </label>
            <span className="text-sm text-colorLightBlack basis-1/2 lg:basis-auto text-right md:text-left">
              {profileData?.email}
            </span>
          </div>
          <div className="border border-x-0 border-t-0 border-colorLightGrey px-12p py-1 flex">
            <label className="text-sm text-colorDarkGrey basis-1/2 md:basis-[203px]">
              Mobile Number
            </label>
            <span className="text-sm text-colorLightBlack basis-1/2 lg:basis-auto text-right md:text-left">
              {profileData?.mobile}
            </span>
          </div>
          <div className="px-12p py-1 flex">
            <label className="text-sm text-colorDarkGrey basis-1/2 md:basis-[203px]">
              Roles & Permissions
            </label>
            <span className="text-sm text-colorLightBlack basis-1/2 lg:basis-auto text-right md:text-left">
              {profileData?.is_admin ? profileData?.admin_permission : "User"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
