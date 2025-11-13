import moment from "moment";
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import BouncyLoader from "../../../common/BouncyLoader";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import BackArrowIcon from "../../../common/icons/BackArrowIcon";
import DropDownIcon from "../../../common/icons/DropDownIcon";
import InfoIcon from "../../../common/icons/InfoIcon";
import VerifiedTickIcon from "../../../common/icons/VerifiedTickIcon";
import CommonPopup from "../../../common/popup";
import SubmitBtn from "../../../common/submitBtn";
import { ToastMessages } from "../../../common/ToastMessages";
import { apiCallPost } from "../../../utils/api";
import { isEmpty, statusOptions, verticalOptions } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { ComplyListBox, LongSelect, StatusSelect } from "./complyStyled";
import IntegrationComplyPolicyPlan from "./IntegrationComplyPolicyPlan";
import TopInfoAndDropdown from "./TopInfoAndDropdown";
import { tailwindClass } from "./tailwindClasses";

// Loader states to distinguish between different loading contexts
const FILTERLOADER = "FILTER";
const SUBTABLELOADER = "SUBTABLE";
const { chipBtn } = tailwindClass;

function IntegrationJourney() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [refreshData, setRefreshData] = useState(false);
  const [configData, setConfigData] = useState({});
  const [selectVertical, setSelectVertical] = useState({
    label: "All",
    value: 0,
  });
  const [selectedStatus, setSelectedStatus] = useState({
    value: "all",
    label: "All",
  });
  const [tableData, setTableData] = useState({});
  const [stages, setStages] = useState([]);
  const [stage, setStage] = useState();
  const [activeIndex, setActiveIndex] = useState(null);
  const [matrixValue, setMatrixValue] = useState({});
  const [subscribeId, setSubscribeId] = useState("");
  const [isLoader, setIsLoader] = useState("");
  const [isChangeDate, setIsChangeDate] = useState(false);
  const [changeDates, setChangeDates] = useState([]);
  const [isSavedDates, setIsSavedDates] = useState(false);

  // Fetch initial data when the component mounts or when vertical selection changes
  useEffect(() => {
    getData(selectVertical.value);
  }, []);

  // Fetch and update data based on filters and loader context
  const getData = async (id, status, view, loader) => {
    setIsLoader(loader);
    const _id = searchParams.get("interest");
    let payload = {
      organisation_interest_id: _id,
      vertical_type: id,
      stage: view,
      status: status
        ? status == "all"
          ? "0"
          : status
        : selectedStatus.value == "all"
        ? "0"
        : selectedStatus.value,
    };
    const res = await apiCallPost(
      URLS.COMPLY_PLAN_SET,
      payload,
      true,
      !loader ? true : false
    );
    if (res?.data?.data) {
      let res2 = JSON.parse(JSON.stringify(res?.data?.data));
      let list = res?.data?.data?.list;
      setMatrixValue(res?.data?.data?.requirement_matrix);
      setStages(res?.data?.data?.stage_count);
      setSubscribeId(res?.data?.data?.subscriber_id);
      if (list) {
        const rs = list?.filter((item) => item?.obligations.length != 0);
        res2.list = rs;
      }
      setTableData(res2);
      setIsLoader("");
    } else {
      setTableData({ header: [], list: [], adminHeader: [] });
      setIsLoader("");
    }
  };

  // Toggle stage visibility and fetch data for the selected stage
  const handleToggle = (item, index) => {
    if (activeIndex === index) {
      setActiveIndex(null); // Close if the same section is clicked
    } else {
      setStage(item.stage_id);
      setActiveIndex(index); // Open the clicked section
      getData(
        selectVertical.value,
        selectedStatus.value,
        item.stage_id,
        "SUBTABLE"
      );
    }
  };

  const submitForm = async () => {
    const _changeDates = JSON.parse(JSON.stringify(changeDates));
    let _tempObj = [];
    for (let key in _changeDates) {
      _tempObj.push({
        org_interest_config_planitem_id: key,
        end_date: moment(_changeDates[key]).format("YYYY-MM-DD"),
      });
    }
    const payload = { data: _tempObj };
    const response = await apiCallPost(
      URLS.POST_CREATE_PLAN_SUBMIT_SET,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      setIsSavedDates(true);
      getData(selectVertical.value, selectedStatus.value, stage, "SUBTABLE");
      setChangeDates([]);
      setRefreshData(!refreshData);
      setIsChangeDate(false);
      setActiveIndex(null);
    }
  };

  const cancelBtn = () => {
    ToastMessages(
      `Are you sure you want to cancel changes`,
      "",
      "Cancel",
      "No",
      "Yes, Cancel"
    ).then(async (status) => {
      if (status === true) {
        setActiveIndex(null);
        setChangeDates([]);
        setIsChangeDate(false);
      }
    });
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
        </div>

        <TopInfoAndDropdown
          refreshData={refreshData}
          passData={(data) => setConfigData(data)}
          setIsChangeDate={() => {
            setIsChangeDate(true);
            setChangeDates([]);
          }}
        />
        <div className="mt-[1rem] relative flex flex-col lg:flex-row justify-between items-start gap-[8px] mb-1">
          <div className="flex flex-wrap text-[14px] gap-[10px]">
            <div className={`${chipBtn} text-[#E12E2E] bg-[#E12E2E]/[0.06]`}>
              <span className="font-normal">Pending: </span>
              <span className="font-bold ml-0.2">{matrixValue?.Pending}</span>
            </div>
            <div className={`${chipBtn} text-[#E12E2E] bg-[#E12E2E]/[0.06]`}>
              <span className="font-normal">Overdue: </span>
              <span className="font-bold ml-0.2">{matrixValue?.Overdue}</span>
            </div>
            <div className={`${chipBtn} text-[#00AEEF] bg-[#00AEEF]/[0.06]`}>
              <span className="font-normal">Submitted: </span>
              <span className="font-bold ml-0.2">{matrixValue?.Submitted}</span>
            </div>
            <div className={`${chipBtn} text-[#12B76A] bg-[#12B76A]/[0.06]`}>
              <span className="font-normal">Verified: </span>
              <span className="font-bold ml-0.2">{matrixValue?.Verified}</span>
            </div>
            <div className={`${chipBtn} text-[#333333] bg-[#333333]/[0.06]`}>
              <span className="font-normal">Deferred: </span>
              <span className="font-bold ml-0.2">{matrixValue?.Deferred}</span>
            </div>
          </div>
          <div className="md:flex lg:flex-wrap items-center gap-[12px] w-[100%] md:w-auto">
            <LongSelect className="relative custom-select w-[100%] md:w-auto mb-[4px] md:mb-[0]">
              <DropdownInput
                name="filterDropdown"
                placeholder="View by Vertical: "
                value={selectVertical}
                options={verticalOptions}
                className=""
                classNamePrefix="int-journey"
                onChange={(_selectedOption) => {
                  setActiveIndex(null);
                  getData(
                    _selectedOption.value,
                    selectedStatus.value,
                    "",
                    "FILTER"
                  );
                  setSelectVertical(_selectedOption);
                }}
              />
            </LongSelect>
            <StatusSelect className="relative custom-select">
              <DropdownInput
                name="filterDropdown"
                placeholder="Status:"
                value={selectedStatus}
                options={statusOptions}
                className=""
                classNamePrefix="int-journey"
                onChange={(_selectedOption1) => {
                  setSelectedStatus(_selectedOption1);
                  setActiveIndex(null);
                  getData(
                    selectVertical.value,
                    _selectedOption1.value,
                    "",
                    "FILTER"
                  );
                }}
              />
            </StatusSelect>
          </div>
        </div>
        <div className="flex justify-start items-start text-[400] text-[#838383] text-[14px] leading-[20px] mb-1">
          <InfoIcon />
          <span className="ml-[8px]">
            Please complete all pending requirements in stages: start by
            addressing the Plan & Build phase, then move to Verify readiness for
            Go-live Phase, and finally, to Go-live under observations. Following
            these steps will ensure smooth integration onto ONDC network.
          </span>
        </div>
        {isChangeDate && (
          <div className="flex justify-end items-end mb-[1rem] gap-1 w-full f-full">
            <SubmitBtn
              type="button"
              name={"Save Dates"}
              className={isEmpty(changeDates) && "disable"}
              onClickFunc={() => submitForm()}
            />
            <SubmitBtn
              type="button"
              name="Cancel"
              className={`button-outline`}
              onClickFunc={cancelBtn}
            />
          </div>
        )}

        <div className="w-full">
          {FILTERLOADER == isLoader ? (
            <BouncyLoader
              fullpage={false}
              className="mt-[10%] top-[0] left-[0] w-full h-[100%] !bg-[#fff] z-[9999] flex justify-center items-center opacity-50"
            />
          ) : (
            <div className="gap-12p flex flex-col border-0">
              {stages?.map((item, parentIndex) => (
                <div
                  className={`${
                    activeIndex === parentIndex
                      ? "border border-solid border-colorGreyLight"
                      : ""
                  }`}
                  key={item?.value}
                >
                  <div className="w-full h-[68px] flex justify-between cursor-pointer">
                    <button
                      className={`w-full ${
                        activeIndex === parentIndex
                          ? "border-none"
                          : "border border-solid border-colorGreyLight"
                      } px-1.5 py-1 rounded bg-colorWhite`}
                      onClick={() => handleToggle(item, parentIndex)}
                    >
                      <div className="text-sm text-colorGrey flex justify-between items-center">
                        <span className="font-bold max-sm:text-[10px]">
                          {item.name}
                        </span>
                        <div
                          className={`font-[400] flex justify-between ${
                            activeIndex !== parentIndex
                              ? "w-[60vw] md:w-[29%]"
                              : ""
                          }`}
                        >
                          {activeIndex !== parentIndex && (
                            <div className="max-sm:text-[10px] flex justify-between w-full pr-[8%]">
                              <div className="mr-[4px] font-normal">
                                <span className="text-colorGrey mr-[2px]">
                                  Completion Date:{" "}
                                </span>
                                {item?.completion_date ? (
                                  <>
                                    <span className="text-[#333333]">
                                      {moment(item?.completion_date).format(
                                        "DD/MM/YYYY"
                                      )}
                                    </span>
                                    &nbsp;
                                    <span className="whitespace-nowrap text-[#333333]">
                                      {item?.isCompleted ? "" : "(Expected)"}
                                    </span>
                                  </>
                                ) : (
                                  "-"
                                )}
                              </div>
                              {item?.isCompleted ? (
                                item?.isStageVerified && <VerifiedTickIcon />
                              ) : (
                                <span className="w-20p h-20p bg-bgDarkYellow inline-block text-center text-colorWhite rounded-full text-sm font-bold flex-shrink-0">
                                  {item?.count}
                                </span>
                              )}
                            </div>
                          )}
                          <div className="min-w-[20px]">
                            <DropDownIcon
                              color={"#00AEEF"}
                              className={`cursor-pointer ${
                                activeIndex === parentIndex ? "rotate-180" : ""
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                  {activeIndex === parentIndex && (
                    <>
                      {SUBTABLELOADER == isLoader ? (
                        <BouncyLoader
                          fullpage={false}
                          className="my-[5%] w-full h-[100%] flex justify-center items-center opacity-50"
                        />
                      ) : (
                        <div className="bg-colorWhite px-12p md:px-24p py-1 mt-[-20px] border-t-0 rounded-bl rounded-br">
                          <div className="text-colorGrey font-normal mb-[10px] text-[14px] leading-[20px]">
                            Subscriber Id:{" "}
                            <span className="font-bold text-sm text-colorGrey">
                              {subscribeId?.replace(/,/g, ", ") || "-"}
                              {/* When find comma it will add space so UI will break text for small screen */}
                            </span>
                          </div>

                          <ComplyListBox className="rounded-[20px] bg-colorWhite w-full pb-[2%]">
                            <div id="panels" className="w-full">
                              <div className={`panel-2 tab-content active`}>
                                <IntegrationComplyPolicyPlan
                                  tableData={tableData}
                                  getData={() =>
                                    getData(
                                      selectVertical.value,
                                      selectedStatus.value,
                                      stage,
                                      "SUBTABLE"
                                    )
                                  }
                                  getSummery={() => {}}
                                  refreshData={() =>
                                    setRefreshData(!refreshData)
                                  }
                                  configData={configData}
                                  isChangeDate={isChangeDate}
                                  setChangeDates={setChangeDates}
                                  changeDates={changeDates}
                                />
                              </div>
                            </div>
                          </ComplyListBox>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {isSavedDates && (
        <CommonPopup
          title={"Saved"}
          setShowInfo={setIsSavedDates}
          descriptionClass="justify-center flex"
          submitBtn={true}
        >
          <span>Plan dates has been saved successfully.</span>
        </CommonPopup>
      )}
    </div>
  );
}

export default IntegrationJourney;
