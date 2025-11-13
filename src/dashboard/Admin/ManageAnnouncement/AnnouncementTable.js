import React, { useEffect, useState, useContext } from "react";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import EnableUserIcon from "../../../common/icons/EnableUserIcon";
import EyeShow from "../../../common/icons/EyeShow";
import MoreIcon from "../../../common/icons/MoreIcon";
import TableCrud from "../../../common/tableCrud";
import moment from "moment/moment";
import CommonPopup from "../../../common/popup";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import ViewAnnouncementPopup from "./ViewAnnouncementPopup";
import ViewResourceLinks from "./ViewResourceLinks";
import { AnnouncementList, AnnouncementListPopup } from "./styled";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";

const AnnouncementTable = ({
  setIsCreateAnnouncementPopup,
  setSelectedUser,
  getListing,
  tableData,
  selectedUser,
  metaData,
  resetAnnouncement,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [isViewAnnouncementPopup, setIsViewAnnouncementPopup] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [isViewResourcePopup, setIsViewResourcePopup] = useState(false);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    tableRendrer(tableData);
  }, [tableData, isMoreItem]);

  const handleViewAnnouncementPopup = () => {
    setIsViewAnnouncementPopup(!isViewAnnouncementPopup);
    setIsMoreItem(false);
    if (!isViewAnnouncementPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const openEdit = () => {
    document.body.classList.add("overflow-hidden");
    setIsCreateAnnouncementPopup(true);
    setIsMoreItem(false);
  };

  const setChildToParentValue = (value) => {
    setIsViewAnnouncementPopup(value);
    setIsViewResourcePopup(value);
  };

  const viewResourceLink = (value) => {
    setIsViewResourcePopup(value);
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
      setTableBody(tableList);
    }
    if (tableHeaders[0]?.key !== "#") {
      tableHeaders.unshift({ title: "S.No", key: "#" });
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: false,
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
              <AnnouncementListPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[140px] right-40p"
              >
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  onClick={handleViewAnnouncementPopup}
                >
                  <span className="mr-8p shrink-0">{<EyeShow />}</span>
                  View
                </div>
                <div
                  onClick={() => openEdit()}
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                    !getPermission?.can_edit && "disable"
                  }`}
                >
                  <span className="mr-8p shrink-0">{<EditIconGrey />}</span>
                  Edit
                </div>
                {selectedUser.status !== 0 ? (
                  <div
                    onClick={() => disableWebinar()}
                    className={`px-12p py-12p flex items-center font-normal cursor-pointer ${
                      !getPermission?.can_edit && "disable"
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
              </AnnouncementListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item, index) => {
    if (item.key === "#") {
      return index + 1;
    } else if (item?.key === "status_text") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else if (item?.key === "validTill") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else {
      return data[item.key];
    }
  };

  return (
    <>
      <AnnouncementList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          className="announcement-list border border-colorGreyLight rounded-lg"
        />
      </AnnouncementList>
      {isViewAnnouncementPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isViewAnnouncementPopup && (
        <ViewAnnouncementPopup
          setChildToParentValue={setChildToParentValue}
          selectedUser={selectedUser}
          metaData={metaData}
          viewResourceLink={viewResourceLink}
          resetAnnouncement={resetAnnouncement}
        />
      )}
      {isViewResourcePopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isViewResourcePopup && (
        <ViewResourceLinks
          setChildToParentValue={setChildToParentValue}
          selectedUser={selectedUser}
          resetAnnouncement={resetAnnouncement}
        />
      )}
      {showInfo && (
        <CommonPopup
          title="Disable"
          description={`${
            selectedUser.status === 1
              ? "Are you sure you want to Disable this Announcement?"
              : "Are you sure you want to Enable this Announcement?"
          }`}
          setShowInfo={setShowInfo}
          descriptionClass="justify-center flex"
          submitBtn={true}
          url={URLS?.ANNOUNCEMENT_UPDATE_STATUS}
          payload={{
            announcement_id: selectedUser.announcement_id,
            status: selectedUser.status === 1 ? 0 : 1,
          }}
          callbackFn={getListing}
        />
      )}
    </>
  );
};

export default AnnouncementTable;
