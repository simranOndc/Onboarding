import { useEffect, useMemo, useState } from "react";
import {
  createSearchParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import AddUser from "../../../common/icons/AddUser";
import HelpIcon from "../../../common/icons/HelpIcon";
import VerifiedTickIcon from "../../../common/icons/VerifiedTickIcon";
import Users from "./Users";
import { tabData } from "./utils";

const Tabs = () => {
  const [tabsData, setTabsData] = useState(tabData);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchParam = searchParams.get("tab");
  const _tabsData = JSON.parse(JSON.stringify(tabsData));

  // Function to handle tab change and update the URL
  const changeTab = (id) => {
    const findTab = _tabsData.find((item) => item.id == id);
    navigate({
      pathname: "/manage-user/",
      search: createSearchParams({ tab: findTab.name }).toString(),
    });
  };

  // Function to display icons depending on the tab name
  // const showIcon = (tabName, color) => {
  //   if (tabName === "Add User") {
  //     return <AddUser color={color} />;
  //   } else if (tabName === "Map/ Un-Map User") {
  //     return <RoleIcon color={color} />;
  //   }
  // };

  // useEffect hook to update tab selection based on URL parameter
  useEffect(() => {
    // if (searchParam) {
    //   const updatedData = _tabsData.map((tab) => {
    //     if (tab.name === searchParam) {
    //       return { ...tab, selected: true };
    //     } else {
    //       return { ...tab, selected: false };
    //     }
    //   });
    //   setTabsData(updatedData);
    // } else {
    //   const updatedData = [..._tabsData];
    //   updatedData[0].selected = true;
    //   setTabsData(updatedData);
    // }
    const updatedData = [..._tabsData];
    updatedData[0].selected = true;
    setTabsData(updatedData);
  }, [searchParam]);

  // useMemo to find the currently selected tab name
  const selectedTab = useMemo(
    () => tabsData?.find((tab) => tab.selected)?.name,
    [tabsData]
  );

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
                className={`${tab.disable && "hidden"}   ${tab.selected &&
                  "active text-colorDarkBlue bg-colorDarkBlue/[0.06]"
                  } ${tab.completed && "font-bold "
                  } tab rounded-lg text-left w-full sm:basis-[48%] md:basis-[48%] relative colorGrey pt-12p pb-[11px] px-12p hover:text-colorDarkBlue focus:outline-none text-sm md:text-base font-bold flex justify-between items-center`}
              >
                <span className="flex items-center">
                  {" "}
                  <span className="mr-8p inline-block">
                    {/* {showIcon(tab.name, tab.selected ? "#00AEEF" : "#838383")} */}
                    <AddUser color={tab.selected ? "#00AEEF" : "#838383"} />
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
              {`Add users of your organization from functions related to business, policy, tech and operations.`}
            </li>{" "}
            <li className="mb-[10px]">
              {`Upon adding a user, you'll see them listed in the 'User List'
              section. From here, you can directly check which configuration they're
              mapped to. If necessary, you can also unmap them from particular
              configuration using this user listing section.`}
            </li>
            <li className="mb-[10px]">
              Primary user can perform necessary tasks related to all functions
              viz business, policy, tech and operations.
            </li>
            <li className="mb-[10px]">
              Respective function PoCs (Policy, Tech, Operations and business)
              shall have access to perform tasks related to their functions
              only.
            </li>
            <li className="mb-[10px]">
              More than one users can be mapped against a vertical.
            </li>
          </ul>
        </div>
      </div>
      <div id="panels" className={`right-sidebar`}>
        {selectedTab === "Add User" ? (
          <div
            className={`panel-1 tab-content ${selectedTab === "Add User" ? "active" : ""
              }`}
          >
            <Users />
          </div>
        ) : null}
        {/* {selectedTab === "Map/ Un-Map User" ? (
          <div
            className={`panel-2 tab-content ${
              selectedTab === "Map/ Un-Map User" ? "active" : ""
            }`}
          >
            <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite ">
              <MapUser />
            </div>
          </div>
        ) : null} */}
      </div>
    </div>
  );
};

export default Tabs;
