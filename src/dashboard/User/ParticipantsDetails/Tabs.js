import React, { useState } from "react";
import AuthorityIcon from "../../../common/icons/AuthorityIcon";
import BasicInfoIcon from "../../../common/icons/BasicInfoIcon";
import FileWTickIcon from "../../../common/icons/FileWTickIcon";
import MenuIcon from "../../../common/icons/MenuIcon";
import NetworkRegistryIcon from "../../../common/icons/NetworkRegistryIcon";
import RoleIcon from "../../../common/icons/RoleIcon";
import BasicInfoForm from "./BasicInfoForm";
import ComplianceDetails from "./ComplianceDetails";
import NetworkRegistry from "./NetworkRegistry/Index";
import OperationsDetails from "./OperationsDetails/Index";
import OtherDetail from "./OtherDetail";
import { tabData } from "./utils";

const Tabs = ({ entityId, orgNameUpdated, updateOrgName }) => {
  const [tabsData, setTabsData] = useState(tabData);

  const changeTab = (id) => {
    const _tabsData = JSON.parse(JSON.stringify(tabsData));
    const updatedData = _tabsData.map((tab) => {
      if (tab.id === id) {
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsData(updatedData);
  };

  const showIcon = (tabName, color) => {
    if (tabName === "Basic Information") {
      return <BasicInfoIcon color={color} />;
    } else if (tabName === "Authorised Signatory") {
      return <AuthorityIcon color={color} />;
    } else if (tabName === "Role Specific Information") {
      return <RoleIcon color={color} />;
    } else if (tabName === "Configuration Details") {
      return <MenuIcon color={color} />;
    } else if (tabName === "Network Registry") {
      return <NetworkRegistryIcon color={color} />;
    } else if (tabName === "Compliance Details") {
      return <FileWTickIcon color={color} />;
    } else if (tabName === "Operations Details") {
      return <AuthorityIcon color={color} />;
    }
  };

  const selectedTab = tabsData?.find((tab) => tab.selected)?.name;
  return (
    <div className="lg:flex mt-1 items-start">
      <div className="left-sidebar">
        <nav className="tabs rounded-[20px] flex flex-wrap sm:justify-between gap-8p md:gap-1 lg:flex-col p-14p md:p-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite items-center mb-1">
          {tabsData.map((tab) => {
            return (
              <button
                key={tab.uniID}
                id={tab.uniID ? tab.uniID : ""}
                onClick={() => changeTab(tab.id)}
                className={` ${
                  tab.selected &&
                  "active text-colorDarkBlue bg-colorDarkBlue/[0.06]"
                } ${
                  tab.completed && "font-bold "
                } ${tab.name.trim()} tab rounded-lg text-left w-full sm:basis-[48%] md:basis-[48%] relative colorGrey pt-12p pb-[11px] px-12p hover:text-colorDarkBlue focus:outline-none text-sm md:text-base font-bold flex justify-between items-center`}
              >
                <span className="flex items-center">
                  <span className="mr-8p inline-block">
                    {showIcon(tab.name, tab.selected ? "#00AEEF" : "#838383")}
                  </span>{" "}
                  {tab.name}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
      <div
        id="panels"
        className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite lg:w-[calc(100%-342px)] min-h-[400px]"
      >
        <div
          className={`panel-1 tab-content ${
            selectedTab === "Basic Information" ? "active" : ""
          }`}
        >
          <BasicInfoForm
            entityId={entityId}
            orgNameUpdated={orgNameUpdated}
            updateOrgName={updateOrgName}
            getTabData={() => {}}
          />
        </div>
        <div
          className={`tab-content ${
            selectedTab === "Configuration Details" ? "active" : ""
          }`}
        >
          <OtherDetail entityId={entityId} />
        </div>

        <div
          className={`tab-content ${
            selectedTab === "Network Registry" ? "active" : ""
          }`}
        >
          <NetworkRegistry entityId={entityId} />
        </div>
        <div
          className={`tab-content ${
            selectedTab === "Compliance Details" ? "active" : ""
          }`}
        >
          <ComplianceDetails entityId={entityId} />
        </div>
        <div
          className={`tab-content ${
            selectedTab === "Operations Details" ? "active" : ""
          }`}
        >
          <OperationsDetails entityId={entityId} />
        </div>
      </div>
    </div>
  );
};

export default Tabs;
