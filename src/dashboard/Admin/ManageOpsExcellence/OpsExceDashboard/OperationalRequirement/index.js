import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import { ToastSucessMsg } from "../../../../../common/ToastMessages";
import Breadcrum from "../../../../../common/breadCrum";
import BackIcon from "../../../../../common/icons/BackIcon";
import { apiCallPost, fileCallPost } from "../../../../../utils/api";
import { URLS } from "../../../../../utils/endpoints";
import { ComplyListBox } from "../../../ManageInteration/complyStyled";
import OperationPolicy from "./OperationPolicy";
import InfoStrip from "./infoStrip/InfoStrip";

// Options for the status dropdown
const obligationOptions = [
  { value: "all", label: "All" },
  { value: "1", label: "Pending" },
  { value: "2", label: "Submitted" },
  { value: "3", label: "Verified" },
  { value: "4", label: "On-Hold" },
  { value: "5", label: "Rejected" },
  { value: "6", label: "Deferred" },
];
const OperationalRequirementOps = () => {
  const [tableData, setTableData] = useState({});
  const [remarkEdited, setRemarkEdited] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState({
    value: "all",
    label: "All",
  });
  const [showMore, setShowMore] = useState({
    isMore: false,
    indexId: -1,
    subIndexId: -1,
  });
  const [tableBody, setTableBody] = useState([]);
  const [tHead, setTHead] = useState([]);

  // Tab management state variables
  const [tabsData, setTabsData] = useState([]);
  const [holdValue, setHoldValue] = useState({
    isHold: false,
    action: "",
    org_interest_config_obligation_id: "",
    remark: "",
    subIndex: "",
  });
  const [uploadedFile, setUploadedFile] = useState("");
  const [isUploadedFileDeleted, setIsUploadedFileDeleted] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const selectedRow = location?.state;
  const organisation_id = selectedRow?.organisation_id;
  const organisation_interest_id = selectedRow?.organisation_interest_id;

  // Function to handle tab changes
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
    getData(id, selectedStatus?.value);

    setTabsData(updatedData);
  };

  // Fetch initial data on component mount
  useEffect(() => {
    (async () => {
      const vertical_type = await getMeta();
      await getData(vertical_type?.[0]?.value, "all");
    })();
  }, [0]);

  // Update table data when tableData or showMore changes
  useEffect(() => {
    const column = [];
    let tableHeaders = tableData?.header ? tableData?.header : [];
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

  // Fetch table data based on selected tab and status
  const getData = async (id, status) => {
    if (id != "") {
      const res = await apiCallPost(
        URLS.ADMIN_OPRATIONAL_COMPLY_PLAN_SET,
        {
          organisation_interest_id: organisation_interest_id,
          vertical_type: id,
          organisation_id: organisation_id,
          status: status
            ? status == "all"
              ? ""
              : status
            : selectedStatus.value == "all"
            ? ""
            : selectedStatus.value,
        },
        true
      );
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

  // Handle button click actions (submit, hold, etc.)
  const buttonClickHandler = async (
    action,
    org_interest_config_obligation_id,
    remarks = "",
    index,
    subIndex,
    plan_item_id
  ) => {
    let remark = String(remarks);
    if (action == "0" && remarkEdited == false) {
      setIsSuccess(false);
      setShowMsg("Please fill the remark");
      return;
    } else if (action == "0" && String(remark)?.trim() == "") {
      setIsSuccess(false);
      setShowMsg("Please fill the remark");
    } else {
      if (remarkEdited == false) {
        remark = "";
      }
      const formData = new FormData();

      formData.append(
        "compliance_org_interest_config_obligation_id",
        org_interest_config_obligation_id
      );

      formData.append(
        "compliance_org_interest_config_planitem_id",
        plan_item_id
      );

      formData.append("remarks", remark ? remark.toString() : "");
      formData.append("action", action);
      const uploadFile = uploadedFile
        ? uploadedFile
        : tableBody?.[index]?.["obligations"]?.[subIndex]?.[
            "remark_attachment_document_url"
          ];
      if (uploadFile) {
        formData.append("remark_attachment", uploadFile);
      }
      const res = await fileCallPost(
        URLS.ADMIN_OPRATIONAL_COMPLY_ACTION,
        formData,
        true
      );
      const message = res?.data?.data?.message;
      const currentTab = tabsData.filter((tab) => tab.selected);
      setRemarkEdited(false);
      if (res?.data?.status == "success") {
        setIsSuccess(true);
        setShowMsg(message);
        setUploadedFile("");
        setHoldValue({
          isHold: false,
          action: "",
          org_interest_config_obligation_id: "",
          remark: "",
          subIndex: "",
        });
        setIsUploadedFileDeleted(false);
        await getData(currentTab?.[0]?.value, selectedStatus.value);
      } else {
        setIsSuccess(false);
        setShowMsg(message);
      }
    }
  };

  // Handler to mark remarks as edited
  const setRemarkEditedHandler = async () => {
    setRemarkEdited(true);
  };

  // Update table body data
  const updateTableBody = (data) => {
    const newData = JSON.parse(JSON.stringify(data));
    setTableBody(newData);
  };

  // Delete uploaded file
  const deleteFile = async () => {
    setIsUploadedFileDeleted(true);
  };
  return (
    <>
      <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
        <div className="container1">
          <Breadcrum />
          <div className="flex items-center justify-between gap-1 mb-1 flex-wrap">
            <div className="font-bold text-xl leading-30p text-colorLightBlack">
              <span
                onClick={() => navigate(-1)}
                className="cursor-pointer mr-8p inline-block h-24p"
              >
                <BackIcon />
              </span>
              {selectedRow?.is_verify == 1 ? "Verify" : "View"} Operational
              Requirements
            </div>
          </div>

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
                    options={obligationOptions}
                    className=""
                    onChange={(_selectedOption1) => {
                      const currentTab = tabsData.filter((tab) => tab.selected);

                      setSelectedStatus(_selectedOption1);
                      getData(currentTab?.[0]?.value, _selectedOption1.value);
                    }}
                  />
                </div>
              </div>
            </div>

            <div id="panels" className="w-full">
              <div className={`panel-2 tab-content active`}>
                <OperationPolicy
                  buttonClickHandler={buttonClickHandler}
                  setHoldValue={setHoldValue}
                  holdValue={holdValue}
                  setRemarkEditedHandler={setRemarkEditedHandler}
                  showMore={showMore}
                  setShowMore={setShowMore}
                  tHead={tHead}
                  tableBody={tableBody}
                  updateTableBody={updateTableBody}
                  setuploadedFile={setUploadedFile}
                  isuplodedfileDeleted={isUploadedFileDeleted}
                  deleteFile={deleteFile}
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

export default OperationalRequirementOps;
