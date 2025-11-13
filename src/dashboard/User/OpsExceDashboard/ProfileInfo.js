import React from "react";
import { Link } from "react-router-dom";
import { getCookie } from "../../../common/CookieUtil";
import GetStreakColor from "../../../common/StreakColor";
import ArrowRightAngle from "../../../common/icons/ArrowRightAngle";
import DefaultImage from "../../../common/icons/DefaultImage";
import { getStagingColor } from "../../../utils/common";
import { tailwindClass } from "./tailwindClasses";

const ProfileInfo = ({ profileData }) => {
  const ticket_URL = process.env.REACT_APP_TICKET_BASE_URL;
  return (
    <div className={tailwindClass.profile_box}>
      <div className={tailwindClass.profile_inner_half}>
        <div className={tailwindClass.profile_img}>
          {profileData?.organisation_profile_picture_url ? (
            <div className={tailwindClass.profile_img_circle}>
              <img
                className={tailwindClass.profile_img_src}
                src={profileData?.organisation_profile_picture_url}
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
            {profileData?.name}
          </div>
          <div className={tailwindClass.profile_text_2}>
            <span className={tailwindClass.profile_text_3}>
              Organization ID:{" "}
            </span>
            <span className={tailwindClass.profile_text_4}>
              {profileData?.organisation_id}
            </span>
          </div>
          <div className={tailwindClass.profile_text_2}>
            <span className={tailwindClass.profile_text_3}>
              Network Status:{" "}
            </span>
            <span className={getStagingColor(profileData?.network_status)}>
              {profileData?.network_status || "network_status"}
            </span>
          </div>
          <div className={tailwindClass.profile_text_2}>
            <span className={tailwindClass.profile_text_3}>
              Active Configuration:{" "}
            </span>
            <span className="text-base">
              {profileData?.configuration || "0"}
            </span>
          </div>
        </div>
      </div>
      <div className={tailwindClass.profile_inner_half_2}>
        <div className={tailwindClass.profile_text_5}>
          <div className={tailwindClass.profile_text_6}>
            <div className=" min-w-[150px]  mr-10p">Network Observability:</div>
            <div className={tailwindClass.profile_text_7}>
              {GetStreakColor(
                profileData?.network_observability_color,
                true,
                profileData?.network_observability
              )}
            </div>
          </div>
          <div className={tailwindClass.profile_text_6}>
            <div className=" min-w-[150px]  mr-10p">
              Operational Activities:
            </div>
            <div className={tailwindClass.profile_text_7}>
              {profileData?.operational_activity || "0"}
            </div>
          </div>
          <div
            className={
              tailwindClass.profile_text_6 + tailwindClass.profile_text_arrow
            }
          >
            <div className=" min-w-[150px]  mr-10p">Tickets:</div>
            <div className={tailwindClass.profile_text_7}>
              {profileData?.tickets || "0"}
            </div>
            <Link
              to={`${ticket_URL}/en/member/login?token=${getCookie(
                "uv_desk_token"
              )}`}
              target="_blank"
              className={tailwindClass.profile_text_arrow_icon}
            >
              <ArrowRightAngle />
            </Link>
          </div>
          <div
            className={
              tailwindClass.profile_text_6 + tailwindClass.profile_text_arrow
            }
          >
            <div className=" min-w-[150px] mr-10p">Messages:</div>
            <div className={tailwindClass.profile_text_7}>
              {profileData?.messages || "0"}
            </div>
            <Link
              to="/message?type=Action%20Required"
              className={tailwindClass.profile_text_arrow_icon}
            >
              <ArrowRightAngle className=" " />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfo;
