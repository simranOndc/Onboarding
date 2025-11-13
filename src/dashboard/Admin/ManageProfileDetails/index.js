import React, { useEffect, useState } from "react";
import ProfileInfo from "./ProfileInfo";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import Tabs from "./Tabs";
import Breadcrum from "../../../common/breadCrum";
import BackIcon from "../../../common/icons/BackIcon";

function ManageProfileDetails({
  selectedUserParent,
  setCurrentPage,
  setViewPage,
}) {
  const [roleSpecificData, setRoleSpecificData] = useState([]);
  const [profileDetails, setProfileDetails] = useState({});
  let organisationId =
    selectedUserParent?.organisation_details?.organisation_id;

  useEffect(() => {
    if (organisationId) {
      getDetails();
    } else {
      setCurrentPage("");
    }
  }, [organisationId]); //orgNameUpdated

  const getDetails = async () => {
    let payload = {
      organisation_id: organisationId,
    };
    let res = await apiCallPost(URLS.ADMIN_PROFILE_HEADER_INFO, payload, true);
    if (res?.status === 200) {
      setProfileDetails(res?.data?.data);
    }
  };

  // fetching data for role specific informaton tab
  const getRoleSpecific = async () => {
    let payload = {
      organisation_id: organisationId,
    };
    let res = await apiCallPost(
      URLS.ADMIN_PROFILE_ROLE_SPECIFIC_INFO,
      payload,
      true
    );
    if (res?.status === 200) {
      setRoleSpecificData(res?.data?.data);
    }
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="font-bold text-xl text-colorLightBlack mb-1">
        <span
          className=" shrink-0 cursor-pointer mr-8p"
          onClick={() => {
            setViewPage("");
            setCurrentPage("");
          }}
        >
          <BackIcon />
        </span>
        View Profile Details
      </div>

      <ProfileInfo
        profileDetails={profileDetails} // state with initial value false
      />
      <Tabs
        selectedData={selectedUserParent}
        getRoleSpecific={getRoleSpecific} // function fetching data for role specific informaton tab
        roleSpecificData={roleSpecificData}
        profileDetails={profileDetails}
        getDetails={getDetails} //  data for role specific informaton tab
        setCurrentPage={setCurrentPage}
        setViewPage={setViewPage}
      />
    </div>
  );
}

export default ManageProfileDetails;
