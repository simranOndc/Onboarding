import React, { useEffect, useState } from "react";
import {
  createSearchParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import AddUser from "../../../common/icons/AddUser";
import HelpIcon from "../../../common/icons/HelpIcon";
import RoleIcon from "../../../common/icons/RoleIcon";
import VerifiedTickIcon from "../../../common/icons/VerifiedTickIcon";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import MapServiceProviderList from "./MapServiceProviderList";
import ServiceProviderList from "./ServiceProviderList";
import { tabData } from "./utils";

const Tabs = () => {
  const [tabsData, setTabsData] = useState(tabData);
  const userTableData = [];
  const [filterDropdown, setFilterDropdown] = useState([]);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchParam = searchParams.get("tab");

  const _tabsData = JSON.parse(JSON.stringify(tabsData));

  useEffect(() => {
    getModifiedData();
  }, []);

  const getModifiedData = async () => {
    const res = await apiCallPost(URLS.GET_SP_STATUS_DROPDOWN, {}, true);
    if (res?.status === 200 && res?.data?.data) {
      setFilterDropdown(res?.data?.data);
    }
  };

  const changeTab = (id) => {
    const findTab = _tabsData.find((item) => item.id == id);
    navigate({
      pathname: "/service-provider/",
      search: createSearchParams({ tab: findTab.name }).toString(),
    });
  };

  useEffect(() => {
    if (searchParam) {
      const updatedData = _tabsData.map((tab) => {
        if (tab.name === searchParam) {
          return { ...tab, selected: true };
        } else {
          return { ...tab, selected: false };
        }
      });
      setTabsData(updatedData);
    }
  }, [searchParam]);

  const showIcon = (tabName, color) => {
    if (tabName === "Service Provider List") {
      return <AddUser color={color} />;
    } else if (tabName === "Map/ Un-Map Service Provider") {
      return <RoleIcon color={color} />;
    }
  };

  const selectedTab = tabsData?.find((tab) => tab.selected)?.name;

  return (
    <div className="lg:flex items-start">
      <div className="left-sidebar">
        <nav className="tabs rounded-[20px] block sm:flex lg:flex sm:flex-wrap md:flex-wrap md:justify-between sm:justify-between gap-1 lg:flex-col p-1 border border-solid border-colorLightGrey shadow-grey bg-colorWhite items-center mb-1">
          {tabsData.map((tab) => {
            return (
              <button
                key={tab.uniID}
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
                  {" "}
                  <span className="mr-8p inline-block shrink-0">
                    {showIcon(tab.name, tab.selected ? "#00AEEF" : "#838383")}
                  </span>{" "}
                  {tab.name}
                </span>{" "}
                <span>
                  {tab.completed ? (
                    <VerifiedTickIcon />
                  ) : tab.pending ? (
                    <span className="w-20p h-20p bg-bgDarkYellow inline-block text-center text-colorWhite rounded-full text-sm font-bold">
                      {tab.pending}
                    </span>
                  ) : (
                    ""
                  )}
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
        {selectedTab === "Service Provider List" && (
          <div
            className={`panel-1 tab-content pb-24p ${
              selectedTab === "Service Provider List" ? "active" : ""
            }`}
          >
            <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite ">
              <ServiceProviderList
                userTableData={userTableData}
                filterDropdown={filterDropdown}
              />
            </div>
          </div>
        )}
        {selectedTab === "Map/ Un-Map Service Provider" && (
          <div
            className={`panel-2 tab-content pb-24p ${
              selectedTab === "Map/ Un-Map Service Provider" ? "active" : ""
            }`}
          >
            <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite ">
              <div className="font-bold text-base text-colorLightBlack">
                Configurations List & Service Provider Mapping
              </div>
              <div className="text-sm block text-colorDarkGrey">
                Manage (map & Un-map) Service providers for configurations
                listed below.
              </div>
              <MapServiceProviderList filterDropdown={filterDropdown} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tabs;
