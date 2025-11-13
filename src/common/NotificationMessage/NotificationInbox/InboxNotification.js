import moment from "moment";
import React, { useEffect, useState } from "react";
import CheckboxInput from "../../FormsFields/CheckboxInput/CheckboxInput";
import DeleteIconOutline from "../../icons/DeleteIconOutline";
import { EyeCrossSmall } from "../../icons/EyeCross";
import MoreIcon from "../../icons/MoreIcon";
import TableCrud from "../../tableCrud";
import { ToastMessages } from "../../ToastMessages";
import { NotificationList, NotificationListPopup } from "./styled";

const InboxNotification = ({
  mainListingData,
  selectedCheckboxes,
  setSelectedCheckboxes,
  updateItems,
  is_admin,
}) => {
  //  State variables for managing form data and error handling
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [kebabHeight, setKebabHeight] = useState(0);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});
  const [paginationPerPage, setPaginationPerPage] = useState(20);

  // Effect to render table
  useEffect(() => {
    tableRendrer();
  }, [mainListingData, selectedCheckboxes]);

  // Function to handle more item click
  const handleMoreItem = (e, data) => {
    setSelectedItem(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 30);
    document.body.classList.toggle("overflow-hidden");
  };

  // Function to handle checkbox click
  const handleCheckboxClick = (id) => {
    const _selectedCheckboxes = { ...selectedCheckboxes };
    if (_selectedCheckboxes[id]) {
      delete _selectedCheckboxes[id];
    } else {
      _selectedCheckboxes[id] = true;
    }
    setSelectedCheckboxes(_selectedCheckboxes); // Update selected checkboxes
  };

  // Function to render table
  const tableRendrer = () => {
    const list = mainListingData.list;
    const header = mainListingData.header;
    const column = [];
    let tableHeads = header;
    let tableList = list;
    if (tableList) {
      setTableBody(tableList);
    }
    if (tableHeads && tableHeads?.[0]?.key !== "checkbox") {
      tableHeads.unshift({ title: "checkbox", key: "checkbox" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        cell: (data, index) => contentRenderer(data, item, index),
        sortable: false,
      };
      column.push(obj);
    });
    column.push({
      name: "Action", // Action column
      selector: (singleItem) => (
        <div
          className="cursor-pointer ml-4p"
          onClick={(e) => handleMoreItem(e, singleItem)}
        >
          <MoreIcon />
        </div>
      ),
    });
    setTableHead(column); // Update table head
  };

  // Function to render content
  const contentRenderer = (data, item, index) => {
    if (item.key == "checkbox") {
      return (
        <CheckboxInput
          className="w-24p h-24p mb-0 mx-auto"
          name={`checkbox_${index}`}
          checked={selectedCheckboxes[data?.notification_id]}
          onChange={() => handleCheckboxClick(data?.notification_id)}
        />
      );
    } else if (item.key === "created_at") {
      return (
        <>
          {is_admin && (
            <div className="w-40p">
              {data?.is_critical ? (
                <span className="block bg-colorRed w-[6px] h-[6px] rounded-[50%] mr-2"></span>
              ) : (
                ""
              )}
            </div>
          )}
          {data[item.key]
            ? moment(data[item.key]).utc().format("DD/MM/YYYY")
            : ""}
          <br />
          {data[item.key] ? moment(data[item.key]).format("H:mm") : ""}
        </>
      );
    } else {
      return data[item.key];
    }
  };

  return (
    <>
      {isMoreItem ? (
        <>
          <span
            className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
            onClick={() => {
              setIsMoreItem(false);
              document.body.classList.remove("overflow-hidden");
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
              className={`${
                is_admin && selectedItem?.is_critical && "disable"
              } px-12p py-12p flex items-center text-sm cursor-pointer border border-colorGreyLight border-t-0 border-x-0`}
              onClick={() => {
                if (is_admin && selectedItem?.is_critical) return;
                if (selectedItem.notification_id) {
                  updateItems([selectedItem.notification_id], "is_hide", 1);
                }
                setIsMoreItem(!isMoreItem);
              }}
            >
              <span className="w-24p mr-8p shrink-0">
                {<EyeCrossSmall width="15" height="15" />}
              </span>
              <span>Hide similar Notifications</span>
            </div>

            <div
              className={`px-12p py-12p flex items-center text-sm cursor-pointer `}
              onClick={() => {
                setIsMoreItem(!isMoreItem);
                ToastMessages(
                  `Are you sure you want to delete selected notifications`,
                  "",
                  "Delete Notification"
                ).then(async (status) => {
                  if (status === true) {
                    updateItems([selectedItem.notification_id], "is_delete");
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
      <NotificationList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          className="notification-list border border-colorGreyLight rounded-lg"
          pagination={tableBody?.length > paginationPerPage}
          paginationPerPage={paginationPerPage}
          onChangeRowsPerPage={(e) => setPaginationPerPage(e)}
        />
      </NotificationList>
    </>
  );
};

export default InboxNotification;
