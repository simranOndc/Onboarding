import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StepBar from "../../../common/StepBar";
import BackArrowIcon from "../../../common/icons/BackArrowIcon";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import IntegrationPolicyPlan from "./IntegrationPolicyPlan";
import IntegrationSummary from "./IntegrationSummary";
import TopInfoAndDropdown from "./TopInfoAndDropdown";
import { IJourneyListBox } from "./styled";
import { tabData } from "./utils";

const IntegrationJourneyCreatePlan = () => {
  const navigate = useNavigate();
  const [tabsData, setTabsData] = useState(tabData);
  const [refreshData, setRefreshData] = useState(false);

  // Fetch tab data when the component mounts
  useEffect(() => {
    getTabData();
  }, []);

  // Function to fetch and set tab data from the API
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

  // Function to handle tab change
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

  // Get the currently selected tab
  const selectedTabData = tabsData?.find((tab) => tab.selected);
  const selectedTab = selectedTabData?.name;
  const selectedTabID = selectedTabData?.id;

  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <div className="container">
        <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
          <div className="font-bold text-xl text-colorLightBlack">
            <span
              onClick={() => navigate(-1)}
              className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorGreyLight mr-12p text-center leading-18p rounded"
            >
              <BackArrowIcon />
            </span>
            Manage Integration Journey - Create Plan
          </div>
          <div className="overflow-x-auto overflow-y-hidden hide-scrollbar">
            <StepBar
              previousStep1={true}
              currentStep1={false}
              previousStep2={false}
              currentStep2={true}
              previousStep3={false}
              currentStep3={false}
              previousStep4={false}
              currentStep4={false}
            />
          </div>
        </div>

        <TopInfoAndDropdown
          showLiveDateEditIcon={false}
          refreshData={refreshData}
        />

        <IJourneyListBox className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
          <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar mb-1 lg:mb-24p">
            <nav className="tabs flex flex-auto gap-1 items-center relative shrink-0">
              <div className="absolute left-0 bottom-0 w-full border-b border-[#DDE2E4]"></div>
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
            </nav>
          </div>

          <div id="panels" className="w-full">
            {selectedTab === "Summary" ? (
              <div
                className={`panel-1 tab-content ${
                  selectedTab === "Summary" ? "active" : ""
                }`}
              >
                <IntegrationSummary
                  callBannerAPI={() => setRefreshData(!refreshData)}
                />
              </div>
            ) : null}
            {selectedTab === "Policy Plan" ? (
              <div
                className={`panel-2 tab-content ${
                  selectedTab === "Policy Plan" ? "active" : ""
                }`}
              >
                <IntegrationPolicyPlan
                  verticalType={selectedTabID}
                  callBannerAPI={() => setRefreshData(!refreshData)}
                />
              </div>
            ) : null}
            {selectedTab === "Tech Plan" ? (
              <div
                className={`panel-2 tab-content ${
                  selectedTab === "Tech Plan" ? "active" : ""
                }`}
              >
                <IntegrationPolicyPlan
                  verticalType={selectedTabID}
                  callBannerAPI={() => setRefreshData(!refreshData)}
                />
              </div>
            ) : null}
            {selectedTab === "Operational Readiness Plan" ? (
              <div
                className={`panel-2 tab-content ${
                  selectedTab === "Operational Readiness Plan" ? "active" : ""
                }`}
              >
                <IntegrationPolicyPlan
                  verticalType={selectedTabID}
                  callBannerAPI={() => setRefreshData(!refreshData)}
                />
              </div>
            ) : null}
            {selectedTab === "Growth Plan" ? (
              <div
                className={`panel-2 tab-content ${
                  selectedTab === "Growth Plan" ? "active" : ""
                }`}
              >
                <IntegrationPolicyPlan
                  verticalType={selectedTabID}
                  callBannerAPI={() => setRefreshData(!refreshData)}
                />
              </div>
            ) : null}
          </div>
        </IJourneyListBox>
      </div>
    </div>
  );
};

export default IntegrationJourneyCreatePlan;
