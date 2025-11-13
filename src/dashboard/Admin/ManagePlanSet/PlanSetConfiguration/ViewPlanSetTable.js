import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import BackIcon from "../../../../common/icons/BackIcon";
import DeleteIconOutline from "../../../../common/icons/DeleteIconOutline";
import EditIconGrey from "../../../../common/icons/EditIconGrey";
import EnableUserIcon from "../../../../common/icons/EnableUserIcon";
import EyeShow from "../../../../common/icons/EyeShow";
import MoreIcon from "../../../../common/icons/MoreIcon";
import TickWcircleOutline from "../../../../common/icons/TickWcircleOutline";
import TableCrud from "../../../../common/tableCrud";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import { getStagingColor } from "../../../../utils/common";
import { PlanTableListPopup, ViewPlanSetList } from "../style/styled";
import ClonePlanSetPopup from "./ClonePlanSetPopup";
import InactivePopup from "./InactivePopup";
import PreviewPopup from "./PreviewPopup";
import ViewConfigurationPopup from "./ViewConfigurationPopup";

const ViewPlanSetTable = ({
  backHandler,
  selectedItem,
  tableData,
  getData = () => {},
  editHandler = () => {},
  handelDeletePlanset,
  publishHandler,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [kebabHeight, setKebabHeight] = useState(0);
  const [selectedRow, setSelectedRow] = useState({});

  const [isClonePlanSetPopup, setIsClonePlanSetPopup] = useState(false);
  const [isInactivePopup, setIsInactivePopup] = useState(false);
  const [isConfigurationPopup, setIsConfigurationPopup] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPreviewPopup, setIsPreviewPopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  const handelConfigurationPopup = () => {
    setIsConfigurationPopup(!isConfigurationPopup);
    if (!isConfigurationPopup) {
      setIsMoreItem(false);
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const handelInactivePopup = () => {
    setIsInactivePopup(!isInactivePopup);
    if (!isInactivePopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const setChildToParentValue = (value) => {
    setIsPreviewPopup(value);
    setIsConfigurationPopup(value);
    setIsClonePlanSetPopup(value);
    setIsInactivePopup(value);
  };

  const handelBackViewPlanSetList = () => {
    backHandler();
  };

  useEffect(() => {
    tableRendrer();
  }, [tableData, isMoreItem]);

  const handleMoreItem = (e, data) => {
    setSelectedRow(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 4 + 40);
    document.body.classList.toggle("overflow-hidden");
  };

  const tableRendrer = () => {
    const column = [];
    let tableHeaders = tableData?.header ? tableData?.header : [];
    if (tableHeaders.length && tableHeaders[0].key !== "sno") {
      tableHeaders.unshift({ title: "S.No.", key: "sno" });
    }
    let tableList = tableData?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => {
          if (item.key == "sno") {
            return index + 1;
          } else if (item?.key == "status_text") {
            return (
              <div className={getStagingColor(data.statusText)}>
                {data.statusText}
              </div>
            );
          } else if (item?.key == "created_by_text") {
            return data.createdName;
          } else if (item?.key == "updated_by_text") {
            return data.updatedName;
          } else if (item?.key == "updated_at") {
            return moment(data?.updated_at).format("DD/MM/YYYY");
          } else if (item?.key == "published_at") {
            return moment(data?.published_at).format("DD/MM/YYYY");
          } else {
            return data[item.key];
          }
        },
        sortable: false,
      };

      column.push(obj);
    });
    column.push({
      name: "Plan-Set",
      selector: (singleItem) => (
        <div
          className="text-colorDarkBlue text-sm font-bold cursor-pointer"
          onClick={() => handelPreviewPopup(singleItem)}
        >
          Preview
        </div>
      ),
    });
    column.push({
      name: "Actions",
      selector: (singleItem) => (
        <>
          <div
            className="cursor-pointer"
            onClick={(e) => handleMoreItem(e, singleItem)}
          >
            <MoreIcon />
          </div>
          {isMoreItem ? (
            <>
              <span
                className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
                onClick={() => {
                  setIsMoreItem(false);
                  document.body.classList.remove("overflow-hidden");
                }}
              ></span>
              <PlanTableListPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                kebabHeight={kebabHeight}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[140px] right-40p"
              >
                {selectedRow.status == 1 ? (
                  <div
                    className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                      !getPermission?.can_edit && "disable"
                    }`}
                    onClick={handelInactivePopup}
                  >
                    <span className="mr-8p shrink-0">{<EnableUserIcon />}</span>
                    Mark Inactive
                  </div>
                ) : null}

                {selectedRow?.status == 2 ? (
                  <div
                    className="px-12p py-12p flex items-center font-normal cursor-pointer"
                    onClick={() => {
                      setIsMoreItem(false);
                      document.body.classList.remove("overflow-hidden");
                      publishHandler(selectedRow);
                    }}
                  >
                    <span className="mr-8p shrink-0">
                      {<TickWcircleOutline />}
                    </span>
                    Publish
                  </div>
                ) : null}

                <div
                  onClick={() => {
                    editHandler({ ...selectedItem, ...selectedRow }, true);
                    setIsMoreItem(false);
                    document.body.classList.remove("overflow-hidden");
                  }}
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                    !getPermission?.can_edit && "disable"
                  }`}
                >
                  <span className="mr-8p shrink-0">{<EditIconGrey />}</span>
                  Edit Plan-Set
                </div>

                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  onClick={handelConfigurationPopup}
                >
                  <span className="mr-8p shrink-0">{<EyeShow />}</span>
                  View
                </div>
                {selectedRow.status == 2 ? (
                  <div
                    className={`px-12p py-12p flex items-center font-normal cursor-pointer ${
                      !getPermission?.can_delete && "disable"
                    }`}
                    onClick={() => {
                      handelDeletePlanset(selectedRow);
                      setIsMoreItem(false);
                    }}
                  >
                    <span className="mr-8p shrink-0">
                      {<DeleteIconOutline />}
                    </span>
                    Delete
                  </div>
                ) : null}
              </PlanTableListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const handelPreviewPopup = (data) => {
    setIsPreviewPopup(!isPreviewPopup);
    setSelectedUser(data);
    if (!isPreviewPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const inactiveHandler = (message) => {
    getData();
    document.body.classList.remove("overflow-hidden");
    setIsMoreItem(false);
    setIsInactivePopup(false);
    setIsSuccess(true);
    setShowMsg(message);
  };
  return (
    <>
      <div className="font-bold text-base lg:text-xl leading-30p text-colorLightBlack mb-1">
        Map Plan-Set to Configuration
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex items-center font-bold text-base text-colorLightBlack mb-1">
          <span
            className=" shrink-0 cursor-pointer mr-8p"
            onClick={handelBackViewPlanSetList}
          >
            <BackIcon />
          </span>
          {/* Mapped Requirements List */}
          View Plan-Set List
        </div>
        <div className="mb-1 border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center justify-between ">
          <div className="flex flex-wrap ">
            <div className="relative py-10p mx-1">
              <div className="text-sm font-bold text-[#484D68] flex">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  Role:
                </span>
                <span className="inline-flex">{selectedItem?.role_name}</span>
              </div>
            </div>
            <div className="relative py-10p mx-1">
              <div className="text-sm font-bold text-[#484D68] flex">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  Domain:
                </span>
                <span className="inline-flex">
                  {selectedItem?.category_name}
                </span>
              </div>
            </div>
            <div className="relative py-10p mx-1">
              <div className="text-sm font-bold text-[#484D68] flex">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  Transaction Type:
                </span>
                <span className="inline-flex">
                  {selectedItem?.transaction_name}
                </span>
              </div>
            </div>
            <div className="relative py-10p mx-1">
              <div className="text-sm font-bold text-[#484D68] flex">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  API:
                </span>
                <span className="inline-flex">{selectedItem?.version}</span>
              </div>
            </div>
          </div>
          {selectedItem?.module && (
            <div className="relative py-10p mx-1">
              <div className="text-sm font-bold text-[#484D68] flex">
                <span className="text-colorGrey font-normal mr-10p shrink-0">
                  Type:
                </span>
                <span className="inline-flex">{selectedItem?.module}</span>
              </div>
            </div>
          )}
        </div>
        <ViewPlanSetList>
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            expandableRows={false}
            className="view-plset-list border border-colorGreyLight rounded-lg"
          />
        </ViewPlanSetList>
      </div>

      {isClonePlanSetPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isClonePlanSetPopup && (
        <ClonePlanSetPopup setChildToParentValue={setChildToParentValue} />
      )}
      {isInactivePopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isInactivePopup && (
        <InactivePopup
          setChildToParentValue={setChildToParentValue}
          selectedRow={selectedRow}
          inactiveHandler={inactiveHandler}
        />
      )}
      {isPreviewPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isPreviewPopup && (
        <PreviewPopup
          setChildToParentValue={setChildToParentValue}
          selectedUser={selectedUser}
        />
      )}
      {isConfigurationPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isConfigurationPopup && (
        <ViewConfigurationPopup
          setChildToParentValue={setChildToParentValue}
          selectedData={selectedRow}
          planSetView={true}
        />
      )}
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

export default ViewPlanSetTable;
