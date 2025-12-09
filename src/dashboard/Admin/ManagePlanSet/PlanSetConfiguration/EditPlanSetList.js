import { useEffect, useState } from "react";
import BackIcon from "../../../../common/icons/BackIcon";
import SubmitBtn from "../../../../common/submitBtn";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";

import EditPlanSetTable from "./EditPlanSetTable";
import { tabData } from "./utils";

const EditPlanSetList = (props) => {
  const [tabsData, setTabsData] = useState(tabData);

  const handelBackViewPlanSetList = () => {
    props.setIsCreatePlanSetList(false);
  };

  // tab data start
  useEffect(() => {
    getTabData();
  }, []);

  const getTabData = async () => {
    //setting vertical id to tab data
    const payload = {};
    const data = await apiCallPost(URLS.POST_CREATE_PLAN_META, payload, true);
    if (data?.data?.status === "success") {
      const arr = data.data.data.vertical_type;
      const updatedTabData = [];
      tabData.forEach((data) => {
        const apiObj = arr.find((tab) => tab.label === data.key);
        updatedTabData.push({
          ...data,
          id: +apiObj?.value || data.id,
        });
      });
      setTabsData(updatedTabData);
    }
  };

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

  const selectedTabData = tabsData?.find((tab) => tab.selected);
  const selectedTab = selectedTabData?.name;
  const selectedTabID = selectedTabData?.id;

  // tab code end

  return (
    <>
      <div className="font-bold text-base lg:text-xl leading-30p text-colorLightBlack mb-1">
        Map Plan-Set to Configuration
      </div>

      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex flex-wrap justify-between mb-1">
          <div className="flex items-center font-bold text-base text-colorLightBlack">
            <span
              className=" shrink-0 cursor-pointer mr-8p"
              onClick={handelBackViewPlanSetList}
            >
              <BackIcon />
            </span>
            Edit Plan-Set (ID - 1120)
          </div>
          <div className="flex items-center gap-1 md:gap-x-5 xl:gap-x-7">
            <div className={getStagingColor("Draft")}>Draft</div>
            <SubmitBtn
              type="button"
              className={"button-outline button-small"}
              name="Save Changes"
            />
          </div>
        </div>

        <div className="mb-1 border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center">
          <div className="relative py-10p mx-1">
            <div className="text-sm font-bold text-[#484D68] flex">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                Role -
              </span>
              <span className="inline-flex">Buyer NP</span>
            </div>
          </div>
          <div className="relative py-10p mx-1">
            <div className="text-sm font-bold text-[#484D68] flex">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                Domain -
              </span>
              <span className="inline-flex">Category 1</span>
            </div>
          </div>
          <div className="relative py-10p mx-1">
            <div className="text-sm font-bold text-[#484D68] flex">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                Transaction Type -
              </span>
              <span className="inline-flex">B2C</span>
            </div>
          </div>
          <div className="relative py-10p mx-1">
            <div className="text-sm font-bold text-[#484D68] flex">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                API -
              </span>
              <span className="inline-flex">2.0.1</span>
            </div>
          </div>
        </div>

        {/*----------start tab-------------*/}
        <div className="flex flex-wrap justify-between gap-1 mb-1">
          <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar">
            <div className="tabs flex flex-auto gap-1 items-center relative shrink-0">
              {tabsData.map((tab) => {
                return (
                  <button
                    key={tab.uniID}
                    id={tab.uniID ? tab.uniID : ""}
                    onClick={() => changeTab(tab.id)}
                    className={`${tab.disable && "disable"}   ${
                      tab.selected
                        ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                        : "font-normal"
                    } 
                    tab text-left relative text-colorDarkGrey py-10p hover:text-colorLightBlack focus:outline-none text-sm shrink-0`}
                  >
                    {tab.name}
                  </button>
                );
              })}
            </div>
          </div>
          <SubmitBtn
            type="button"
            className={"button-outline button-small"}
            name="Add Plan Item"
          />
        </div>

        <div id="panels" className="w-full">
          {selectedTab === "Policy" ? (
            <div
              className={`panel-2 tab-content ${
                selectedTab === "Policy" ? "active" : ""
              }`}
            >
              <EditPlanSetTable verticalType={selectedTabID} />
            </div>
          ) : null}
          {selectedTab === "Integration" ? (
            <div
              className={`panel-2 tab-content ${
                selectedTab === "Integration" ? "active" : ""
              }`}
            >
              <EditPlanSetTable verticalType={selectedTabID} />
            </div>
          ) : null}
          {selectedTab === "Operational Readiness" ? (
            <div
              className={`panel-2 tab-content ${
                selectedTab === "Operational Readiness" ? "active" : ""
              }`}
            >
              <EditPlanSetTable verticalType={selectedTabID} />
            </div>
          ) : null}
          {selectedTab === "Growth" ? (
            <div
              className={`panel-2 tab-content ${
                selectedTab === "Growth" ? "active" : ""
              }`}
            >
              <EditPlanSetTable verticalType={selectedTabID} />
            </div>
          ) : null}
        </div>

        {/*----------end tab -------------*/}
      </div>
    </>
  );
};

export default EditPlanSetList;
