import React, { useEffect, useState } from "react";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import { WebinarTableList } from "./Styled";
import WebinarSelectSlotPopup from "./WebinarSelectSlotPopup";

// WebinarTable component displays a list of webinars and allows users to select a slot for each webinar
const WebinarTable = ({ getListing, tableData, debouncedQuery }) => {
  // State variables to manage table data, selected row data, slot list, messages, and popup visibility
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [rowData, setRowData] = useState([]);
  const [slotList, setSlotList] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isViewWebinarPopup, setIsViewWebinarPopup] = useState(false);

  // Fetch the webinar listing data when the component mounts or the debounced query changes
  useEffect(() => {
    getListing();
  }, [debouncedQuery]);

  // Function to fetch available slots for a selected webinar
  const getWebinarSlot = async (id) => {
    // Pick it from redux BookWebinar
    const data = await apiCallPost(URLS.WEBINAR_SLOT, { webinar_id: id });
    if (data?.data?.status === "success") {
      setSlotList(data?.data?.data);
    }
  };

  // Function to handle the display of the select slot popup
  const handleSelectSlotPopup = (data) => {
    setRowData(data);
    getWebinarSlot(data?.webinar_id);
    setIsViewWebinarPopup(!isViewWebinarPopup);
    if (!isViewWebinarPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  // Function to update the parent component's state from the child component
  const setChildToParentValue = (value) => {
    setIsViewWebinarPopup(value);
  };

  // Update table data when tableData prop changes
  useEffect(() => {
    tableRendrer(tableData);
  }, [tableData]);

  // Function to render the table with headers and body data
  const tableRendrer = (tableData) => {
    const column = [];
    let tableHeaders = tableData.header ? tableData.header : [];
    let tableList = tableData.list;
    if (tableList) {
      setTableBody(tableList);
    }
    if (tableHeaders[0]?.key !== "sno") {
      tableHeaders.unshift({ title: "S.No.", key: "sno" });
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => {
          if (item.key == "sno") {
            return index + 1;
          } else if (item.key == "isNew" && data[item.key]) {
            return (
              <span className="new-tag bg-[#1C75BC] text-white text-sm font-normal p-2p rounded-[4px]">
                New !
              </span>
            );
          } else {
            return data[item.key];
          }
        },
        sortable: false,
      };

      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (data) => (
        <span
          onClick={() => handleSelectSlotPopup(data)}
          className="cursor-pointer relative border-2 border-colorDarkBlue text-center rounded block w-[138px] h-32p text-colorDarkBlue text-sm font-bold p-4p"
        >
          Select Slot
        </span>
      ),
    });
    setTableHead(column);
  };

  return (
    <>
      <WebinarTableList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          className="webinar-list border border-colorGreyLight rounded-lg"
          pagination={true}
        />
      </WebinarTableList>

      {isViewWebinarPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isViewWebinarPopup && (
        <WebinarSelectSlotPopup
          setChildToParentValue={setChildToParentValue}
          rowData={rowData}
          slotList={slotList}
          setShowMsg={setShowMsg}
        />
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={true}
          setState={setShowMsg}
        />
      )}
    </>
  );
};

export default WebinarTable;
