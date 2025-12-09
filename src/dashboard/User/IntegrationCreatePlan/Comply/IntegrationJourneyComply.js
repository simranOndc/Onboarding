import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import StepBar from "../../../../common/StepBar";
import BackArrowIcon from "../../../../common/icons/BackArrowIcon";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import TopInfoAndDropdown from "../TopInfoAndDropdown";
import { ComplyListBox } from "../complyStyled";
import IntegrationComplyPolicyPlan from "./IntegrationComplyPolicyPlan";
import IntegrationComplySummary from "./IntegrationComplySummary";

// Options for the obligation status dropdown
const obligationOptions = [
  { value: "all", label: "All" },
  { value: "1", label: "Pending" },
  { value: "2", label: "Submitted" },
  { value: "3", label: "Verified" },
  { value: "4", label: "On-Hold" },
  { value: "5", label: "Rejected" },
  { value: "6", label: "Deferred" },
];

const IntegrationJourneyComply = () => {
  const [tableData, setTableData] = useState({});
  const [summeryTable, setSummeryTable] = useState([]);
  const [metaData, setMetaData] = useState({});
  const [activeTab, setActiveTab] = useState({});
  const navigate = useNavigate();
  const [configData, setConfigData] = useState({});
  const [onboardingStageOptions, setOnboardingStageOptions] = useState({});
  const [searchParams] = useSearchParams();
  const [selectedStage, setSelectedStage] = useState({
    label: "All",
    value: 0,
  });
  const [selectedStatus, setSelectedStatus] = useState({
    value: "all",
    label: "All",
  });
  const [refreshData, setRefreshData] = useState(false);

  // tab code start
  const [tabsData, setTabsData] = useState([]);
  const [selectedTab, setSelectedTab] = useState({
    value: 1,
    label: "Summary",
    selected: true,
  });

  // Function to handle tab changes
  const changeTab = (id, status) => {
    const _tabsData = [...tabsData];
    const updatedData = _tabsData.map((tab) => {
      if (tab.value == id) {
        setSelectedTab(tab);
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    if (id != 1) {
      if (status) {
        let getStatusValue;
        if (status == "on_hold") {
          getStatusValue = {
            value: "4",
            label: "On-Hold'",
          };
        } else if (status == "over_due") {
          getStatusValue = {
            value: "1",
            label: "Pending",
          };
        } else {
          getStatusValue = obligationOptions.find((item) => {
            if (item.label.toLocaleLowerCase() == status.toLocaleLowerCase()) {
              return item;
            }
          });
        }
        setSelectedStatus(getStatusValue);
        getData(id, getStatusValue.value, selectedStage.value);
      } else {
        getData(id);
      }
    }
    setTabsData(updatedData);
  };

  // Fetch metadata and summary data on component mount
  useEffect(() => {
    getMeta();
    // getSummery();
  }, []);

  // Update onboarding stage options when metadata changes
  useEffect(() => {
    setOnboardingStageOptions(metaData?.mini_statge);
  }, [metaData]);

  // Function to fetch metadata
  const getMeta = async () => {
    const _id = searchParams.get("interest");
    const res = await apiCallPost(
      URLS.POST_CREATE_PLAN_META,
      { organisation_interest_id: _id },
      true
    );
    if (res?.data?.data) {
      setMetaData(res?.data?.data);
      if (res?.data?.data.vertical_type) {
        let tabs = [
          {
            value: 1,
            label: "Summary",
            selected: true,
          },
        ];
        res?.data?.data.vertical_type.map((item) => {
          tabs.push({ ...item, selected: false });
        });
        setTabsData(tabs);
      }
    }
  };

  // Function to fetch summary data
  const getSummery = async (id) => {
    const _id = searchParams.get("interest");
    const res = await apiCallPost(
      URLS.COMPLY_SUMMERY,
      {
        organisation_interest_id: _id,
        stage: id ? id : 0,
      },
      true
    );
    if (res?.status === 200) {
      setSummeryTable(res?.data?.data);
    }
  };

  // Function to fetch data based on selected tab, status, and stage
  const getData = async (id, status, view) => {
    const _id = searchParams.get("interest");
    let payload = {
      organisation_interest_id: _id,
      vertical_type: id,
      stage: view === 0 || view ? view : selectedStage.value,
      status: status
        ? status == "all"
          ? ""
          : status
        : selectedStatus.value == "all"
        ? ""
        : selectedStatus.value,
    };
    const res = await apiCallPost(URLS.COMPLY_PLAN_SET, payload, true);
    if (res?.data?.data) {
      let res2 = JSON.parse(JSON.stringify(res?.data?.data));
      let list = res?.data?.data?.list;
      if (list) {
        const rs = list?.filter((item) => item?.obligations.length != 0);
        res2.list = rs;
      }
      setTableData(res2);
    } else {
      setTableData({ header: [], list: [], adminHeader: [] });
    }
  };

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
            Manage Integration Journey - Comply
          </div>
          <div className="overflow-x-auto overflow-y-hidden hide-scrollbar">
            <StepBar
              previousStep1={true}
              currentStep1={false}
              previousStep2={true}
              currentStep2={false}
              previousStep3={false}
              currentStep3={true}
              previousStep4={false}
              currentStep4={false}
            />
          </div>
        </div>

        <TopInfoAndDropdown
          refreshData={refreshData}
          passData={(data) => setConfigData(data)}
        />

        <ComplyListBox className="rounded-[20px] p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full min-h-[400px]">
          <div className="relative flex flex-col lg:flex-row justify-between items-start gap-[8px] mb-1 lg:mb-24p">
            <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar w-full lg:w-auto">
              <nav className="tabs flex flex-auto gap-1 items-center relative lg:static shrink-0">
                <div className="absolute left-0 bottom-0 w-full border-b border-[#DDE2E4]"></div>
                {tabsData.map((tab) => {
                  return (
                    <button
                      key={tab.value}
                      id={tab.value ? tab.value : ""}
                      onClick={() => changeTab(tab.value)}
                      className={`${tab.disable && "disable"}   ${
                        tab.selected
                          ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                          : "font-normal"
                      } 
                    tab text-left relative text-colorDarkGrey py-10p hover:text-colorLightBlack focus:outline-none text-sm shrink-0`}
                    >
                      {tab.label !== "Generic" && tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="md:flex lg:flex-wrap items-center gap-[6px] w-[100%] md:w-auto">
              <div className="relative custom-select w-[100%] md:w-auto mb-[4px] md:mb-[0]">
                <DropdownInput
                  title="View by:"
                  name="filterDropdown"
                  placeholder="View by:"
                  value={selectedStage}
                  options={
                    onboardingStageOptions?.length
                      ? [{ label: "All", value: 0 }, ...onboardingStageOptions]
                      : []
                  }
                  className=""
                  onChange={(_selectedOption) => {
                    setSelectedStage(_selectedOption);
                    getSummery(_selectedOption.value);
                    getData(
                      selectedTab.value,
                      selectedStatus.value,
                      _selectedOption.value
                    );
                    setActiveTab(_selectedOption.value);
                  }}
                />
              </div>
              {selectedTab?.label !== "Summary" && (
                <div className="relative custom-select">
                  <DropdownInput
                    title="Status:"
                    name="filterDropdown"
                    placeholder="Status:"
                    value={selectedStatus}
                    options={obligationOptions}
                    className=""
                    onChange={(_selectedOption1) => {
                      setSelectedStatus(_selectedOption1);
                      getData(
                        selectedTab.value,
                        _selectedOption1.value,
                        selectedStage.value
                      );
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          <div id="panels" className="w-full">
            {selectedTab?.label === "Summary" ? (
              <div
                className={`panel-1 tab-content ${
                  selectedTab?.label === "Summary" ? "active" : ""
                }`}
              >
                <IntegrationComplySummary
                  summeryTable={summeryTable}
                  changeTab={changeTab}
                  metaData={metaData}
                  getSummery={getSummery}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  setSelectedStage={setSelectedStage}
                />
              </div>
            ) : (
              <div className={`panel-2 tab-content active`}>
                <IntegrationComplyPolicyPlan
                  tableData={tableData}
                  changeTab={changeTab}
                  metaData={metaData}
                  getData={() => getData(selectedTab.value)}
                  getSummery={getSummery}
                  refreshData={() => setRefreshData(!refreshData)}
                  configData={configData}
                />
              </div>
            )}
          </div>
        </ComplyListBox>
      </div>
    </div>
  );
};

export default IntegrationJourneyComply;
