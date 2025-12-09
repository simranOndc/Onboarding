import { useContext, useEffect, useLayoutEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Login from "../../../common/login";
import KycPopup from "../../../common/popup/KycPopup";
import RaiseIssueBtn from "../../../common/RaiseIssueBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { kycVerified } from "../../../redux/kyc/kycSlice";
import LeftSide from "./LeftSide";
import RightContent from "./RightContent";
import { HomePageBox } from "./styled";
import "./tailwindClasses";
import NPLeftSidebar from "./NPLeftSidebar";

const HomePage = () => {
  // Retrieve the login status from the Redux store
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  const isKyc = useSelector((state) => state?.kycSlice?.isKyc);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const meData = useContext(PermissionContext)?.meData;

  const [isLand, setIsLand] = useState(false);

  // useLayoutEffect is used to get metadata immediately after rendering if the user is logged in
  useLayoutEffect(() => {
    isLogin && getMetaData();
  }, [isLogin, meData]);

  // Function to fetch metadata and navigate based on response
  const getMetaData = async () => {
    navigate(meData?.redirect_to);
  };

  // useEffect to set isLand to true after the component mounts
  useEffect(() => {
    setIsLand(true);
  }, []);

  const kycPopupClose = () => {
    dispatch(kycVerified(true));
  };
  return (
    <>
      {isLogin && isLand && (
        <>
          <RaiseIssueBtn />
          {!isKyc && <KycPopup kycPopupClose={kycPopupClose} />}
          <div className="body-bg-gray pb-2">
            <HomePageBox className="container">
              <div className="flex flex-wrap items-start pt-24p ">
                <div className="left-sidebar w-full lg:w-[342px] order-2 lg:order-1">
                  <LeftSide />
                  <NPLeftSidebar className="np-left-sidebar" />
                </div>
                <div className="right-sidebar w-full lg:w-[calc(100%-342px)] order-1 lg:order-2 mb-24p lg:mb-0">
                  <RightContent />
                </div>
              </div>
            </HomePageBox>
          </div>
        </>
      )}
      {!isLogin && <Login />}
    </>
  );
};

export default HomePage;
