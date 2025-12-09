import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import { ToastSucessMsg } from "../../../../../common/ToastMessages";
import { apiCallPost, fileCallPost } from "../../../../../utils/api";
import { URLS } from "../../../../../utils/endpoints";
import { ComplyListBox } from "../../complyStyled";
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
const ObligationTab = () => {
  const [tableData, setTableData] = useState({});
  const [remarkEdited, setRemarkEdited] = useState(false);
  const [metaData, setMetaData] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [npListingStatus, setNpListingStatus] = useState("");
  const [selectedStage, setSelectedStage] = useState({
    value: "all",
    label: "All",
  });
  const [selectedStatus, setSelectedStatus] = useState({
    value: "all",
    label: "All",
  });
  const [onboardingStageOptions, setOnboardingStageOptions] = useState({});
  const [showMore, setShowMore] = useState({
    isMore: false,
    indexId: -1,
    subIndexId: -1,
  });
  const [tableBody, setTableBody] = useState([]);
  const [tHead, setTHead] = useState([]);
  // tab code start
  const [tabsData, setTabsData] = useState([]);
  const [activeTabID, setActiveTabID] = useState("");
  const [holdValue, setHoldValue] = useState({
    isHold: false,
    action: "",
    org_interest_config_obligation_id: "",
    remark: "",
    subIndex: "",
  });
  const [uplodedfile, setuploadedFile] = useState("");
  const [isuplodedfileDeleted, setuploadedFileDeleted] = useState(false);

  const [searchParams] = useSearchParams();
  const organisation_interest_id = searchParams.get("organisation_interest_id");
  const organisation_id = searchParams.get("organisation_id");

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

  useEffect(() => {
    let column = [];
    let tableHeaders = tableData?.adminHeader;
    let tableList = tableData?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        sortable: false,
      };

      column.push(obj);
    });
    setTHead(column);
  }, [tableData, showMore]);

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
      let payload = {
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
        let res2 = JSON.parse(JSON.stringify(res?.data?.data));
        let list = res?.data?.data?.list;
        if (list) {
          const rs = list?.filter((item) => item?.obligations.length != 0);
          res2.list = rs;
        }
        setTableData(res2);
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
    remarks = "",
    index,
    subIndex
  ) => {
    let remark = String(remarks);
    if (
      (action == "2" || action == "3" || action == "4" || action == "5") &&
      remarkEdited == false
    ) {
      setIsSuccess(false);
      setShowMsg("Please fill the remark");
    } else if (
      (action == "2" || action == "3" || action == "4" || action == "5") &&
      String(remark)?.trim() == ""
    ) {
      setIsSuccess(false);
      setShowMsg("Please fill the remark");
    } else {
      if (remarkEdited == false) {
        remark = "";
      }
      const formData = new FormData();

      formData.append(
        "org_interest_config_obligation_id",
        org_interest_config_obligation_id
      );

      formData.append("remarks", remark ? remark.toString() : "");
      formData.append("action", action);
      const uploadFile = uplodedfile
        ? uplodedfile
        : tableBody?.[index]?.["obligations"]?.[subIndex]?.[
            "remark_attachment_document_url"
          ];
      if (uploadFile) {
        formData.append("remark_attachment", uploadFile);
      }
      if (activeTabID === "deferred") {
        formData.append("is_deferred", true);
      }
      const res = await fileCallPost(URLS.POST_COMPLY_ACTION, formData, true);
      const message = res?.data?.data?.message;
      const currentTab = tabsData.filter((tab) => tab.selected);
      setRemarkEdited(false);
      if (res?.data?.status == "success") {
        getList();
        setIsSuccess(true);
        setShowMsg(message);
        setuploadedFile("");
        setHoldValue({
          isHold: false,
          action: "",
          org_interest_config_obligation_id: "",
          remark: "",
          subIndex: "",
        });
        setuploadedFileDeleted(false);
        await getData(
          currentTab?.[0]?.value,
          selectedStatus.value,
          selectedStage.value
        );
      } else {
        setIsSuccess(false);
        setShowMsg(message);
      }
    }
  };
  const setRemarkEditedHandler = async () => {
    setRemarkEdited(true);
  };

  useEffect(() => {
    getList();
  }, [organisation_id, organisation_interest_id]);

  const getList = async () => {
    const response = await apiCallPost(
      URLS.POST_PLAN_STATUS_DATA_ADMIN,
      {
        organisation_interest_id: organisation_interest_id,
        organisation_id: organisation_id,
      },
      true,
      true
    );
    if (response?.data?.status == "success") {
      setNpListingStatus(response?.data?.data || "");
    }
  };
  const updateTableBody = (data) => {
    const newData = JSON.parse(JSON.stringify(data));
    setTableBody(newData);
  };
  const deleteFile = async () => {
    setuploadedFileDeleted(true);
  };
  return (
    <>
      <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
        <div className="container1">
          <ObligationHeader />

          <InfoStrip
            selectedRow={{
              "organisations.organisation_name": tableData?.organisation_name,
              "roles.role_name": npListingStatus?.role_title,
              "categories.name": npListingStatus?.category_title,
              "transaction_types.name": npListingStatus?.transaction_type_title,
              "api_versions.version": npListingStatus?.api_version_title,
              expectedDate: npListingStatus?.expected_live_date,
            }}
            npListingStatus={npListingStatus?.onboarding_stage_text}
          />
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
              {/* Correction for verify-requirement-panel?organisation_interest_id */}
              <div className="md:flex lg:flex-wrap items-center gap-[6px] w-[100%] md:w-auto">
                <div className="relative custom-select w-[100%] md:w-auto mb-[4px] md:mb-[0]">
                  <DropdownInput
                    title="View by:"
                    name="filterDropdown"
                    placeholder="View by:"
                    value={selectedStage}
                    options={onboardingStageOptions}
                    className="filterDropdown"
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
                <div className="relative custom-select w-[100%] md:w-auto">
                  <DropdownInput
                    title="Status:"
                    name="filterDropdown"
                    placeholder="Status:"
                    value={selectedStatus}
                    options={obligationOptions}
                    className="filterDropdown"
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
                  buttonClickHandler={buttonClickHandler}
                  setHoldValue={setHoldValue}
                  holdValue={holdValue}
                  setRemarkEditedHandler={setRemarkEditedHandler}
                  showMore={showMore}
                  setShowMore={setShowMore}
                  tHead={tHead}
                  tableBody={tableBody}
                  updateTableBody={updateTableBody}
                  setuploadedFile={setuploadedFile}
                  isuplodedfileDeleted={isuplodedfileDeleted}
                  deleteFile={deleteFile}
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

export default ObligationTab;
