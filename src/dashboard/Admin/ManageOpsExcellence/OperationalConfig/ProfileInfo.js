import React from "react";
import DefaultImage from "../../../../common/icons/DefaultImage";
import { getStagingColor } from "../../../../utils/common";

const ProfileInfo = ({ profileDetails }) => {
  return (
    <div className="mb-1 rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite md:flex items-start justify-between md:gap-1">
      <div className="block xs:flex md:flex basis-8/12 gap-2 align-baseline">
        <div className="mb-1 xs:mb-0 w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] relative rounded-full flex flex-shrink-0">
          {profileDetails?.organisation_profile_picture_url ? (
            <div className="w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] rounded-[50%] shadow-[0_0px_0px_1px_rgba(0,0,0,0.05)]">
              <img
                className="w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] rounded-full flex-shrink-0 object-cover"
                src={profileDetails?.organisation_profile_picture_url}
                alt=""
              />
            </div>
          ) : (
            <div className="w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] rounded-[50%] ">
              <DefaultImage />
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-middle">
          <div className="mb-8p w-full font-bold text-base">
            {profileDetails?.name}
          </div>
          <div className="mb-8p text-sm md:text-base w-full text-colorDarkGrey">
            <span className="inline-flex w-[165px] mr-4p">ID: </span>
            <span className="font-bold text-colorLightBlack">
              {profileDetails?.organisation_id}
            </span>
          </div>
          <div className="mb-8p text-sm md:text-base w-full text-colorDarkGrey">
            <span className="inline-flex w-[165px] mr-4p">
              Network Status:{" "}
            </span>
            <span className={getStagingColor(profileDetails?.network_status)}>
              {profileDetails?.network_status}
            </span>
          </div>
          <div className="mb-8p text-sm md:text-base w-full text-colorDarkGrey">
            <span className="inline-flex w-[165px] mr-4p">
              Active Configurations:{" "}
            </span>
            <span className="text-base">{profileDetails?.configuration}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfo;
