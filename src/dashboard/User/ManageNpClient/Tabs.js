import React, { useEffect, useState } from "react";
import {
  createSearchParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import AddUser from "../../../common/icons/AddUser";
import HelpIcon from "../../../common/icons/HelpIcon";
import RoleIcon from "../../../common/icons/RoleIcon";
import NpList from "./NpList";
import UnmapNPConfig from "./UnmapNPConfig";
import { tabData } from "./utils";

const Tabs = () => {
  const [tabsData, setTabsData] = useState(tabData);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchParam = searchParams.get("tab");
  const _tabsData = JSON.parse(JSON.stringify(tabsData));

  let makeActiveTab = (tab) => {
    let _tabData = tab?.toLowerCase()?.split(" ")?.join("-");
    return _tabData;
  };

  const changeTab = (id) => {
    const findTab = _tabsData.find((item) => item.id == id);
    navigate({
      pathname: "/manage-npclient/",
      search: createSearchParams({
        tab: makeActiveTab(findTab.name),
      }).toString(),
    });
  };

  useEffect(() => {
    if (searchParam) {
      const updatedData = _tabsData.map((tab) => {
        if (tab.tabName === searchParam) {
          return { ...tab, selected: true };
        } else {
          return { ...tab, selected: false };
        }
      });
      setTabsData(updatedData);
    }
  }, [searchParam]);

  const showIcon = (tabName, color) => {
    if (tabName === "NP List") {
      return <AddUser color={color} />;
    } else if (tabName === "Unmap NP Configuration") {
      return <RoleIcon color={color} />;
    }
  };

  const selectedTab = tabsData?.find((tab) => tab.selected)?.tabName;

  return (
    <div className="lg:flex items-start">
      <div className="left-sidebar">
        <nav className="tabs rounded-[20px] block sm:flex lg:flex sm:flex-wrap md:flex-wrap md:justify-between sm:justify-between gap-1 lg:flex-col p-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite items-center mb-1">
          {tabsData.map((tab) => {
            return (
              <button
                key={tab.id}
                id={tab.uniID ? tab.uniID : ""}
                onClick={() => changeTab(tab.id)}
                className={`${tab.disable && "hidden"}   ${
                  tab.selected &&
                  "active text-colorDarkBlue bg-colorDarkBlue/[0.06]"
                } ${
                  tab.completed && "font-bold "
                } tab rounded-lg text-left w-full sm:basis-[48%] md:basis-[48%] relative colorGrey pt-12p pb-[11px] pl-12p pr-0 hover:text-colorDarkBlue focus:outline-none text-sm md:text-base font-bold flex justify-between items-center`}
              >
                <span className="flex items-center">
                  <span className="mr-8p inline-block shrink-0">
                    {showIcon(tab.name, tab.selected ? "#00AEEF" : "#838383")}
                  </span>
                  {tab.name}
                </span>
              </button>
            );
          })}
        </nav>
        <div className="rounded-[20px] block p-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
          <div className="text-base font-bold text-colorLightBlack mb-1">
            <HelpIcon />{" "}
            <span className="ml-10p inline-block">Instructions</span>
          </div>
          <ul className="list-disc pl-20p text-sm">
            <li className="mb-[10px]">
              Map or Un-map the existing service providers for any specific
              configuration. In case, the existing service provider does not
              provide service to selected configuration, search for new service
              provider on ONDC network.
            </li>
          </ul>
        </div>
      </div>

      <div id="panels" className={`right-sidebar`}>
        {selectedTab === "np-list" && (
          <div
            className={`panel-1 tab-content pb-24p ${
              selectedTab === "np-list" ? "active" : ""
            }`}
          >
            <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite ">
              <NpList />
            </div>
          </div>
        )}
        {selectedTab === "unmap-np-configuration" && (
          <div
            className={`panel-2 tab-content pb-24p ${
              selectedTab === "unmap-np-configuration" ? "active" : ""
            }`}
          >
            <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite ">
              <UnmapNPConfig />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tabs;
