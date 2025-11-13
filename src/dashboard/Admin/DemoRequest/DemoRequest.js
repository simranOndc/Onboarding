import moment from "moment";
import React, { useEffect, useState, useContext } from "react";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import Breadcrum from "../../../common/breadCrum";
import AcceptIcon from "../../../common/icons/AcceptIcon";
import BackIcon from "../../../common/icons/BackIcon";
import JoinLinkIcon from "../../../common/icons/JoinLinkIcon";
import MoreIcon from "../../../common/icons/MoreIcon";
import RejectIcon from "../../../common/icons/RejectIcon";
import RescheduleIcon from "../../../common/icons/RescheduleIcon";
import TimerIconBlue from "../../../common/icons/TimerIconBlue";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import BookDemoPopup from "../../User/BookDemoRequest/BookDemoPopup";
import JoinLink from "../../User/BookDemoRequest/JoinLink";
import DemoRequestAcceptPopup from "./DemoRequestAcceptPopup";
import DemoRequestRejectPopup from "./DemoRequestRejectPopup";
import {
  DemoRequestHistoryTable,
  DemoRequestListTable,
  DemoRequestTable,
  DemoRequestTableList,
} from "./styled";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import CommonPopup from "../../../common/popup";

const MAIN = "main";
const ACTIVITY_HISTORY = "activity-history";
const DEMO_REQUEST_LIST = "demo-request-list";
const ACCEPT_SLOT = "accept-slot";
const REJECT_SLOT = "reject-slot";
const JOIN_LINK = "join-link";
const RESCHEDULE = "reschedule";
const APPROVE = "approve";
const REJECT_DEMO = "reject-demo";

const DemoRequest = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [tableHead1, setTableHead1] = useState([]);
  const [tableBody1, setTableBody1] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [kebabHeight, setKebabHeight] = useState(0);
  const [currentPage, setCurrentPage] = useState(MAIN);
  const [activePopup, setActivePopup] = useState("");
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedInterest, setSelectedInterest] = useState({});
  const [selectedRequest, setSelectedRequest] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [resetSearch, setResetSearch] = useState(false);

  const [viewWorkflow, setViewWorkflow] = useState(false);

  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    getDemoInterestList();
  }, []);

  useEffect(() => {
    if (currentPage === MAIN) {
      getDemoInterestList();
    } else if (currentPage === DEMO_REQUEST_LIST) {
      getDemoRequestList();
    } else if (currentPage === ACTIVITY_HISTORY) {
      getDemoRequestList(selectedInterest, "activity");
    }
  }, [debouncedQuery]);

  useEffect(() => {
    setResetSearch(!resetSearch);
  }, [currentPage]);

  const openPopup = (selected) => {
    setActivePopup(selected);
    setIsMoreItem(false);
    document.body.classList.add("overflow-hidden");
  };

  const closePopup = () => {
    setActivePopup("");
    document.body.classList.remove("overflow-hidden");
  };

  const getDemoInterestList = async () => {
    const payload = {
      search: debouncedQuery || "",
    };
    const response = await apiCallPost(
      URLS.ADMIN_DEMO_INTEREST_LIST,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      const column = [];
      let tableHeads = response?.data?.data?.header;
      let tableList = response?.data?.data?.list;
      if (tableList) {
        setTableBody(tableList);
      }
      if (tableHeads[0]?.key !== "#") {
        tableHeads.unshift({ title: "#", key: "#" });
      }
      tableHeads?.map((item) => {
        let obj = {
          name: item.title,
          selector: (data, index) => {
            if (item.title == "#") {
              return index + 1;
            } else if (item.key == "updated_at") {
              return data.updated_at
                ? moment(data.updated_at).format("DD/MM/YYYY, H:mm")
                : "";
            } else if (item.key === "demo_count") {
              return (
                <p
                  onClick={() => {
                    setCurrentPage(DEMO_REQUEST_LIST);
                    setSelectedInterest(data);
                    getDemoRequestList(data);
                  }}
                  className="cursor-pointer text-colorDarkBlue underline"
                >
                  {data[item.key]}
                </p>
              );
            } else {
              return data[item.key];
            }
          },
        };
        column.push(obj);
      });
      setTableHead(column);
    }
  };

  const getDemoRequestList = async (
    selected = selectedInterest,
    activityTab = false
  ) => {
    const payload = {
      organisation_id: selected?.organisation_id || "",
      search: debouncedQuery || "",
      role_id: selected.role_id,
      category_id: selected.category_id,
      transaction_type_id: selected.transaction_type_id,
      api_version_id: selected.api_version_id,
    };
    if (activityTab) {
      payload.status = [3, 4, 5];
    }
    const url = activityTab
      ? URLS.ADMIN_DEMO_ACTIVITY_HISTORY
      : URLS.ADMIN_DEMO_REQUEST_LIST;
    const data = await apiCallPost(url, payload, true);
    if (data.status === 200 && data.data.data) {
      tableRendrer(data.data.data, activityTab);
    }
  };

  const tableRendrer = async (dataSet, activityTab) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody1(tableList);
    }
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "S.No", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => {
          if (item.key == "#") {
            return index + 1;
          } else if (item.key == "status") {
            return data?.status_text;
          } else {
            return data[item.key];
          }
        },
        cell: (data, index) => contentRenderer(data, item, index),
        sortable: item.key == "raised_by" ? false : true,
      };
      column.push(obj);
    });
    if (!activityTab) {
      column.push({
        name: "Action",
        selector: (singleItem) => {
          let disableMoreIcon = false;
          if (
            !singleItem?.actions?.accept_slot &&
            !singleItem?.actions?.approve_demo &&
            !singleItem?.actions?.join_link &&
            !singleItem?.actions?.re_schedule &&
            !singleItem?.actions?.reject_demo &&
            !singleItem?.actions?.reject_slot
          ) {
            disableMoreIcon = true;
          }

          return (
            <>
              <div
                className={`cursor-pointer ml-4p ${
                  disableMoreIcon && "disable"
                }`}
                onClick={(e) => handleMoreItem(e, singleItem)}
              >
                <MoreIcon />
              </div>
            </>
          );
        },
      });
    }
    setTableHead1(column);
  };

  const contentRenderer = (data, item, index) => {
    if (item.key == "status") {
      return (
        <p className={getStagingColor(data.status_text)}>{data.status_text}</p>
      );
    } else if (item?.key === "slot_date") {
      const date = data?.date ? moment(data?.date).format("DD/MM/YYYY") : "";
      const time = data?.time || "";
      let temp = time?.split("-");
      let _time =
        temp?.[0] && temp?.[1]
          ? moment(temp[0], ["HH:mm"]).format("hh:mm A") +
            " - " +
            moment(temp[1], ["HH:mm"]).format("hh:mm A")
          : "";
      return date && time && `${date}, ${_time}`;
    } else if (item.key == "#") {
      return index + 1;
    } else if (item?.key === "title") {
      return <div dangerouslySetInnerHTML={{ __html: data[item.key] }}></div>;
    } else {
      return data[item.key];
    }
  };

  const handleMoreItem = (e, data) => {
    setSelectedRequest(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 20);
    document.body.classList.toggle("overflow-hidden");
  };

  const handlePageChange = () => {
    if (currentPage === ACTIVITY_HISTORY) {
      setCurrentPage(DEMO_REQUEST_LIST);
      getDemoRequestList();
    } else if (currentPage === DEMO_REQUEST_LIST) {
      setCurrentPage(MAIN);
      getDemoInterestList();
    }
  };

  const handleActivityHistory = () => {
    setCurrentPage(ACTIVITY_HISTORY);
    getDemoRequestList(selectedInterest, "activity");
  };

  const handelWorkflow = () => {
    setViewWorkflow(!viewWorkflow);
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex flex-wrap pb-1 justify-between gap-1">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          Demo Requests
        </div>
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        {currentPage !== MAIN && (
          <div className="mb-2 border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center">
            <div className="relative py-10p mx-1">
              <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  Role -
                </span>
                <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
                  {selectedInterest?.role_name || ""}
                </span>
              </div>
            </div>
            <div className="relative py-10p mx-1">
              <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  Domain -
                </span>
                <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
                  {selectedInterest?.category_name || ""}
                </span>
              </div>
            </div>
            <div className="relative py-10p mx-1">
              <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  Transaction Type -
                </span>
                <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
                  {selectedInterest?.transaction_type_name || ""}
                </span>
              </div>
            </div>
            <div className="relative py-10p mx-1">
              <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  API -
                </span>
                <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
                  {selectedInterest?.api_version_name || ""}
                </span>
              </div>
            </div>
          </div>
        )}
        <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-8p">
          <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-2 md:leading-1.5">
            {currentPage !== MAIN && (
              <span
                onClick={() => handlePageChange()}
                className="cursor-pointer mr-8p inline-block h-24p"
              >
                <BackIcon />
              </span>
            )}{" "}
            {currentPage === ACTIVITY_HISTORY
              ? "Activity History"
              : "Request Listings"}
          </span>
          <div className="flex flex-wrap justify-between relative w-full md:w-auto gap-8p">
            {currentPage === DEMO_REQUEST_LIST && (
              <div
                onClick={() => handleActivityHistory()}
                className="rounded bg-bgDarkBlue/10 text-colorDarkBlue min-w-[87px] gap-x-4p flex justify-between items-center font-bold px-8p text-sm cursor-pointer h-36p"
              >
                <TimerIconBlue />
                Activity History
              </div>
            )}
            {currentPage !== MAIN && (
              <div
                className="text-sm font-bold text-colorDarkBlue md:mx-8p py-8p cursor-pointer w-full md:w-auto"
                onClick={handelWorkflow}
              >
                View Workflow
              </div>
            )}
            <div className="flex flex-col relative w-full md:w-auto">
              <SearchField
                label="Search here... "
                className="input-h-36"
                resetSearch={resetSearch}
                debouncedQuery={debouncedQuery}
                setDebouncedQuery={setDebouncedQuery}
              />
            </div>
          </div>
        </div>
        {currentPage === MAIN ? (
          <DemoRequestTable>
            <TableCrud
              tHead={tableHead}
              tBody={tableBody}
              expandableRows={false}
              className="demoRequest border border-colorGreyLight rounded-lg"
            />
          </DemoRequestTable>
        ) : currentPage === DEMO_REQUEST_LIST ? (
          <DemoRequestListTable>
            <TableCrud
              tHead={tableHead1}
              tBody={tableBody1}
              expandableRows={false}
              className="demoRequestList border border-colorGreyLight rounded-lg"
            />
          </DemoRequestListTable>
        ) : currentPage === ACTIVITY_HISTORY ? (
          <DemoRequestHistoryTable>
            <TableCrud
              tHead={tableHead1}
              tBody={tableBody1}
              expandableRows={false}
              className="demoRequestHistory border border-colorGreyLight rounded-lg"
            />
          </DemoRequestHistoryTable>
        ) : (
          ""
        )}

        {activePopup && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {activePopup === ACCEPT_SLOT ? (
          <DemoRequestAcceptPopup
            setShowMsg={setShowMsg}
            setIsSuccess={setIsSuccess}
            closePopup={() => closePopup()}
            getDemoRequestList={() => getDemoRequestList()}
            innerSelectedItem={selectedRequest}
          />
        ) : activePopup === REJECT_SLOT ||
          activePopup === APPROVE ||
          activePopup === REJECT_DEMO ? (
          <DemoRequestRejectPopup
            setShowMsg={setShowMsg}
            setIsSuccess={setIsSuccess}
            closePopup={() => closePopup()}
            getDemoRequestList={() => getDemoRequestList()}
            innerSelectedItem={selectedRequest}
            activePopup={activePopup}
            REJECT_SLOT={REJECT_SLOT}
            APPROVE={APPROVE}
            REJECT_DEMO={REJECT_DEMO}
          />
        ) : activePopup === JOIN_LINK ? (
          <JoinLink
            closePopup={() => closePopup()}
            innerSelectedItem={selectedRequest}
          />
        ) : activePopup === RESCHEDULE ? (
          <BookDemoPopup
            title="Reschedule"
            submitButtonName="Submit"
            closePopup={() => closePopup()}
            innerSelectedItem={selectedRequest}
            getExpandedList={() => getDemoRequestList()}
            adminPopup={true}
            setShowMsg={setShowMsg}
            setIsSuccess={setIsSuccess}
          />
        ) : (
          ""
        )}

        {showMsg && (
          <ToastSucessMsg
            msgData={showMsg}
            isSuccess={isSuccess}
            setState={setShowMsg}
          />
        )}
      </div>

      {/* Handling kebab menu*/}
      {isMoreItem ? (
        <>
          <span
            className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
            onClick={() => {
              setIsMoreItem(false);
              document.body.classList.remove("overflow-hidden");
            }}
          ></span>
          <DemoRequestTableList
            innerWidth={window.innerWidth}
            coorX={coorX}
            coorY={coorY}
            kebabHeight={kebabHeight}
            className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
          >
            {selectedRequest?.actions?.accept_slot && (
              <div
                className={`${
                  getPermission?.can_edit ? "" : "disable"
                } px-12p py-12p flex items-center font-normal cursor-pointer`}
                onClick={() => openPopup(ACCEPT_SLOT)}
              >
                <span className="mr-8p min-w-0">{<AcceptIcon />}</span>
                Accept
              </div>
            )}
            {selectedRequest?.actions?.reject_slot && (
              <div
                onClick={() => openPopup(REJECT_SLOT)}
                className={`${
                  getPermission?.can_edit ? "" : "disable"
                } px-12p py-12p flex items-center font-normal cursor-pointer`}
              >
                <span className="mr-8p min-w-0">{<RejectIcon />}</span>
                Reject Slot
              </div>
            )}
            {selectedRequest?.actions?.approve_demo && (
              <div
                onClick={() => openPopup(APPROVE)}
                className={`${
                  getPermission?.can_edit ? "" : "disable"
                } px-12p py-12p flex items-center font-normal cursor-pointer`}
              >
                <span className="mr-8p min-w-0">{<AcceptIcon />}</span>
                Approve
              </div>
            )}
            {selectedRequest?.actions?.reject_demo && (
              <div
                onClick={() => openPopup(REJECT_DEMO)}
                className={`${
                  getPermission?.can_edit ? "" : "disable"
                } px-12p py-12p flex items-center font-normal cursor-pointer`}
              >
                <span className="mr-8p min-w-0">{<RejectIcon />}</span>
                Reject Demo
              </div>
            )}
            {selectedRequest?.actions?.re_schedule && (
              <div
                onClick={() => openPopup(RESCHEDULE)}
                className={`${
                  getPermission?.can_edit ? "" : "disable"
                } px-12p py-12p flex items-center font-normal cursor-pointer`}
              >
                <span className="mr-8p min-w-0">{<RescheduleIcon />}</span>
                Reschedule
              </div>
            )}
            {selectedRequest?.actions?.join_link && (
              <div
                onClick={() => openPopup(JOIN_LINK)}
                className="px-12p py-12p flex items-center font-normal cursor-pointer"
              >
                <span className="mr-8p min-w-0">{<JoinLinkIcon />}</span>
                Join Link
              </div>
            )}
          </DemoRequestTableList>
        </>
      ) : null}

      {viewWorkflow && (
        <CommonPopup
          setShowInfo={setViewWorkflow}
          className="md:max-w-[600px]"
          title={"Workflow"}
          submitBtn={true}
          btnOne="Close"
          handleClosePopup={() => setViewWorkflow(false)}
        >
          <div className="w-full text-center">
            <img
              src="/img/view-workflow.png"
              alt="workflow"
              className="mx-auto"
            />
          </div>
        </CommonPopup>
      )}
    </div>
  );
};

export default DemoRequest;
