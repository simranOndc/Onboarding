import React, { useEffect, useState } from "react";

import NetworkObservabilityListing from "./NetworkObservabilityListing";
import { Link } from "react-router-dom";
import OperationalActivityListing from "./OperationalActivityListing";
import ProfileInfo from "./ProfileInfo";

import { tailwindClass } from "./tailwindClasses";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import moment from "moment";

const OpsExceDashboard = () => {
  const [profileData, setProfileData] = useState({});

  useEffect(() => {
    getDetails();
  }, []);

  const getDetails = async () => {
    let res = await apiCallPost(URLS.NP_OPERATIONAL_HEADER, {}, true);
    if (res?.status === 200) {
      setProfileData(res?.data?.data);
    }
  };

  return (
    <div className={tailwindClass.contentBody}>
      <div className="container">
        <div className={tailwindClass.innerBox}>
          <div className={tailwindClass.innerBox_title}>
            Operational Excellence Dashboard
          </div>
          <div className={tailwindClass.innerBox_date}>
            {profileData.current_date
              ? moment(profileData.current_date).format("DD/MM/YYYY, H:mm")
              : ""}
          </div>
        </div>

        <ProfileInfo profileData={profileData} />

        <div className={tailwindClass.nobox}>
          <div className={tailwindClass.nobox_1}>
            <div className={tailwindClass.nobox_head}>
              Network Observability
            </div>
            <Link
              to="https://app.powerbi.com/reportEmbed?reportId=32a9defa-cb8b-4174-b0db-b46dd51168ed&autoAuth=true&ctid=bf6a59b4-348c-4cfa-8b66-1ed70ae6a714"
              target="_blank"
              className={tailwindClass.nobox_link}
            >
              Visit Network Observability
            </Link>
          </div>

          <NetworkObservabilityListing />
        </div>

        <div className={tailwindClass.opaBox}>
          <div className={tailwindClass.opaBox_1}>
            <div className={tailwindClass.nobox_head}>Operational Activity</div>
          </div>

          <OperationalActivityListing />
        </div>
      </div>
    </div>
  );
};

export default OpsExceDashboard;
