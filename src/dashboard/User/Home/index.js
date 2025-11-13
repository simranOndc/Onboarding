import React, { useContext, useEffect, useLayoutEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Login from "../../../common/login";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import LeftSide from "./LeftSide";
import RightContent from "./RightContent";
import { HomePageBox } from "./styled";
import "./tailwindClasses";

const HomePage = () => {
  // Retrieve the login status from the Redux store
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  const [isLand, setIsLand] = useState(false);
  const navigate = useNavigate();
  const meData = useContext(PermissionContext)?.meData;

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

  return (
    <>
      {isLogin && isLand && (
        <div className="body-bg-gray pb-2">
          <HomePageBox className="container">
            <div className="flex flex-wrap items-start pt-24p ">
              <div className="left-sidebar w-full lg:w-[342px] order-2 lg:order-1">
                <LeftSide />
              </div>
              <div className="right-sidebar w-full lg:w-[calc(100%-342px)] order-1 lg:order-2 mb-24p lg:mb-0">
                <RightContent />
              </div>
            </div>
          </HomePageBox>
        </div>
      )}
      {!isLogin && <Login />}
    </>
  );
};

export default HomePage;
