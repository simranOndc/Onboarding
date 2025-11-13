import React, { useEffect, useState } from "react";
import GetStreakColor from "../../../../../common/StreakColor";
import DefaultImage from "../../../../../common/icons/DefaultImage";
import { apiCallPost } from "../../../../../utils/api";
import { getStagingColor } from "../../../../../utils/common";
import { URLS } from "../../../../../utils/endpoints";
import { tailwindClass } from "./tailwindClasses";

const ProfileInfo = ({ organisation_id, setOrganisationName }) => {
  const [profileDetails, setProfileDetails] = useState({});

  useEffect(() => {
    if (organisation_id) {
      getProfileData();
    }
  }, [organisation_id]);

  const getProfileData = async () => {
    const data = await apiCallPost(
      URLS.ADMIN_NO_HEADER,
      { organisation_id: organisation_id },
      true
    );
    if (data.status === 200 && data.data.data) {
      setProfileDetails(data.data.data);
      setOrganisationName(data?.data?.data?.name);
    }
  };

  return (
    <div className={tailwindClass.profile_box}>
      <div className={tailwindClass.profile_inner_half}>
        <div className={tailwindClass.profile_img}>
          {profileDetails?.organisation_profile_picture_url ? (
            <div className={tailwindClass.profile_img_circle}>
              <img
                className={tailwindClass.profile_img_src}
                src={profileDetails?.organisation_profile_picture_url}
                alt=""
              />
            </div>
          ) : (
            <div className={tailwindClass.profile_img_default}>
              <DefaultImage />
            </div>
          )}
        </div>
        <div className={tailwindClass.profile_text_1}>
          <div className={tailwindClass.profile_text_head}>
            {profileDetails?.name}
          </div>
          <div className={tailwindClass.profile_text_2}>
            <span className={tailwindClass.profile_text_3}>
              Organization ID:{" "}
            </span>
            <span className={tailwindClass.profile_text_4}>
              {profileDetails?.organisation_id}
            </span>
          </div>
          <div className={tailwindClass.profile_text_2}>
            <span className={tailwindClass.profile_text_3}>
              Network Status:{" "}
            </span>
            <span className={getStagingColor(profileDetails?.network_status)}>
              {profileDetails?.network_status || "network_status"}
            </span>
          </div>
          <div className={tailwindClass.profile_text_2}>
            <span className={tailwindClass.profile_text_3}>
              Active Configuration:{" "}
            </span>
            <span className="text-base">{profileDetails?.configuration}</span>
          </div>
        </div>
      </div>
      <div className={tailwindClass.profile_inner_half_2}>
        <div className={tailwindClass.profile_text_5}>
          <div className={tailwindClass.profile_text_6}>
            Network Observability:
            <div className={tailwindClass.profile_text_7}>
              {GetStreakColor(
                profileDetails?.network_observability_color,
                true,
                profileDetails?.network_observability
              )}
            </div>
          </div>
          <div className={tailwindClass.profile_text_6}>
            Operational Activity:
            <div className={tailwindClass.profile_text_7}>
              {profileDetails?.operational_activity}
            </div>
          </div>
          <div className={tailwindClass.profile_text_6}>
            Tickets:
            <div className={tailwindClass.profile_text_7}>
              {profileDetails?.tickets}
            </div>
          </div>
          <div className={tailwindClass.profile_text_6}>
            Messages:
            <div className={tailwindClass.profile_text_7}>
              {profileDetails?.messages}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfo;
