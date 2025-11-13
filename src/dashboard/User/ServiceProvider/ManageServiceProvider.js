import React, { useContext } from "react";
import ToggleSidebar from "../../../common/showHide";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import Heading from "./Heading";
import Tabs from "./Tabs";
import { ServiceProviderBox } from "./styled";

const ManageServiceProvider = () => {
  const isSuspended = useContext(PermissionContext)?.meData?.isSuspended;

  if (isSuspended) {
    return (
      <div className="text-center flex justify-center items-center flex-wrap h-[75vh] py-[60px text-sm">
        <div className="text-[#000] text-md font-bold">
          You do not have permission to access this page at the moment. For any
          assistance, please navigate to Help & Support and reach out to us.
        </div>
      </div>
    );
  }
  return (
    <>
      <ToggleSidebar />
      <div className="body-bg-gray pb-2">
        <ServiceProviderBox className="container">
          <Heading />
          <Tabs />
        </ServiceProviderBox>
      </div>
    </>
  );
};

export default ManageServiceProvider;
