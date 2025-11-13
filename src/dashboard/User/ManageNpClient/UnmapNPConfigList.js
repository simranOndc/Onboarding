import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import BouncyLoader from "../../../common/BouncyLoader";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import CloseIcon from "../../../common/icons/CloseIcon";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { UnmapNplistTable } from "./styled";

const UnmapNPConfigList = ({ tableData }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [currentRow, setCurrentRow] = useState();
  const [selectedUserForMap, setSelectedUserForMap] = useState({
    selectedRow: {},
    activeChildIndex: null,
  });
  const [innerTable, setInnerTable] = useState({ header: [], list: [] });
  const [tableWidth, setTableWidth] = useState();
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [expandedListData, setExpandedListData] = useState({});
  const permission =
    useContext(PermissionContext)?.accessPermissions?.[
      "manage-service-provider"
    ];
  const can_map_sp_permssion = +permission?.map_sp === 1 ? true : false;

  useEffect(() => {
    const tableWidthX = document.querySelector(".crud_tbale")?.clientWidth;
    if (tableWidthX) {
      setTableWidth(tableWidthX);
    }
  }, [tableWidth]);

  useEffect(() => {
    tableRendrer(tableData);
  }, [tableData, selectedUserForMap, currentRow]);

  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => contentRenderer(data, item),
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (singleItem, index) => (
        <button
          onClick={() => openHandler(singleItem, index)}
          className={`relative border-[1.5px] border-colorDarkBlue text-center rounded-[4px] block w-[150px] h-32p text-colorDarkBlue text-sm font-bold p-4p`}
        >
          Edit Mapping
        </button>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key === "updated_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item?.key === "status_text") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else {
      return data[item.key];
    }
  };
  const openHandler = async (item, index) => {
    setInnerTable({ header: [], list: [] });
    let getTab = document.getElementById(
      `row-${index !== undefined ? index : selectedUserForMap.activeChildIndex}`
    );
    let getButton = getTab.children[0].children[0];
    getButton.click();
    if (index !== undefined && selectedUserForMap.activeChildIndex !== index) {
      setCurrentRow(item);
      setSelectedUserForMap({
        selectedRow: item,
        activeChildIndex: index,
      });
      getInnerTableData(item);
    } else {
      setCurrentRow([]);
      setSelectedUserForMap({
        ...selectedUserForMap,
        selectedRow: {},
        activeChildIndex: null,
      });
    }
  };

  const getInnerTableData = async (item) => {
    let payload = {};
    if (item) {
      payload.role_id = item.role_id;
      payload.category_id = item.category_id;
      payload.transaction_type_id = item.transaction_type_id;
      payload.api_version_id = item.api_version_id;
    } else {
      let xItem = selectedUserForMap?.selectedRow;
      payload.role_id = xItem.role_id;
      payload.category_id = xItem.category_id;
      payload.transaction_type_id = xItem.transaction_type_id;
      payload.api_version_id = xItem.api_version_id;
    }
    const res = await apiCallPost(URLS.GET_UNMAPPED_LIST, payload, true, false);
    if (res?.data?.data) {
      setInnerTable(res?.data?.data);
    }
  };

  const unMapHandler = async (item) => {
    ToastMessages(
      "Please ensure this has been communicated to the NP, as this will impact their integration status. Are you sure you want to Unmap the selected Configuration?",
      "",
      "Unmap NP Configuration"
    ).then(async (value) => {
      if (value === true) {
        const payload = {
          organisation_interest_sp_id: item?.alliance_id,
        };
        const data = await apiCallPost(URLS.USER_UNMAP, payload);
        if (data?.status === 200 && data?.data?.status === "success") {
          setInnerTable({ header: [], list: [] });
          await getInnerTableData();
          setIsSuccess(true);
          setShowMsg(data?.data?.data?.message);
        }
      }
    });
  };

  const openUnMapPopup = (alliance_id, id) => {
    let msgData = id
      ? `Are you sure you want to ${
          id === 1 ? "Accept" : "Reject"
        } the selected Config ?`
      : "Are you sure you want to Unmap this Alliance with NP ?";
    let title = id
      ? `${id === 1 ? "Accept" : "Reject"} Config`
      : "Unmap NP Config";
    document.body.classList.add("overflow-hidden");
    ToastMessages(msgData, false, title).then(async (isStatus) => {
      if (isStatus === true) {
        let payload = {};
        if (id) {
          payload.status = id;
        }
        payload.alliance_id = alliance_id;
        const res = await apiCallPost(
          URLS.CONFIG_UNMAPPED_STATUS,
          payload,
          true
        );
        if (res?.data?.status === "success") {
          setInnerTable({ header: [], list: [] });
          document.body.classList.remove("overflow-hidden");
          setIsSuccess(true);
          setShowMsg(res?.data?.data?.message);
          getInnerTableData();
        }
      } else {
        document.body.classList.remove("overflow-hidden");
      }
    });
  };

  useEffect(() => {
    getExpandedList();
  }, [innerTable]);

  const getExpandedList = async () => {
    let updatedList = {};
    const column = [];
    let tableHeads = innerTable?.header;
    let tableList = innerTable?.list;

    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => contentRenderer(data, item),
        sortable: false,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (item) => {
        if (item.status_text === "Confirmed") {
          return (
            <button
              className={`py-[27px] text-xs font-bold text-colorDarkBlue px- ${
                !can_map_sp_permssion && "disable"
              }`}
              onClick={() => unMapHandler(item)}
            >
              UnMap
            </button>
          );
        }

        if (item.status_text === "Initiated") {
          return (
            <div className="flex">
              <button
                className="text-xs font-bold text-colorDarkBlue mr-24p"
                onClick={() => openUnMapPopup(item?.alliance_id, 1)}
              >
                Accept
              </button>
              <button
                className="text-xs font-bold text-colorDarkBlue px"
                onClick={() => openUnMapPopup(item?.alliance_id, 3)}
              >
                Reject
              </button>
            </div>
          );
        }
      },
    });
    updatedList = {
      tableHead: column,
      tableBody: tableList,
    };

    setExpandedListData(updatedList);
  };

  const ExpandedComponent = () => {
    return (
      <div className="flex flex-col">
        <div className="text-sm px-1 py-14p font-bold flex justify-between items-center">
          Edit Mapped NP
          <span onClick={() => openHandler()} className="cursor-pointer">
            <CloseIcon />
          </span>
        </div>
        {expandedListData?.tableBody?.length > 0 ? (
          <div>
            <TableCrud
              tHead={expandedListData.tableHead}
              tBody={expandedListData.tableBody}
              expandableRows
              className="np-mapped-list"
              pagination={false}
            />
          </div>
        ) : (
          <BouncyLoader />
        )}
      </div>
    );
  };

  return (
    <>
      {tableBody?.length > 0 ? (
        <UnmapNplistTable tableWidth={tableWidth}>
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            className="unmap-np-list-tb mt-24p border border-colorGreyLight rounded-lg"
            expandableRows
            expandableRowsComponent={ExpandedComponent}
            expandableRowExpanded={(row) => row === currentRow}
          />
        </UnmapNplistTable>
      ) : (
        <div className="text-center py-7">
          <div className="font-bold text-md text-colorDarkBlack">
            No Alliance!
          </div>
          <p className="text-sm text-colorDarkGrey mt-4p">No NP Listed.</p>
        </div>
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

export default UnmapNPConfigList;
