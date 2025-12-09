import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BackArrowIcon from "../../../../common/icons/BackArrowIcon";
import { ConfigCompBox } from "./styled";
import { tailwind } from "./tailwind";

import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import CompliancesPlan from "./CompliancesPlan";
import TopInfoAndDropdown from "./TopInfoAndDropdown";

// Status options for filtering
const status = [
  { value: "all", label: "All" },
  { value: "1", label: "Pending" },
  { value: "2", label: "Submitted" },
  { value: "3", label: "Verified" },
];

const ConfigurationCompliance = () => {
  // Extracting styles from tailwind
  const {
    css_3,
    css_4,
    css_5,
    css_6,
    css_7,
    css_8,
    css_9,
    css_10,
    css_11,
    css_12,
    css_13,
  } = tailwind;
  const navigate = useNavigate();
  const [tableData, setTableData] = useState({});
  const [metaData, setMetaData] = useState({});
  const [refreshData, setRefreshData] = useState(false);
  const [tabsData, setTabsData] = useState([]);
  const location = useLocation();
  const backData = location.state;
  const [vertical, setVertical] = useState(backData?.vertical_type || 2);
  const [selectedStatus, setSelectedStatus] = useState({
    value: backData?.selectedStatus?.value,
    label: backData?.selectedStatus?.label,
  });
  const [pinkStrip, setPinkStrip] = useState({});

  // Fetch metadata and summary data on component mount
  useEffect(() => {
    getMeta();
    getSummery();
  }, []);

  // Fetch metadata for the compliance configuration
  const changeTab = (id) => {
    setVertical(id);
    const _tabsData = [...tabsData];
    const updatedData = _tabsData.map((tab) => {
      if (tab.value === id) {
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsData(updatedData);
    getData(selectedStatus, updatedData);
  };

  // Fetch metadata for the compliance configuration
  const getMeta = async () => {
    const res = await apiCallPost(URLS.POST_CREATE_PLAN_META, {}, true);
    if (res?.data?.data) {
      setMetaData(res?.data?.data);
      if (res?.data?.data.vertical_type) {
        let tabs = [];
        res?.data?.data.vertical_type.map((item) => {
          tabs.push({
            ...item,
            selected: item.value == backData?.vertical_type ? true : false,
          });
        });
        setTabsData(tabs);
      }
    }
  };

  // Fetch summary data for the compliance configuration
  const getSummery = async () => {
    const res = await apiCallPost(
      URLS.COMPLIANCE_CONFIGURATION,
      {
        organisation_interest_id: backData?.organisation_interest_id, // What ever u have
        vertical_type: vertical, // required 2 is policy
        status: selectedStatus.value == "all" ? "" : selectedStatus.value, // Which cell you click except view button like: backData?.status
        module: backData?.module, // if have module like: backData?.module
      },
      true
    );
    if (res?.status === 200) {
      // setSummeryTable(res?.data?.data);
      let _res = JSON.parse(JSON.stringify(res?.data?.data));
      setTableData(_res);
    } else {
      setTableData({ header: [], list: [], adminHeader: [] });
    }
  };

  // Fetch data based on selected status and tab
  const getData = async (
    _selectedStatus = selectedStatus,
    _tabsData = tabsData
  ) => {
    // const _id = searchParams.get("interest");
    const _vertical_type = _tabsData.filter((item) => item.selected)[0];
    let payload = {
      organisation_interest_id: backData?.organisation_interest_id, // What ever u have
      vertical_type: _vertical_type?.value, // required 2 is policy
      status: _selectedStatus.value == "all" ? "" : _selectedStatus.value, // Which cell you click except view button
      module: backData?.module, // if have module like: backData?.module
    };
    const res = await apiCallPost(URLS.COMPLIANCE_CONFIGURATION, payload, true);
    if (res?.data?.data) {
      let res2 = JSON.parse(JSON.stringify(res?.data?.data));
      setTableData(res2);
    } else {
      setTableData({ header: [], list: [], adminHeader: [] });
    }
  };

  // Fetch pink strip data
  const getDataPinkData = async () => {
    let payload = {
      organisation_interest_id: backData?.organisation_interest_id,
      module: backData?.module,
    };
    const res = await apiCallPost(
      URLS.COMPLIANCE_SUMMARY_SUPPORT,
      payload,
      true
    );
    if (res?.data?.data) {
      const _data = res?.data?.data;
      setPinkStrip({
        role_title: _data?.role_title,
        category_title: _data?.category_title,
        transaction_type_title: _data?.transaction_type_title,
        api_version_title: _data?.api_version_title,
        totalGreenCount: _data?.totalGreenCount,
        totalOrangeCount: _data?.totalOrangeCount,
        totalRedCount: _data?.totalRedCount,
      });
    }
  };

  // Fetch pink strip data on component mount
  useEffect(() => {
    getDataPinkData();
  }, []);

  // Redirect if no backData
  if (backData === null) {
    navigate("/manage-compliances");
  }

  return (
    <div className={css_4}>
      <div className="container">
        <div className={css_5}>
          <div className={css_6}>
            <span onClick={() => navigate(-1)} className={css_7}>
              <BackArrowIcon />
            </span>
            Manage Compliance -{" "}
            {backData?.module === 0
              ? "Integration Compliance"
              : "Live operational Compliance"}
          </div>
        </div>
        <TopInfoAndDropdown metaData={backData} pinkStrip={pinkStrip} />
        <ConfigCompBox className={css_3}>
          <div className={css_8}>
            <div className={css_9}>
              <nav className={css_10}>
                <div className={css_11}></div>
                {tabsData.map((tab) => {
                  return (
                    <button
                      key={tab.value}
                      id={tab.value ? tab.value : ""}
                      onClick={() => changeTab(tab.value)}
                      className={`${tab.disable && "disable"}   ${
                        tab.selected ? css_13 : "font-normal"
                      } 
                    ${css_12}`}
                    >
                      {backData?.activeTabData?.key === "integrationSummary"
                        ? tab.label !== "Generic" && tab.label
                        : tab.label}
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
                    getData(_selectedOption1);
                  }}
                />
              </div>
            </div>
          </div>

          <div id="panels" className="w-full">
            <div className={`panel-2 tab-content active`}>
              <CompliancesPlan
                tableData={tableData}
                changeTab={changeTab}
                metaData={metaData}
                getData={() => getData()}
                getSummery={getSummery}
                refreshData={() => setRefreshData(!refreshData)}
                getDataPinkData={getDataPinkData}
              />
            </div>
          </div>
        </ConfigCompBox>
      </div>
    </div>
  );
};

export default ConfigurationCompliance;
