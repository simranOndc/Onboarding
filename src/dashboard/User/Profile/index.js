import { useContext, useEffect, useLayoutEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
// import NBBLIntegration from "../../../common/NBBL";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import ManageProfile from "./ManageProfile";
import ProfileInfo from "./ProfileInfo";
import Tabs from "./Tabs";
import { ProfileBox } from "./styled";
import "./tailwindClasses";

const Profile = () => {
  const location = useLocation();
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  const navigate = useNavigate();
  const [orgNameUpdated, setOrgNameUpdated] = useState(false);
  const [roleSpecificData, setRoleSpecificData] = useState([]);
  const [isUpdateRole, setIsUpdateRole] = useState(false);
  const [isLand, setIsLand] = useState(false);
  const [isKycUpdate, setIsKycUpdate] = useState(false)
  const meData = useContext(PermissionContext)?.meData;

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", ""); // Remove the '#' from the hash
      const element = document.getElementById(id); // Try to find the element with this id
      if (element) {
        // Wait briefly to ensure the element is rendered before scrolling
        setTimeout(() => {
          const yOffset = -120; // Offset in px
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }, 100);
      }
    }
  }, [location.hash, isKycUpdate]);

  const updateOrgName = () => {
    setOrgNameUpdated(!orgNameUpdated);
  };
  const getRoleSpecific = async (showLoading = true) => {
    let res = await apiCallPost(URLS.ROLE_SPECIFIC_INFO, {}, true, showLoading);
    if (res?.status === 200) {
      setRoleSpecificData(res?.data?.data);
    }
  };
  const callMeAPI = async () => {
    if (meData?.redirect_to === "/home") {
      setIsLand(true);
    } else if (meData?.redirect_to) {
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
              setIsKycUpdate={setIsKycUpdate}
            />
          </ProfileBox>
        </div>
      )}
      {/* <NBBLIntegration /> */}
    </>
  );
};

export default Profile;
