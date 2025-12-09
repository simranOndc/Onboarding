import { useEffect, useState } from "react";

import { ComplyListBox } from "../../complyStyled";

import { useLocation, useSearchParams } from "react-router-dom";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import { ToastSucessMsg } from "../../../../../common/ToastMessages";
import { apiCallPost } from "../../../../../utils/api";
import { URLS } from "../../../../../utils/endpoints";
import ObligationHeader from "../ObligationHeader";
import InfoStrip from "../infoStrip/InfoStrip";
import ObligationPolicy from "./ObligationPolicy";
const obligationOptions = [
  { value: "all", label: "All" },
  { value: "1", label: "Pending" },
  { value: "2", label: "Submitted" },
  { value: "3", label: "Verified" },
  { value: "4", label: "On-Hold" },
  { value: "5", label: "Rejected" },
  { value: "6", label: "Deferred" },
];
const ObligationTabLive = () => {
  const [tableData, setTableData] = useState({});
  const [metaData, setMetaData] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const [selectedStage, setSelectedStage] = useState({
    value: "all",
    label: "All",
  });
  const [selectedStatus, setSelectedStatus] = useState({
    value: "all",
    label: "All",
  });
  const [onboardingStageOptions, setOnboardingStageOptions] = useState({});

  // tab code start
  const [tabsData, setTabsData] = useState([]);
  const [activeTabID, setActiveTabID] = useState("");
  const [holdValue, setHoldValue] = useState({
    isHold: false,
    action: "",
    org_interest_config_obligation_id: "",
    remark: "",
  });
  const [showMore, setShowMore] = useState({
    isMore: false,
    indexId: -1,
    subIndexId: -1,
  });
  const [searchParams] = useSearchParams();
  const organisation_interest_id = searchParams.get("organisation_interest_id");
  const organisation_id = searchParams.get("organisation_id");
  const location = useLocation();
  const selectedRow = location?.state;
  const changeTab = (id) => {
    setShowMore({
      isMore: false,
      indexId: -1,
      subIndexId: -1,
    });
    const _tabsData = [...tabsData];
    const updatedData = _tabsData.map((tab) => {
      if (tab.value === id) {
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setActiveTabID(id);
    getData(id, selectedStatus?.value, selectedStage?.value);

    setTabsData(updatedData);
  };

  // tab code end
  useEffect(() => {
    (async () => {
      const vertical_type = await getMeta();
      await getData(vertical_type?.[0]?.value, "all", "all");
    })();
  }, [0]);
  useEffect(() => {
    const obj = [
      {
        value: "all",
        label: "All",
      },
    ];
    const mini_statge = metaData?.mini_statge;
    const newarr = obj?.concat(mini_statge);

    setOnboardingStageOptions(newarr);
  }, [metaData]);
  const getMeta = async () => {
    const res = await apiCallPost(URLS.POST_CREATE_PLAN_META, {}, true);
    if (res?.data?.data) {
      setMetaData(res?.data?.data);
      if (res?.data?.data.vertical_type) {
        let vertical_type = res?.data?.data.vertical_type;
        if (vertical_type) {
          const updatedData = vertical_type.map((tab, index) => {
            if (index === 0) {
              return { ...tab, selected: true };
            } else {
              return { ...tab, selected: false };
            }
          });
          updatedData.push({ label: "Deferred", value: "deferred" });
          setTabsData(updatedData);
          return updatedData;
        }
      }
    } else {
      let errorMessage = res?.response?.data?.error?.message?.err_msg;
      setIsSuccess(false);
      setShowMsg(errorMessage);
    }
  };

  const getData = async (id, status, stage) => {
    if (id != "") {
      const payload = {
        organisation_interest_id: organisation_interest_id,
        vertical_type: id,
        organisation_id: organisation_id,
        stage: stage
          ? stage == "all"
            ? ""
            : stage
          : selectedStatus.value == "all"
          ? ""
          : selectedStatus.value,
        status: status
          ? status == "all"
            ? ""
            : status
          : selectedStatus.value == "all"
          ? ""
          : selectedStatus.value,
      };
      if (id === "deferred") {
        payload.vertical_type = null;
        payload.is_deferred = 1;
      }
      const res = await apiCallPost(URLS.ADMIN_COMPLY_PLAN_SET, payload, true);
      if (res?.data?.data) {
        setTableData(res?.data?.data);
      } else {
        let errorMessage = res?.response?.data?.error?.message?.err_msg;
        setIsSuccess(false);
        setShowMsg(errorMessage);
      }
    }
  };

  const buttonClickHandler = async (
    action,
    org_interest_config_obligation_id,
    remark = ""
  ) => {
    if (
      (action == "2" || action == "3" || action == "4" || action == "5") &&
      (remark == null || remark == "" || remark == undefined)
    ) {
      setIsSuccess(false);
      setShowMsg("Please fill the remark");
    } else {
      const payload = {
        org_interest_config_obligation_id: org_interest_config_obligation_id,
        action: action,
        remarks: remark ? remark.toString() : "",
      };
      if (activeTabID === "deferred") {
        payload.is_deferred = true;
      }
      const res = await apiCallPost(URLS.POST_COMPLY_ACTION, payload, true);
      const message = res?.data?.data?.message;
      const currentTab = tabsData.filter((tab) => tab.selected);
      if (res?.data?.status == "success") {
        //  call api again;
        setIsSuccess(true);
        setShowMsg(message);
        await getData(currentTab?.[0]?.value, "all", "all");
      } else {
        setIsSuccess(false);
        setShowMsg(message);
      }
    }
  };
  return (
    <>
      <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
        <div className="container1">
          <ObligationHeader />
          <InfoStrip selectedRow={selectedRow} />

          <ComplyListBox className="rounded-[20px] p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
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
              <div className="flex flex-wrap items-center gap-[6px]">
                <div className="relative custom-select">
                  <DropdownInput
                    title="View by:"
                    name="filterDropdown"
                    placeholder="View by:"
                    value={selectedStage}
                    options={onboardingStageOptions}
                    className=""
                    defaultValue={{ value: "all", label: "All" }}
                    onChange={(_selectedOption) => {
                      const currentTab = tabsData.filter((tab) => tab.selected);
                      setSelectedStage(_selectedOption);
                      getData(
                        currentTab?.[0]?.value,
                        selectedStatus.value,
                        _selectedOption.value
                      );
                    }}
                  />
                </div>
                <div className="relative custom-select">
                  <DropdownInput
                    title="Status:"
                    name="filterDropdown"
                    placeholder="Status:"
                    value={selectedStatus}
                    options={obligationOptions}
                    className=""
                    onChange={(_selectedOption1) => {
                      const currentTab = tabsData.filter((tab) => tab.selected);

                      setSelectedStatus(_selectedOption1);
                      getData(
                        currentTab?.[0]?.value,
                        _selectedOption1.value,
                        selectedStage.value
                      );
                    }}
                  />
                </div>
              </div>
            </div>

            <div id="panels" className="w-full">
              <div className={`panel-2 tab-content active`}>
                <ObligationPolicy
                  tableData={tableData}
                  changeTab={changeTab}
                  metaData={metaData}
                  buttonClickHandler={buttonClickHandler}
                  setHoldValue={setHoldValue}
                  holdValue={holdValue}
                  showMore={showMore}
                  setShowMore={setShowMore}
                  is_deferred={activeTabID === "deferred" ? true : false}
                />
              </div>
            </div>
          </ComplyListBox>
        </div>
      </div>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
    </>
  );
};

export default ObligationTabLive;
