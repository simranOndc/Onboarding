import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import ActionCentreIcon from "../../../common/icons/ActionCentre";
import ArrowRightAngle from "../../../common/icons/ArrowRightAngle";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";

const ActionCentre = () => {
  const [openSubMenu, setOpenSubMenu] = useState(false);

  const getAccessData = useContext(PermissionContext)?.accessPermissions;

  const handelOpenSubMenu = () => {
    setOpenSubMenu(!openSubMenu);
  };

  return (
    <div className="h-full rounded-[20px] px-10p lg:px-1 pb-10p lg:pb-1  border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
      <div className="flex items-center text-left w-full text-colorLightBlack py-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight">
        <ActionCentreIcon className="flex-shrink-0 mr-5p" /> Action Centre
      </div>
      <div className="max-h-[250px] overflow-x-hidden overflow-y-auto">
        <ul className="actionCenterMenu">
          {getAccessData?.map((data, key) => {
            if (data.slug == "verify-requirement" && data.can_view) {
              return (
                <li key={key} className={openSubMenu ? "submenu-open" : ""}>
                  <Link to="" onClick={handelOpenSubMenu}>
                    {/* Manage Integrations */}
                    Verify Requirements
                    <ArrowRightAngle className="flex-shrink-0" />
                  </Link>
                  <ul>
                    <li>
                      <Link to="/admin/verify-requirement">
                        Verify Integration
                      </Link>
                    </li>
                  </ul>
                </li>
              );
            }
            if (data.slug == "manage-resource" && data.can_view) {
              return (
                <li key={key}>
                  <Link to="/admin/manage-resource">
                    Manage Resource{" "}
                    <ArrowRightAngle className="flex-shrink-0" />
                  </Link>
                </li>
              );
            }
          })}
        </ul>
      </div>
    </div>
  );
};

export default ActionCentre;
