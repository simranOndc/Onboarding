import React, { useEffect, useState } from "react";
import Breadcrum from "../../../../../common/breadCrum";
import NetworkObservabilityListing from "./NetworkObservabilityListing";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import OperationalActivityListing from "./OperationalActivityListing";
import BackArrowIcon from "../../../../../common/icons/BackArrowIcon";
import ProfileInfo from "./ProfileInfo";
import { tailwindClass } from "./tailwindClasses";

const ViewNetworkParticipant = () => {
  const [organisationName, setOrganisationName] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const organisation_id = searchParams.get("id");
  useEffect(() => {
    if (!organisation_id) {
      navigate("/admin/operational-dashboard");
    }
  }, [organisation_id]);

  return (
    <div className={tailwindClass.contentBody}>
      <Breadcrum />
      <div className={tailwindClass.innerBox}>
        <span onClick={() => navigate(-1)} className={tailwindClass.backarrow}>
          <BackArrowIcon />
        </span>{" "}
        Dashboard
      </div>

      <ProfileInfo
        organisation_id={organisation_id}
        setOrganisationName={setOrganisationName}
      />

      <div className={tailwindClass.nobox}>
        <div className={tailwindClass.nobox_1}>
          <div className={tailwindClass.nobox_head}>Network Observability</div>
          <Link to="https://app.powerbi.com/reportEmbed?reportId=32a9defa-cb8b-4174-b0db-b46dd51168ed&autoAuth=true&ctid=bf6a59b4-348c-4cfa-8b66-1ed70ae6a714" target="_blank" className={tailwindClass.nobox_link}>
            Visit Network Observability
          </Link>
        </div>

        <NetworkObservabilityListing organisation_id={organisation_id} />
      </div>

      <div className={tailwindClass.opaBox}>
        <div className={tailwindClass.opaBox_1}>
          <div className={tailwindClass.nobox_head}>Operational Activity</div>
        </div>
        <OperationalActivityListing
          organisation_id={organisation_id}
          organisationName={organisationName}
        />
      </div>
    </div>
  );
};

export default ViewNetworkParticipant;
