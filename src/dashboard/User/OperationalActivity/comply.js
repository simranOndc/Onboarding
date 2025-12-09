import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import BackArrowIcon from "../../../common/icons/BackArrowIcon";
import { apiCallPost } from "../../../utils/api";
import { statusOptions } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { ComplyListBox } from "../IntegrationCreatePlan/complyStyled";
import ComplyRequirements from "./complyRequirements";
import RaiseIssueBtn from "../../../common/RaiseIssueBtn";

const ComplyOperationalActivity = () => {
  const [tableData, setTableData] = useState({});
  const [metaData, setMetaData] = useState({});
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedStatus, setSelectedStatus] = useState({
    value: "all",
    label: "All",
  });

  const [tabsData, setTabsData] = useState([]);
  const [details, setDetails] = useState({});
  const [selectedTab, setSelectedTab] = useState({
    value: "2",
    label: "Policy",
    selected: true,
  });
  const changeTab = (id) => {
    const _tabsData = [...tabsData];
    const updatedData = _tabsData.map((tab) => {
      if (tab.value == id) {
        setSelectedTab(tab);
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    getData(id);

    setTabsData(updatedData);
  };

  useEffect(() => {
    getMeta();
    getData(2);
  }, []);

  // fetch meta
  const getMeta = async () => {
    const res = await apiCallPost(URLS.POST_CREATE_PLAN_META, {}, true);
    if (res?.data?.data) {
      setMetaData(res?.data?.data);
      if (res?.data?.data.vertical_type) {
        let tabs = [];
        res?.data?.data.vertical_type.map((item, key) => {
          tabs.push({ ...item, selected: key == 0 ? true : false });
        });
        setTabsData(tabs);
      }
    }
  };

  // fetch Data
  const getData = async (id, status) => {
    const _id = searchParams.get("id");
    let payload = {
      organisation_interest_id: _id,
      vertical_type: id,
      status: status
        ? status == "all"
          ? ""
          : status
        : selectedStatus.value == "all"
        ? ""
        : selectedStatus.value,
    };
    const res = await apiCallPost(URLS.OPERTIONAL_PLANSET, payload, true);
    if (res?.data?.data) {
      setTableData(res?.data?.data);
      setDetails(
        res?.data?.data?.detail
          ? res?.data?.data?.detail
          : {
              role: "Buyer",
              category: "log",
              transaction_type: "all",
              api_version: "1.2.0",
            }
      );
    } else {
      setTableData({ header: [], list: [], adminHeader: [] });
    }
  };

  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <RaiseIssueBtn callFrom="operation" id={+searchParams.get("id")} />
      <div className="container">
        <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
          <div className="font-bold text-xl text-colorLightBlack">
            <span
              onClick={() => navigate(-1)}
              className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorGreyLight mr-12p text-center leading-18p rounded"
            >
              <BackArrowIcon />
            </span>
            Comply Operational Requirements
          </div>
          <div className="overflow-x-auto overflow-y-hidden hide-scrollbar"></div>
          <div className="mb-1 border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center justify-between">
            <div className="flex flex-wrap">
              <div className="text-sm font-bold text-[#484D68] flex  py-10p mx-1">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  Role -
                </span>
                <span className="inline-flex">{details?.role}</span>
              </div>
              <div className="text-sm font-bold text-[#484D68] flex  py-10p mx-1">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  Category -
                </span>
                <span className="inline-flex">{details?.category}</span>
              </div>
              <div className="text-sm font-bold text-[#484D68] flex py-10p mx-1">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  Transaction Type -
                </span>
                <span className="inline-flex">{details?.transaction_type}</span>
              </div>
              <div className="text-sm font-bold text-[#484D68] flex py-10p mx-1">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  API -
                </span>
                <span className="inline-flex">{details?.api_version}</span>
              </div>
            </div>
          </div>
        </div>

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
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="flex lg:flex-wrap items-center gap-[6px]">
              <div className="relative custom-select">
                <DropdownInput
                  title="Status:"
                  name="filterDropdown"
                  placeholder="Status:"
                  value={selectedStatus}
                  options={statusOptions}
                  className=""
                  onChange={(_selectedOption) => {
                    setSelectedStatus(_selectedOption);
                    getData(selectedTab.value, _selectedOption?.value);
                  }}
                />
              </div>
            </div>
          </div>

          <div id="panels" className="w-full">
            <div className={`panel-2 tab-content active`}>
              <ComplyRequirements
                tableData={tableData}
                changeTab={changeTab}
                metaData={metaData}
                getData={() => getData(selectedTab.value)}
              />
            </div>
          </div>
        </ComplyListBox>
      </div>
    </div>
  );
};

export default ComplyOperationalActivity;
