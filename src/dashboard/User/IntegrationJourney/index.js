import moment from "moment";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import BouncyLoader from "../../../common/BouncyLoader";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import BackArrowIcon from "../../../common/icons/BackArrowIcon";
import DropDownIcon from "../../../common/icons/DropDownIcon";
// import InfoIcon from "../../../common/icons/InfoIcon";
// import VerifiedTickIcon from "../../../common/icons/VerifiedTickIcon";
import CommonPopup from "../../../common/popup";
import SubmitBtn from "../../../common/submitBtn";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import { apiCallPost } from "../../../utils/api";
import {
  DISABLE_CONFIG,
  // getStagingColor,
  isEmpty,
  MANAGE_USER,
  REGISTRY_INFO,
  SERVICE_PROVIDER,
  statusOptions,
  // verticalOptions,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { ComplyListBox, StatusSelect } from "./complyStyled";
import IntegrationComplyPolicyPlan from "./IntegrationComplyPolicyPlan";
import TopInfoAndDropdownV2 from "./TopInfoAndDropdownV2";
import ServiceProvider from "./ServiceProvider";
import ManageUser from "./ManageUser";
import RegistryInfo from "./RegistryInfo";
// import TopInfoAndDropdown from "./TopInfoAndDropdown";
import RaiseIssueBtn from "../../../common/RaiseIssueBtn/index";

// Loader states to distinguish between different loading contexts
const FILTERLOADER = "FILTER";
const SUBTABLELOADER = "SUBTABLE";
// const { chipBtn } = tailwindClass;

function IntegrationJourney() {
  const [searchParams] = useSearchParams();
  const configurationId = searchParams.get("configId");
  const interestId = searchParams.get("interest");

  const navigate = useNavigate();

  const [refreshData, setRefreshData] = useState(false);
  const [configData, setConfigData] = useState({});
  const selectVertical = {
    label: "All",
    value: 0,
  };
  const [selectedStatus, setSelectedStatus] = useState({
    value: "all",
    label: "All",
  });
  const [tableData, setTableData] = useState({});
  const [stages, setStages] = useState([]);
  const [stage, setStage] = useState();
  const [activeIndex, setActiveIndex] = useState(null);
  // const [matrixValue, setMatrixValue] = useState({});
  const [defMatrixValue, setDefMatrixValue] = useState({});
  // const [subscribeId, setSubscribeId] = useState("");
  const [isLoader, setIsLoader] = useState("");
  const [isChangeDate, setIsChangeDate] = useState(false);
  const [changeDates, setChangeDates] = useState([]);
  const [isSavedDates, setIsSavedDates] = useState(false);
  const [isDeffered, setIsDeffered] = useState(false);

  const [activePage, setActivePage] = useState("");
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (activePage == DISABLE_CONFIG && interestId) {
      disableConfig(interestId);
    }
  }, [activePage, interestId]);

  // Fetch initial data when the component mounts or when vertical selection changes
  useEffect(() => {
    getData(selectVertical.value);
  }, []);

  useEffect(() => {
    if (defMatrixValue?.deferred_count || defMatrixValue?.deferred_count == 0) {
      scrollToSection();
    }
  }, [defMatrixValue]);

  // Fetch and update data based on filters and loader context
  const getData = async (id, status, view, loader) => {
    setIsLoader(loader);
    const _id = searchParams.get("interest");
    let payload = {
      organisation_interest_id: _id,
      vertical_type: id,
      status: status
        ? status == "all"
          ? "0"
          : status
        : selectedStatus.value == "all"
        ? "0"
        : selectedStatus.value,
    };
    if (view?.is_deferred) {
      payload.is_deferred = view?.is_deferred;
    } else {
      payload.stage = view?.stage_id;
    }
    const res = await apiCallPost(
      URLS.COMPLY_PLAN_SET,
      payload,
      true,
      !loader ? true : false
    );
    if (res?.data?.data) {
      let res2 = JSON.parse(JSON.stringify(res?.data?.data));
      let list = res?.data?.data?.list;
      // setMatrixValue(res2?.requirement_matrix);
      if (view?.is_deferred) {
        setDefMatrixValue({
          ...res2?.deferred_requirement_matrix,
          deferred_count: res2?.deferred_count,
        });
        setIsDeffered(view?.is_deferred || false);
      } else {
        setDefMatrixValue({});
        setIsDeffered(false);
      }
      let _array = [];
      res2?.stage_count?.forEach((item) => {
        _array.push(item);
      });
      setStages(_array);
      // setSubscribeId(res2?.subscriber_id);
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
      setIsDeffered(false);
      setActiveIndex(null); // Close if the same section is clicked
      setDefMatrixValue({});
    } else {
      setIsDeffered(item?.is_deferred || false);
      setStage(item);
      setActiveIndex(index); // Open the clicked section
      getData(selectVertical.value, selectedStatus.value, item, "SUBTABLE");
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

  const scrollToSection = () => {
    window.scrollTo(0, document.body.scrollHeight);
  };

  const disableConfig = async (id) => {
    const msgData = `Are you sure you want to disable this Configuration?`;
    const title = "Disable";
    const yesBtn = `Yes, disable`;
    ToastMessages(msgData, false, title, "No", yesBtn).then(async (status) => {
      if (status === true) {
        let payload = {
          organisation_interest_id: id,
          status: 0,
        };
        const response = await apiCallPost(
          URLS.INTEGRATION_STATUS_UPDATE,
          payload,
          true
        );
        const data = response?.data?.data;
        if (data) {
          navigate(-1);
          setIsSuccess(true);
          const msg = `Your configuration has been disabled successfully.`;
          setShowMsg(msg);
          document.body.classList.remove("overflow-hidden");
        }
      } else {
        setActivePage("");
        document.body.classList.remove("overflow-hidden");
      }
    });
  };

  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <RaiseIssueBtn
        callFrom="integration"
        id={+searchParams.get("interest")}
      />

      <div className="container">
        <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
          <div className="font-bold text-xl text-colorLightBlack">
            <span
              onClick={() => navigate(-1)}
              className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorGreyLight mr-12p text-center leading-18p rounded"
            >
              <BackArrowIcon />
            </span>
            Manage Integration Tasks
          </div>
        </div>

        <TopInfoAndDropdownV2
          refreshData={refreshData}
          passData={(data) => setConfigData(data)}
          setIsChangeDate={() => {
            setIsChangeDate(true);
            setChangeDates([]);
          }}
          setActivePage={setActivePage}
        />
        {activePage == SERVICE_PROVIDER && (
          <ServiceProvider
            setActivePage={setActivePage}
            configurationId={configurationId}
            interestId={interestId}
            setIsSuccess={setIsSuccess}
            setShowMsg={setShowMsg}
          />
        )}
        {activePage == MANAGE_USER && (
          <ManageUser
            setActivePage={setActivePage}
            rowList={configData}
            interestId={interestId}
            setIsSuccess={setIsSuccess}
            setShowMsg={setShowMsg}
          />
        )}

        {activePage == REGISTRY_INFO && (
          <RegistryInfo setActivePage={setActivePage} rowList={configData} />
        )}

        <div className="mt-[1rem] relative flex flex-col lg:flex-row justify-end items-start gap-[8px] mb-1">
          {/* <div className="flex flex-wrap text-[14px] gap-[10px]">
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
            <div
              onClick={() => {
                setActiveIndex(3);
                setIsDeffered(true);
                getData(
                  selectVertical.value,
                  selectedStatus.value,
                  { is_deferred: true },
                  "SUBTABLE"
                );
              }}
              className={`${chipBtn} text-[#333333] bg-[#333333]/[0.06] cursor-pointer`}
            >
              <span className="font-normal">Deferred: </span>
              <span className="font-bold ml-0.2">{matrixValue?.Deferred}</span>
            </div>
          </div> */}
          <div className="md:flex lg:flex-wrap items-center gap-[12px] w-[100%] md:w-auto">
            {/* <LongSelect className="relative custom-select w-[100%] md:w-auto mb-[4px] md:mb-[0]">
              <DropdownInput
                title="View by Vertical"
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
            </LongSelect> */}
            <StatusSelect className="relative custom-select text-left">
              <DropdownInput
                title="View:"
                name="filterDropdown"
                placeholder="View:"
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
        {/* <div className="flex justify-start items-start text-[400] text-[#838383] text-[14px] leading-[20px] mb-1">
          <InfoIcon />
          <span className="ml-[8px]">
            Please complete all pending requirements in stages: start by
            addressing the Plan & Build phase, then move to Verify readiness for
            Go-live Phase, and finally, to Go-live under observations. Following
            these steps will ensure smooth integration onto ONDC network.
          </span>
        </div> */}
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
                <>
                  <div
                    className={`${
                      activeIndex === parentIndex
                        ? `${
                            defMatrixValue?.deferred_count ||
                            defMatrixValue?.deferred_count == 0
                              ? "mb-[266px]"
                              : ""
                          } border border-solid border-colorGreyLight`
                        : ""
                    }`}
                    key={item?.stage_id}
                  >
                    <div
                      className={`w-full h-[68px] flex justify-between cursor-pointer ${
                        item?.subTitle && "max-sm:h-[100px]"
                      }`}
                    >
                      <button
                        className={`w-full ${
                          activeIndex === parentIndex
                            ? "border-none"
                            : "border border-solid border-colorGreyLight"
                        } px-1.5 py-1 rounded bg-colorWhite`}
                        onClick={() => handleToggle(item, parentIndex)}
                      >
                        <div className="pb-[4px] text-sm max-sm:text-[10px] text-colorGrey flex justify-between items-center">
                          <div className="flex flex-col items-start">
                            <div className="font-bold">{item.name}</div>
                            {item?.subTitle && <div>{item?.subTitle}</div>}
                          </div>

                          <div
                            className={`font-[400] flex 
                              ${
                                activeIndex !== parentIndex || item?.is_deferred
                                  ? ""
                                  : // ? "w-[60vw] md:w-[29%]"
                                    ""
                              }
                            `}
                          >
                            {(activeIndex !== parentIndex ||
                              item?.is_deferred) && (
                              <div className="max-sm:text-[10px] flex justify-between pr-[8%]">
                                <div className="mr-[4px] font-normal">
                                  {/* <span className="text-colorGrey mr-[2px]">
                                    {item?.is_deferred
                                      ? "Status: "
                                      : "Completion Date: "}
                                  </span> */}
                                  {/* {item?.is_deferred &&
                                    (isDeffered ? (
                                      (defMatrixValue?.deferred_count ||
                                        defMatrixValue?.deferred_count == 0) &&
                                      `${configData?.onboarding_stage_text} with deferred items and count`
                                    ) : (
                                      <div
                                        className={
                                          getStagingColor(
                                            configData?.onboarding_stage_text
                                          ) + " text-[#333333] lg:inline"
                                        }
                                      >
                                        {configData?.onboarding_stage_text}
                                      </div>
                                    ))} */}
                                  {/* {item?.completion_date &&
                                  !item?.is_deferred ? (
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
                                    ""
                                  )} */}
                                </div>
                                {
                                  !item?.stage_id && isDeffered && 
                                    // (isDeffered ? (
                                    //   (defMatrixValue?.deferred_count ||
                                    defMatrixValue?.deferred_count && (
                                      <span className="w-20p h-20p mr-[32px] bg-[#FF0000] inline-block text-center text-colorWhite rounded-full text-sm font-bold flex-shrink-0">
                                        {defMatrixValue?.deferred_count}
                                      </span>
                                    )
                                  // ) : item?.count != 0 ? (
                                  //   <span className="w-20p h-20p  mr-[32px] bg-[#FF0000] inline-block text-center text-colorWhite rounded-full text-sm font-bold flex-shrink-0">
                                  //     {item?.count || 0}
                                  //   </span>
                                  // ) : (
                                  //   <span className="w-20p h-20p mr-[32px]">
                                  //     <VerifiedTickIcon />
                                  //   </span>
                                  // )
                                  // )
                                }

                                {item?.stage_id &&
                                  // (item?.isCompleted ? (
                                  //   item?.isStageVerified && (
                                  //     <span className="w-20p h-20p mr-[32px]">
                                  //       <VerifiedTickIcon />
                                  //     </span>
                                  //   )
                                  // ) : (
                                  item?.count != 0 && (
                                    <span className="w-20p h-20p mr-[32px] bg-[#FF0000] inline-block text-center text-colorWhite rounded-full text-sm font-bold flex-shrink-0">
                                      {item?.count}
                                    </span>
                                  )}
                                {/* // ))} */}
                              </div>
                            )}
                            <div className="min-w-[20px]">
                              <DropDownIcon
                                color={"#00AEEF"}
                                className={`cursor-pointer ${
                                  activeIndex === parentIndex
                                    ? "rotate-180"
                                    : ""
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
                          <div
                            className={`bg-colorWhite px-12p md:px-24p py-1 mt-[-20px] border-t-0 rounded-bl rounded-br`}
                          >
                            {/* {activeIndex == 3 ? (
                              <div className="flex flex-wrap text-[14px] gap-[10px] mb-[0.75rem]">
                                <div
                                  className={`${chipBtn} text-[#E12E2E] bg-[#E12E2E]/[0.06]`}
                                >
                                  <span className="font-normal">Pending: </span>
                                  <span className="font-bold ml-0.2">
                                    {defMatrixValue?.Pending}
                                  </span>
                                </div>
                                <div
                                  className={`${chipBtn} text-[#00AEEF] bg-[#00AEEF]/[0.06]`}
                                >
                                  <span className="font-normal">
                                    Submitted:{" "}
                                  </span>
                                  <span className="font-bold ml-0.2">
                                    {defMatrixValue?.Submitted}
                                  </span>
                                </div>
                              </div>
                            ) :null} */}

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
                                    isDeffered={isDeffered}
                                  />
                                </div>
                              </div>
                            </ComplyListBox>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  {item.stage_id === 3 && (
                    <div className="border border-solid border-[#838383] my-12p"></div>
                  )}
                </>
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
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          time={10000}
        />
      )}
    </div>
  );
}

export default IntegrationJourney;
