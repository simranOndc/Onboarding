import moment from "moment";
import React, { useEffect, useState } from "react";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import CloseIcon from "../../icons/CloseIcon";
import DeleteIconOutline from "../../icons/DeleteIconOutline";
import EyeShow from "../../icons/EyeShow";
import MoreIcon from "../../icons/MoreIcon";
import SubmitBtn from "../../submitBtn/index";
import TableCrud from "../../tableCrud";
import { ToastMessages } from "../../ToastMessages";
import { NotificationList, NotificationListPopup } from "./styled";

const HiddenNotifPopup = ({ closePopup, updateItems, is_admin }) => {
  // State variables for managing form data and error handling
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [kebabHeight, setKebabHeight] = useState(0);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});
  const [paginationPerPage, setPaginationPerPage] = useState(20);

  // Effect to fetch hidden notifications
  useEffect(() => {
    getHiddenListing();
  }, []);

  // Function to fetch hidden notifications
  const getHiddenListing = async () => {
    const payload = {
      showHideNotifications: true,
    };
    const data = await apiCallPost(
      is_admin ? URLS.ADMIN_NOTIFICATION_LIST : URLS.NP_NOTIFICATION_LIST,
      payload,
      true
    );
    if (data?.data?.status === "success") {
      tableRender(data?.data?.data);
    }
  };

  // Function to render table
  const tableRender = (data) => {
    const list = data.list;
    const header = data.header;
    const column = [];
    let tableHeads = header;
    let tableList = list;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        cell: (data) => contentRenderer(data, item),
        sortable: false,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (singleItem) => (
        <div
          className="cursor-pointer ml-4p"
          onClick={(e) => handleMoreItem(e, singleItem)}
        >
          <MoreIcon />
        </div>
      ),
    });
    setTableHead(column);
  };

  // Function to handle more item click
  const handleMoreItem = (e, data) => {
    setSelectedItem(data);
    setIsMoreItem(true);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 30);
    document.body.classList.add("overflow-hidden");
  };

  //  Function to close more item
  const closeMoreItem = () => {
    setIsMoreItem(false);
    document.body.classList.remove("overflow-hidden");
  };

  // Function to render content
  const contentRenderer = (data, item) => {
    if (item.key === "created_at") {
      return (
        <>
          {data?.is_critical ? (
            <span className="block bg-colorRed w-[6px] h-[6px] rounded-[50%] mr-2"></span>
          ) : (
            ""
          )}
          {data[item.key] ? moment(data[item.key]).format("DD/MM/YYYY") : ""}
          <br />
          {data[item.key] ? moment(data[item.key]).format("H:mm") : ""}
        </>
      );
    } else {
      return data[item.key];
    }
  };

  // Function to close popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    closePopup(false);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[664px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p pt-24p pb-12p">
            <div className="font-bold text-xl text-colorLightBlack">
              Hidden Notifications
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative overflow-y-auto flex-auto">
            <NotificationList>
              <TableCrud
                tHead={tableHead}
                tBody={tableBody}
                expandableRows={false}
                className="hide-noti-list border border-colorGreyLight rounded-lg"
                pagination={tableBody?.length > paginationPerPage}
                paginationPerPage={paginationPerPage}
                onChangeRowsPerPage={(e) => setPaginationPerPage(e)}
              />
            </NotificationList>
          </div>
          <div className="p-24p pt-20p">
            <div className="max-w-[50%] mx-auto">
              <SubmitBtn
                type="button"
                name="Close"
                className="button-outline"
                onClickFunc={() => handleClosePopup()}
              />
            </div>
          </div>
        </div>
        {isMoreItem ? (
          <>
            <span
              className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
              onClick={() => {
                closeMoreItem();
              }}
            ></span>
            <NotificationListPopup
              innerWidth={window.innerWidth}
              coorX={coorX}
              coorY={coorY}
              kebabHeight={kebabHeight}
              className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
            >
              <div
                className="px-12p py-12p flex items-center text-sm cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                onClick={async () => {
                  closeMoreItem();
                  if (selectedItem.notification_id) {
                    await updateItems(
                      [selectedItem.notification_id],
                      "is_hide",
                      0
                    );
                    getHiddenListing();
                  }
                }}
              >
                <span className="mr-8p shrink-0">{<EyeShow />}</span>
                <span>Un-Hide similar Notifications</span>
              </div>

              <div
                className={`px-12p py-12p flex items-center text-sm cursor-pointer `}
                onClick={() => {
                  closeMoreItem();
                  ToastMessages(
                    `Are you sure you want to delete selected notifications`,
                    "",
                    "Delete Notification"
                  ).then(async (status) => {
                    if (status === true) {
                      await updateItems(
                        [selectedItem.notification_id],
                        "is_delete"
                      );
                      getHiddenListing();
                    }
                  });
                }}
              >
                <span className="mr-8p shrink-0">{<DeleteIconOutline />}</span>
                <span>Delete</span>
              </div>
            </NotificationListPopup>
          </>
        ) : null}
      </div>
    </div>
  );
};

export default HiddenNotifPopup;
