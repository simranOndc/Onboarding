import { useEffect, useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import CompliancesPlan from "./CompliancesPlan";
import { AdminConfigCompBox } from "./styled";

const status = [
  { value: "", label: "All" },
  { value: "1", label: "Pending" },
  { value: "2", label: "Submitted" },
  { value: "3", label: "Verified" },
];

const ConfigurationComplianceAdmin = ({ dataSet, getDetails }) => {
  const [tableData, setTableData] = useState({});
  const [metaData, setMetaData] = useState({});
  const [refreshData, setRefreshData] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState({
    value: "",
    label: "All",
  });

  // tab code start
  const [tabsData, setTabsData] = useState([]);
  const [selectedTab, setSelectedTab] = useState({
    value: 2,
    label: "Policy",
    selected: true,
  });

  const changeTab = (id) => {
    const _tabsData = [...tabsData];
    const updatedData = _tabsData.map((tab) => {
      if (tab.value === id) {
        setSelectedTab(tab);
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    getData({ vertical_type: id, status: selectedStatus.value });
    setTabsData(updatedData);
  };

  useEffect(() => {
    getMeta();
    if (dataSet.status) {
      let findDtatus = status.find((val) => val.value == dataSet.status);
      setSelectedStatus(findDtatus);
    }
  }, [dataSet]);

  const getMeta = async () => {
    const res = await apiCallPost(URLS.POST_CREATE_PLAN_META, {}, true);
    if (res?.data?.data) {
      setMetaData(res?.data?.data);
      if (res?.data?.data.vertical_type) {
        let tabs = [];
        res?.data?.data.vertical_type.map((item) => {
          if (item.value == dataSet.vertical_type) {
            setSelectedTab(item);
          }
          tabs.push({
            ...item,
            selected: item.value == dataSet.vertical_type,
          });
        });
        setTabsData(tabs);
        if (tabs.length) {
          getData();
        }
      }
    }
  };

  const getData = async (dataPayload = {}) => {
    let payload = {
      organisation_id: dataSet.organisation_id,
      organisation_interest_id: dataSet.organisation_interest_id,
      vertical_type: dataPayload.vertical_type
        ? dataPayload.vertical_type
        : dataSet.vertical_type,
      module: dataSet.module,
      status:
        dataPayload?.status !== undefined
          ? dataPayload?.status
          : dataSet.status,
    };
    const res = await apiCallPost(URLS.ADMIN_COMPLIANCE_PLANSET, payload, true);
    if (res?.status == 200) {
      setTableData(res?.data?.data);
    } else {
      setTableData({ header: [], list: [], adminHeader: [] });
    }
  };
  return (
    <AdminConfigCompBox className="rounded-[20px] p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full min-h-[400px]">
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
                  {dataSet?.module
                    ? tab.label
                    : tab.label !== "Generic" && tab.label}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="flex flex-wrap items-center gap-[6px]">
          <div className="relative custom-select">
            <DropdownInput
              title="Status:"
              name="filterDropdown"
              placeholder="Status:"
              value={selectedStatus}
              options={status}
              className=""
              onChange={(_selectedOption1) => {
                setSelectedStatus(_selectedOption1);
                getData({
                  vertical_type: selectedTab.value,
                  status: _selectedOption1.value,
                });
              }}
            />
          </div>
        </div>
      </div>

      <div id="panels" className="w-full">
        <div className={`panel-2 tab-content active`}>
          <CompliancesPlan
            tableData={tableData}
            metaData={metaData}
            getData={() => {
              getData({
                vertical_type: selectedTab.value,
                status: selectedStatus.value,
              });
              getDetails();
            }}
            refreshData={() => setRefreshData(!refreshData)}
            dataSet={dataSet}
            tabsData={tabsData}
          />
        </div>
      </div>
    </AdminConfigCompBox>
  );
};

export default ConfigurationComplianceAdmin;
