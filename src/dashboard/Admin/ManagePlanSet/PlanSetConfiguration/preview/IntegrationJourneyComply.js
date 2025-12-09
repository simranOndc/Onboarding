import { useEffect, useState } from "react";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import { apiCallPost } from "../../../../../utils/api";
import { URLS } from "../../../../../utils/endpoints";
import IntegrationComplyPolicyPlan from "./IntegrationComplyPolicyPlan";
import IntegrationComplySummary from "./IntegrationComplySummary";
import { PreviewBox } from "./complyStyled";

const IntegrationJourneyComply = ({ selectedUser }) => {
  // State to hold table data, summary table data, meta data,
  //active tab, selected stage, selected status, and refresh data flag
  const [tableData, setTableData] = useState({});
  const [summeryTable, setSummeryTable] = useState([]);
  const [metaData, setMetaData] = useState({});
  const [activeTab, setActiveTab] = useState({});
  const [selectedStage, setSelectedStage] = useState({
    label: "All",
    value: 0,
  });
  const [selectedStatus, setSelectedStatus] = useState([]);
  const [refreshData, setRefreshData] = useState(false);
  // tab code start
  const [tabsData, setTabsData] = useState([]);
  const [selectedTab, setSelectedTab] = useState({
    value: 1,
    label: "Summary",
    selected: true,
  });

  // Update selectedTab state when it changes
  useEffect(() => {
    setSelectedTab(selectedTab);
  }, [selectedTab]);

  // Function to handle tab changes
  const changeTab = (id, status, data) => {
    setSelectedStage({
      label: "All",
      value: 0,
    });
    const _tabsData = [...tabsData];
    const updatedData = _tabsData.map((tab) => {
      if (tab.value == id) {
        setSelectedTab(tab);
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });

    // Fetch data based on the selected tab
    if (id != 1) {
      if (status) {
        let getStatusValue = data?.statge?.find((item) => {
          if (item.label.toLocaleLowerCase() == status.toLocaleLowerCase()) {
            return item;
          }
        });
        setSelectedStage(getStatusValue);
        getData(id, getStatusValue?.value);
      } else {
        getData(id);
      }
    } else {
      getSummery();
    }
    setTabsData(updatedData);
  };

  // Fetch initial meta data and summary data
  useEffect(() => {
    getMeta();
    getSummery();
  }, []);

  // Function to fetch meta data
  const getMeta = async () => {
    const res = await apiCallPost(URLS.POST_CREATE_PLAN_META, {}, true);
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
      if (res?.data?.data?.statge) {
        let stages = [
          {
            value: "0",
            label: "All",
          },
        ];
        res?.data?.data.statge.map((item) => {
          stages.push(item);
        });
        setSelectedStatus(stages);
      }
    }
  };

  // Function to fetch summary data
  const getSummery = async () => {
    const res = await apiCallPost(
      URLS.PREVIEW_SUMMERY,
      {
        config_planset_id: selectedUser?.config_planset_id,
        configuration_id: selectedUser?.configuration_id,
      },
      true
    );
    if (res?.status === 200) {
      setSummeryTable(res?.data?.data?.summary);
    }
  };

  // Function to fetch data based on selected tab and status
  const getData = async (id, status) => {
    let payload = {
      config_planset_id: selectedUser?.config_planset_id,
      configuration_id: selectedUser?.configuration_id,
      vertical_type: id,
      stage: status === "0" || !status ? "" : status,
    };
    const res = await apiCallPost(URLS.PREVIEW_PLAN_SET, payload, true);
    if (res?.data?.data) {
      let res2 = JSON.parse(JSON.stringify(res?.data?.data));
      setTableData(res2);
    } else {
      setTableData({ header: [], list: [], adminHeader: [] });
    }
  };

  return (
    <PreviewBox className="rounded-[20px] p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full min-h-[400px]">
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
                  {selectedUser?.module === "Integrations Plan-Set"
                    ? tab.label !== "Generic" && tab.label
                    : tab.label}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="flex flex-wrap items-center gap-[6px]">
          {selectedTab?.label !== "Summary" && (
            <div className="relative custom-select">
              <DropdownInput
                title="View by:"
                name="filterDropdown"
                placeholder="View by:"
                value={selectedStage}
                options={selectedStatus || []}
                className=""
                onChange={(_selectedOption1) => {
                  setSelectedStage(_selectedOption1);
                  getData(selectedTab.value, _selectedOption1.value);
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
            />
          </div>
        )}
      </div>
    </PreviewBox>
  );
};

export default IntegrationJourneyComply;
