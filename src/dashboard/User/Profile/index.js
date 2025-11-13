import React, { useContext, useLayoutEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import ManageProfile from "./ManageProfile";
import ProfileInfo from "./ProfileInfo";
import Tabs from "./Tabs";
import { ProfileBox } from "./styled";
import "./tailwindClasses";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";

const Profile = () => {
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  const navigate = useNavigate();
  const [orgNameUpdated, setOrgNameUpdated] = useState(false);
  const [roleSpecificData, setRoleSpecificData] = useState([]);
  const [isUpdateRole, setIsUpdateRole] = useState(false);
  const [isLand, setIsLand] = useState(false);
  const meData = useContext(PermissionContext)?.meData;

  const updateOrgName = () => {
    setOrgNameUpdated(!orgNameUpdated);
  };
  const getRoleSpecific = async (showLoading = true) => {
    let res = await apiCallPost(URLS.ROLE_SPECIFIC_INFO, {}, true,showLoading);
    if (res?.status === 200) {
      setRoleSpecificData(res?.data?.data);
    }
  };
  const callMeAPI = async () => {
    if (meData?.redirect_to === "/") {
      setIsLand(true);
    } else {
      navigate(meData?.redirect_to);
    }
  };

  useLayoutEffect(() => {
    isLogin && callMeAPI();
  }, [meData]);

  return (
    <>
      {isLand && (
        <div className="body-bg-gray pb-2">
          <ProfileBox className="container container-overflow-auto">
            <ManageProfile />
            <ProfileInfo
              orgNameUpdated={orgNameUpdated}
              updateOrgName={updateOrgName}
              getRoleSpecific={getRoleSpecific}
              setIsUpdateRole={setIsUpdateRole}
              isUpdateRole={isUpdateRole}
            />
            <Tabs
              orgNameUpdated={orgNameUpdated}
              updateOrgName={updateOrgName}
              getRoleSpecific={getRoleSpecific}
              roleSpecificData={roleSpecificData}
              isUpdateRole={isUpdateRole}
            />
          </ProfileBox>
        </div>
      )}
    </>
  );
};

export default Profile;
