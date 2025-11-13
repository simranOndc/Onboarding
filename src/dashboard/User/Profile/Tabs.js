import React, { useEffect, useMemo, useState } from "react";
import AuthorityIcon from "../../../common/icons/AuthorityIcon";
import BasicInfoIcon from "../../../common/icons/BasicInfoIcon";
import MenuIcon from "../../../common/icons/MenuIcon";
import NetworkRegistryIcon from "../../../common/icons/NetworkRegistryIcon";
import RoleIcon from "../../../common/icons/RoleIcon";
import VerifiedTickIcon from "../../../common/icons/VerifiedTickIcon";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import AuthririsedSignatoryTabs from "./AuthorisedSignatoryTabs";
import BasicInfoForm from "./BasicInfoForm";
import NetworkRegistry from "./NetworkRegistry";
import OtherDetail from "./OtherDetail";
import RoleSpecific from "./RoleSpecific";

const Tabs = ({
  orgNameUpdated,
  updateOrgName,
  getRoleSpecific,
  roleSpecificData,
  isUpdateRole,
}) => {
  const [tabsData, setTabsData] = useState([]);
  const [organisationID, setOrganisationID] = useState("");

  useEffect(() => {
    if (organisationID) {
      getTabData();
    }
  }, [organisationID]);

  useEffect(() => {
    if (organisationID) {
      getTabData();
    }
  }, [isUpdateRole]);

  const getTabData = async (selected) => {
    const tabIndex =
      tabsData.findIndex((item) => item.selected === true) !== -1
        ? tabsData.findIndex((item) => item.selected === true)
        : 0;
    const activeIndex = selected || tabIndex || 0;
    const payload = {
      organisation_id: organisationID,
    };
    const data = await apiCallPost(URLS.POST_PROFILE_TAB_DATA, payload, true);
    if (data?.data?.status === "success") {
      const arr = data.data.data;
      const updatedTabData = arr.map((tab, index) => {
        return {
          ...tab,
          isOpened: tabsData.length ? true : index === activeIndex,
          uniID: tab.id == 3 ? "RoleSpecific" : "",
          selected: index === activeIndex,
        };
      });
      setTabsData(updatedTabData);
    }
  };

  const changeTab = (id) => {
    const _tabsData = JSON.parse(JSON.stringify(tabsData));
    const updatedData = _tabsData.map((tab) => {
      if (tab.id === id) {
        return { ...tab, selected: true, isOpened: true };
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
    }
  };

  const selectedTab = useMemo(() => {
    const _selected = tabsData?.find((tab) => tab.selected);
    return _selected?.name;
  }, [tabsData]);

  return (
    <div className="lg:flex mt-1 items-start">
      <div className="left-sidebar">
        <nav className="tabs rounded-[20px] flex flex-wrap sm:justify-between gap-8p md:gap-1 lg:flex-col p-14p md:p-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite items-center mb-1">
          {tabsData.map((tab, index) => {
            const lastIndex = index === tabsData.length - 1;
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
                  {" "}
                  <span className="mr-8p inline-block">
                    {showIcon(tab.name, tab.selected ? "#00AEEF" : "#838383")}
                  </span>{" "}
                  {tab.name}
                </span>{" "}
                <span className="tab-circle">
                  {tab.completed ? (
                    <VerifiedTickIcon />
                  ) : (
                    !lastIndex && (
                      <span className="w-20p h-20p bg-bgDarkYellow inline-block text-center text-colorWhite rounded-full text-sm font-bold ">
                        {tab.pending || 0}
                      </span>
                    )
                  )}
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
            setOrganisationID={setOrganisationID}
            organisationID={organisationID}
            orgNameUpdated={orgNameUpdated}
            updateOrgName={updateOrgName}
            getTabData={getTabData}
            getRoleSpecific={getRoleSpecific}
          />
        </div>
        <div
          className={`panel-2 tab-content ${
            selectedTab === "Authorised Signatory" ? "active" : ""
          }`}
        >
          {organisationID &&
            (selectedTab === "Authorised Signatory" ||
              tabsData?.[1]?.isOpened) && (
              <AuthririsedSignatoryTabs
                getTabData={getTabData}
                updateOrgName={updateOrgName}
                getRoleSpecific={getRoleSpecific}
              />
            )}
        </div>
        <div
          className={`panel-3 tab-content ${
            selectedTab === "Role Specific Information" ? "active" : ""
          }`}
        >
          {(selectedTab === "Role Specific Information" ||
            tabsData?.[2]?.isOpened) && (
            <RoleSpecific
              getRoleSpecific={getRoleSpecific}
              roleSpecificData={roleSpecificData}
              organisationID={organisationID}
              updateOrgName={updateOrgName}
              getTabData={getTabData}
            />
          )}
        </div>
        <div
          className={`panel-4 tab-content ${
            selectedTab === "Configuration Details" ? "active" : ""
          }`}
        >
          {(selectedTab === "Configuration Details" ||
            tabsData?.[3]?.isOpened) && <OtherDetail />}
        </div>

        <div
          className={`panel-4 tab-content ${
            selectedTab === "Network Registry" ? "active" : ""
          }`}
        >
          {(selectedTab === "Network Registry" || tabsData?.[4]?.isOpened) && (
            <NetworkRegistry />
          )}
        </div>
      </div>
    </div>
  );
};

export default Tabs;
