import React, { useEffect, useState } from "react";
import DefaultImage from "../../../common/icons/DefaultImage";
import ViewRoles from "../../../common/popups/ViewRoles";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const ProfileInfo = ({ orgNameUpdated, entityId }) => {
  const [viewRoles, setViewRoles] = useState(false);
  const [profileDetails, setProfileDetails] = useState({});

  useEffect(() => {
    getDetails();
  }, [orgNameUpdated]);

  const getDetails = async () => {
    const payload = {
      organisation_id: entityId || "",
    };
    let res = await apiCallPost(URLS.GET_HEADER_INFO, payload, true);
    if (res?.status === 200) {
      setProfileDetails(res?.data?.data);
    }
  };

  const setChildToParentValue = (value) => {
    setViewRoles(value);
  };

  const handleViewRoles = () => {
    setViewRoles(!viewRoles);
    if (!viewRoles) {
      document.body.classList.add("overflow-hidden");
    }
  };

  return (
    <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite md:flex items-start justify-between md:gap-1">
      <div className="block xs:flex md:flex basis-6/12 gap-2 align-baseline">
        <div className="mb-1 xs:mb-0 w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] relative rounded-full flex flex-shrink-0">
          {profileDetails?.organisation?.organisation_profile_picture_url ? (
            <div className="w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] rounded-[50%] shadow-[0_0px_0px_1px_rgba(0,0,0,0.05)]">
              <img
                className="w-[90px] h-[90px] lg:w-[128px] lg:h-[128px] rounded-full flex-shrink-0 object-cover"
                src={
                  profileDetails?.organisation?.organisation_profile_picture_url
                }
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
          <div className="mb-8p basis-full font-bold text-base">
            {profileDetails?.organisation?.name ? (
              <div className="flex items-center">
                <span className="font-bold text-lg md:text-xl text-colorLightBlack overflow-ellipsis overflow-hidden sm:max-w-[170px] lg:max-w-[250px] xl:max-w-[350px]">
                  {profileDetails?.organisation?.name}
                </span>
              </div>
            ) : null}
          </div>
          <div className="mb-8p text-sm md:text-base basis-full text-colorDarkGrey">
            <span className="inline-flex w-[140px] mr-8p">
              Organization ID:
            </span>
            <span className="font-bold text-colorLightBlack">
              {profileDetails?.organisation?.organisation_id}
            </span>
          </div>
          <div className="mb-8p text-sm md:text-base basis-full text-colorDarkGrey">
            <span className="inline-flex w-[140px] mr-8p">Network Status:</span>
            <span
              className={getStagingColor(
                profileDetails?.organisation?.network_status
              )}
            >
              {profileDetails?.organisation?.network_status}
            </span>
          </div>
          <div className="mb-8p text-sm md:text-base basis-full text-colorDarkGrey">
            <span className="inline-flex w-[140px] mr-8p">
              Active Configurations:
            </span>
            <span>{profileDetails?.organisation?.configuration_count}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap basis-6/12 mt-[18px] sm:m-0">
        <div className="flex justify-between bg-colorDarkBlue/[6%] w-full py-[7px] gap-8p rounded px-12p items-center">
          {viewRoles && (
            <span className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></span>
          )}
          <div className="text-colorGrey font-bold text-sm relative">
            Subscribed Roles{" "}
            <span
              className="text-colorDarkBlue font-bold text-sm cursor-pointer block sm:inline-flex"
              onClick={handleViewRoles}
            >
              View All Roles
            </span>
            {viewRoles && (
              <ViewRoles
                setChildToParentValue={setChildToParentValue}
                viewRoles={viewRoles}
                roles={profileDetails?.selected_roles}
              />
            )}
          </div>
        </div>
        <div className="w-full overflow-auto max-h-[123px]">
          {profileDetails?.selected_roles?.map((item, index) => (
            <div
              key={index}
              className="w-full py-10p px-12p text-sm font-normal leading-20p flex justify-between text-colorDarkGrey border border-solid border-colorLightGreyDFDFDF border-x-0 border-t-0"
            >
              {item.role_name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileInfo;
