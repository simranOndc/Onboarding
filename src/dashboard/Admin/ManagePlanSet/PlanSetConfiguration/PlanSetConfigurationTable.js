import React, { useEffect, useState, useContext } from "react";
import EditIconGrey from "../../../../common/icons/EditIconGrey";
import EyeShow from "../../../../common/icons/EyeShow";
import MoreIcon from "../../../../common/icons/MoreIcon";
import TableCrud from "../../../../common/tableCrud";
import { ConfigurationList, PlanTableListPopup } from "../style/styled";
import CloneIcon from "../../../../common/icons/CloneIcon";
import EnableUserIcon from "../../../../common/icons/EnableUserIcon";
import TickWcircleOutline from "../../../../common/icons/TickWcircleOutline";
import { getStagingColor } from "../../../../utils/common";
import ClonePlanSetPopup from "./ClonePlanSetPopup";
import InactivePopup from "./InactivePopup";
import PreviewPopup from "./PreviewPopup";

import { ToastSucessMsg } from "../../../../common/ToastMessages";
import DeleteIcon from "../../../../common/icons/DeleteIcon";
import moment from "moment";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";

const PlanSetConfigurationTable = ({
  tableData,
  editHandler,
  viewPlanSetHandler,
  getData,
  publishHandler,
  handelDeletePlanset,
  setIsMoreItem,
  isMoreItem,
  perPage,
  setPerPage,
  totalPages,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [selectedRow, setSelectedRow] = useState({});
  const [kebabHeight, setKebabHeight] = useState(0);
  const [selectedUser, setSelectedUser] = useState({});

  const [isClonePlanSetPopup, setIsClonePlanSetPopup] = useState(false);
  const [isInactivePopup, setIsInactivePopup] = useState(false);
  const [isPreviewPopup, setIsPreviewPopup] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  const handelPreviewPopup = (data) => {
    setIsPreviewPopup(!isPreviewPopup);
    setSelectedUser(data);
    if (!isPreviewPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const handelClonePlanSetPopup = () => {
    setIsClonePlanSetPopup(!isClonePlanSetPopup);
    if (!isClonePlanSetPopup) {
      setIsMoreItem(false);
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const handelInactivePopup = () => {
    setIsInactivePopup(!isInactivePopup);
    if (!isInactivePopup) {
      setIsMoreItem(false);
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const setChildToParentValue = (value) => {
    setIsPreviewPopup(value);
    setIsClonePlanSetPopup(value);
    setIsInactivePopup(value);
  };

  useEffect(() => {
    tableRendrer();
  }, [selectedRow, isMoreItem, tableData]);

  const handleMoreItem = (e, data) => {
    setSelectedRow(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 5 + 50);
    document.body.classList.toggle("overflow-hidden");
  };

  const tableRendrer = () => {
    const column = [];
    let tableHeaders = tableData?.header ? tableData?.header : [];
    let tableList = tableData?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) =>
          item?.key == "status_text" ? data?.statusText : data[item.key],
        cell: (data) => {
          if (item?.key == "status_text") {
            return (
              <div className={getStagingColor(data?.statusText)}>
                {data?.statusText}
              </div>
            );
          } else if (item?.key == "updated_at") {
            return data?.updated_at
              ? moment(data?.updated_at).format("DD/MM/YYYY")
              : "";
          } else {
            return data[item.key];
          }
        },
        sortable:
          item.key == "updated_at" || item.key == "updated_by_name"
            ? false
            : true,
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
      name: "Action",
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
                {selectedRow?.status == 1 ? (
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
                <div
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                    !getPermission?.can_edit && "disable"
                  }`}
                  onClick={() => {
                    editHandler(selectedRow);
                    setIsMoreItem(false);
                    document.body.classList.remove("overflow-hidden");
                  }}
                >
                  <span className="mr-8p shrink-0">{<EditIconGrey />}</span>
                  Edit Plan-Set
                </div>

                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  onClick={() => {
                    viewPlanSetHandler(selectedRow);
                    setIsMoreItem(false);
                    document.body.classList.remove("overflow-hidden");
                  }}
                >
                  <span className="mr-8p shrink-0">{<EyeShow />}</span>
                  View Plan-Set List
                </div>
                <div
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                    !getPermission?.can_edit && "disable"
                  }`}
                  onClick={handelClonePlanSetPopup}
                >
                  <span className="mr-8p shrink-0">{<CloneIcon />}</span>
                  Clone Plan-Set
                </div>
                {selectedRow?.status == 2 ? (
                  <div
                    className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                      !getPermission?.can_edit && "disable"
                    }`}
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
                {selectedRow?.status === 2 && (
                  <div
                    className={`px-12p py-12p flex items-center font-normal cursor-pointer ${
                      !getPermission?.can_delete && "disable"
                    }`}
                    onClick={() => {
                      handelDeletePlanset(selectedRow);
                      isMoreItem(false);
                    }}
                  >
                    <span className="mr-8p shrink-0">{<DeleteIcon />}</span>
                    Delete
                  </div>
                )}
              </PlanTableListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const inactiveHandler = (message) => {
    getData();
    setIsInactivePopup(false);
    setIsSuccess(true);
    setShowMsg(message);
    document.body.classList.remove("overflow-hidden");
    setIsMoreItem(false);
  };

  const cloneHandler = (message) => {
    getData();
    setIsSuccess(true);
    setShowMsg(message);
    setIsClonePlanSetPopup(false);
    document.body.classList.remove("overflow-hidden");
  };
  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getData(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getData(pageNum, perPage);
  };
  return (
    <>
      <ConfigurationList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          pagination={true}
          paginationServer
          paginationPerPage={perPage}
          totalPages={totalPages}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
          className="configuration-list border border-colorGreyLight rounded-lg"
        />
      </ConfigurationList>

      {isClonePlanSetPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isClonePlanSetPopup && (
        <ClonePlanSetPopup
          setChildToParentValue={setChildToParentValue}
          selectedItem={selectedRow}
          cloneHandler={cloneHandler}
        />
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

export default PlanSetConfigurationTable;
