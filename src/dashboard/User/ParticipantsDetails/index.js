import React, { useState } from "react";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import ManageProfile from "./ManageProfile";
import ProfileInfo from "./ProfileInfo";
import Tabs from "./Tabs";
import { ProfileBox } from "./styled";
import "./tailwindClasses";

const ParticipantsDetails = ({ setIsShowDetails, singleEntity }) => {
  let entityId = singleEntity?.organisation_details?.organisation_id;
  const [orgNameUpdated, setOrgNameUpdated] = useState(false);
  const [roleSpecificData, setRoleSpecificData] = useState([]);
  const [isUpdateRole, setIsUpdateRole] = useState(false);

  const updateOrgName = () => {
    setOrgNameUpdated(!orgNameUpdated);
  };
  const getRoleSpecific = async () => {
    let res = await apiCallPost(URLS.ROLE_SPECIFIC_INFO, {}, true);
    if (res?.status === 200) {
      setRoleSpecificData(res?.data?.data);
    }
  };

  return (
    <div className="body-bg-gray pb-2">
      <ProfileBox className="container container-overflow-auto">
        <ManageProfile setIsShowDetails={setIsShowDetails} />
        <ProfileInfo
          orgNameUpdated={orgNameUpdated}
          updateOrgName={updateOrgName}
          getRoleSpecific={getRoleSpecific}
          setIsUpdateRole={setIsUpdateRole}
          isUpdateRole={isUpdateRole}
          entityId={entityId}
        />
        <Tabs
          entityId={entityId}
          orgNameUpdated={orgNameUpdated}
          updateOrgName={updateOrgName}
          getRoleSpecific={getRoleSpecific}
          roleSpecificData={roleSpecificData}
          isUpdateRole={isUpdateRole}
        />
      </ProfileBox>
    </div>
  );
};

export default ParticipantsDetails;
