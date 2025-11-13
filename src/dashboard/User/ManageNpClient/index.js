import React from "react";
import ToggleSidebar from "../../../common/showHide";
import Heading from "./Heading";
import Tabs from "./Tabs";

const ManageNpClient = () => {
  return (
    <>
      <ToggleSidebar />
      <div className="body-bg-gray pb-2">
        <div className="container">
          <Heading />
          <Tabs />
        </div>
      </div>
    </>
  );
};

export default ManageNpClient;
