import moment from "moment/moment";
import React, { useContext, useEffect, useState } from "react";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import EnableUserIcon from "../../../common/icons/EnableUserIcon";
import EyeShow from "../../../common/icons/EyeShow";
import MoreIcon from "../../../common/icons/MoreIcon";
import CommonPopup from "../../../common/popup";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import ViewWebinarPopup from "./ViewWebinarPopup";
import { WebinarList, WebinarListPopup } from "./styled";

const WebinarTable = ({
  setIsCreateWebinarPopup,
  setSelectedUser,
  getListing,
  tableData,
  selectedUser,
  metaData,
  debouncedQuery,
  resetData,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [isViewWebinarPopup, setIsViewWebinarPopup] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    getListing();
  }, [debouncedQuery]);

  useEffect(() => {
    tableRendrer(tableData);
  }, [tableData, isMoreItem]);

  const handelViewWebinarPopup = () => {
    setIsViewWebinarPopup(!isViewWebinarPopup);
    setIsMoreItem(false);
    if (!isViewWebinarPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const openEdit = () => {
    document.body.classList.add("overflow-hidden");
    setIsCreateWebinarPopup(true);
    setIsMoreItem(false);
  };

  const setChildToParentValue = (value) => {
    setIsViewWebinarPopup(value);
  };

  const handleMoreItem = (e, data, index) => {
    setSelectedUser({
      ...data,
      index,
    });
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

  const disableWebinar = () => {
    setIsMoreItem(false);
    setShowInfo(true);
  };

  const tableRendrer = (data) => {
    const column = [];
    let tableHeaders = data?.Listheader ? data?.Listheader : [];
    let tableList = data?.list;
    if (tableList) {
      let _tableList = [];
      tableList?.map((item, index) =>
        _tableList.push({ ...item, ["index"]: index + 1 })
      );
      setTableBody(_tableList);
    }
    if (tableHeaders[0]?.key !== "sno") {
      tableHeaders.unshift({ title: "S.No.", key: "sno" });
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => {
          if (item.key === "sno") {
            return data?.index;
          } else {
            return data[item.key];
          }
        },
        cell: (data) => {
          if (item.key === "sno") {
            return data?.index;
          } else if (item?.key === "status_text") {
            return (
              <div className={getStagingColor(data[item.key])}>
                {data[item.key]}
              </div>
            );
          } else if (item?.key === "start_date") {
            return moment(data[item.key]).format("DD/MM/YYYY");
          } else {
            return data[item.key];
          }
        },
        sortable: item.key == "sno" ? false : true,
      };

      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (singleItem, index) => (
        <>
          <div
            className="cursor-pointer"
            onClick={(e) => handleMoreItem(e, singleItem, index)}
          >
            <MoreIcon />
          </div>
          {isMoreItem ? (
            <>
              <span
                className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
                onClick={() => {
                  setIsMoreItem(false);
                  setSelectedUser({});
                  document.body.classList.remove("overflow-hidden");
                }}
              ></span>
              <WebinarListPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[140px] right-40p"
              >
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  onClick={handelViewWebinarPopup}
                >
                  <span className="mr-8p shrink-0">{<EyeShow />}</span>
                  View
                </div>
                <div
                  onClick={() => openEdit()}
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                    !getPermission?.can_edit ||
                    (selectedUser?.status_text?.toLowerCase() === "expired" &&
                      "disable")
                  }`}
                >
                  <span className="mr-8p shrink-0">{<EditIconGrey />}</span>
                  Edit
                </div>
                {selectedUser.status !== 0 ? (
                  <div
                    onClick={() => disableWebinar()}
                    className={`px-12p py-12p flex items-center font-normal cursor-pointer ${
                      !getPermission?.can_edit ||
                      (selectedUser?.status_text?.toLowerCase() === "expired" &&
                        "disable")
                    }`}
                  >
                    <span className="mr-8p shrink-0">{<EnableUserIcon />}</span>
                    Disable
                  </div>
                ) : (
                  <div
                    onClick={() => disableWebinar()}
                    className={`px-12p py-12p flex items-center font-normal cursor-pointer ${
                      !getPermission?.can_edit && "disable"
                    }`}
                  >
                    <span className="mr-8p shrink-0">{<EnableUserIcon />}</span>
                    Enable
                  </div>
                )}
              </WebinarListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  return (
    <>
      <WebinarList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          className="webinar-list border border-colorGreyLight rounded-lg"
        />
      </WebinarList>
      {isViewWebinarPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isViewWebinarPopup && (
        <ViewWebinarPopup
          setChildToParentValue={setChildToParentValue}
          selectedUser={selectedUser}
          metaData={metaData}
          resetData={resetData}
        />
      )}
      {showInfo && (
        <CommonPopup
          title="Disable"
          description={`${
            selectedUser.status === 1
              ? "Are you sure you want to Disable this Webinar?"
              : "Are you sure you want to Enable this Webinar?"
          }`}
          setShowInfo={setShowInfo}
          descriptionClass="justify-center flex"
          submitBtn={true}
          url={URLS?.WEBINAR_UPDATE_STATUS}
          payload={{
            webinar_id: selectedUser.webinar_id,
            status: selectedUser.status === 1 ? 0 : 1,
          }}
          callbackFn={getListing}
          btnOne="No"
          btnTwo="Yes"
        />
      )}
    </>
  );
};

export default WebinarTable;
