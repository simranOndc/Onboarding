import React from "react";
import Heading from "./Heading";
import Tabs from "./Tabs";
import { UserBox } from "./styled";

import ToggleSidebar from "../../../common/showHide";

const ManageUser = () => {
  return (
    <>
      <ToggleSidebar />
      <div className="body-bg-gray pb-2">
        <UserBox className="container">
          <Heading />
          <Tabs />
        </UserBox>
      </div>
    </>
  );
};

export default ManageUser;
