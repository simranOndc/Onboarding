import moment from "moment";
import React, { useEffect, useState } from "react";
import BouncyLoader from "../../../common/BouncyLoader";
import FilterPopup from "../../../common/FilterPopup";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import CloseIcon from "../../../common/icons/CloseIcon";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import EnableUserIcon from "../../../common/icons/EnableUserIcon";
import FilterIcon from "../../../common/icons/FilterIcon";
import MoreIcon from "../../../common/icons/MoreIcon";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import Popup from "./Popup";
import { ApiTableList, NplistTable } from "./styled";
import { inputsJSON } from "./utils";

const NpList = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [kebabHeight, setKebabHeight] = useState(0);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [listData, setListData] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filterCount, setFilterCount] = useState(0);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [expandedListData, setExpandedListData] = useState({});
  const [currentRow, setCurrentRow] = useState();
  const [expandedSelectedIndex, setExpandedSelectedIndex] = useState(null);
  const [expandedSelectedData, setExpandedSelectedData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [isAccept, setIsAccept] = useState(false);
  const [innerSelectedUser, setInnerSelectedUser] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    getOfferList();
  }, [searchKey, filtersPayload]);

  const getOfferList = async (filters = filtersPayload) => {
    let searchValue = { search: searchKey || "", filters };

    const data = await apiCallPost(URLS.NP_CLIENT_LIST, searchValue, true);
    if (data.status === 200 && data.data.data) {
      setListData(data.data.data);
    }
  };

  useEffect(() => {
    tableRendrer(listData);
  }, [listData, isMoreItem, selectedUser]);

  const handleMoreItem = (e, data, index) => {
    setExpandedSelectedIndex(index);
    setExpandedSelectedData(data);
    setSelectedUser(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 20);
    document.body.classList.toggle("overflow-hidden");
  };

  const openExpandData = async (item = {}, index) => {
    setCurrentRow(item);
    setIsMoreItem(false);
    let getTab = document.getElementById(
      `row-${index !== undefined ? index : expandedSelectedIndex}`
    );

    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");

    if (index === undefined) {
      setExpandedSelectedIndex();
      setExpandedSelectedData({});
      setExpandedListData({});
    }
  };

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
        selector: (data) =>
          item.key === "status_text" ? data[item.key] : data[item.key],
        cell: (data) => contentRenderer(data, item),
        sortable: item.title === "Entity ID" ? false : true,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (singleItem, index) => {
        return (
          <div
            className="cursor-pointer ml-4p"
            onClick={(e) => handleMoreItem(e, singleItem, index)}
          >
            <MoreIcon />
          </div>
        );
      },
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "added_at" || item.key == "updated_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else {
      return data[item.key];
    }
  };

  const handlePopup = (input, data) => {
    document.body.classList.add("overflow-hidden");
    setInnerSelectedUser(data);
    if (input === "accept") {
      setIsAccept(true);
    }
    setShowPopup(true);
  };

  // expanded data
  useEffect(() => {
    if (expandedSelectedData.entity_id) {
      getExpandedList(expandedSelectedData?.entity_id);
    }
  }, [expandedSelectedData.entity_id, expandedSelectedIndex]);

  const getExpandedList = async (id) => {
    const payload = {
      organisation_id: id,
    };
    const response = await apiCallPost(
      URLS.NP_LIST_CONFIG,
      payload,
      true,
      false
    );
    let updatedList = {};

    if (response?.data?.status === "success") {
      const listing = response.data.data;
      const column = [];
      let tableHeads = listing.header;
      let tableList = listing.list;

      tableHeads?.map((item) => {
        let obj = {
          name: item.title,
          selector: (data) => contentRenderer(data, item),
        };
        column.push(obj);
      });
      column.push({
        name: "Action",
        selector: (item) => {
          if (item.status_text === "Confirmed") {
            return (
              <button
                onClick={() => unMapHandler(item)}
                className="py-[27px] text-xs font-bold text-colorDarkBlue px"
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
                  onClick={() => handlePopup("accept", item)}
                >
                  Accept
                </button>
                <button
                  className="text-xs font-bold text-colorDarkBlue px"
                  onClick={() => handlePopup("reject", item)}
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
    }
    setExpandedListData(updatedList);
  };
  const ExpandedComponent = () => {
    return (
      <div className="flex flex-col">
        <div className="text-sm px-1 py-14p font-bold flex justify-between items-center">
          View Configuration
          <span onClick={() => openExpandData()} className="cursor-pointer">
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

  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const getAutoComplete = async () => {
    let payload = {};
    if (!isEmpty(debouncedQuery)) {
      payload.search = debouncedQuery;
    }

    const res = await apiCallPost(
      URLS.NP_CLIENT_LIST_SEARCH,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item.entity_name,
          searchY: item.status_text,
          searchZ: item.updated_by_name,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  useEffect(() => {
    getFilterMetaData();
  }, []);
  const getFilterMetaData = async () => {
    const response = await apiCallPost(URLS.NP_CLIENT_META, {}, true);
    if (response?.data?.status === "success") {
      const data = response?.data?.data;

      updateFilterDropdownOptions(data, false);
    }
  };

  const removeUser = async (expandedSelectedData) => {
    setIsMoreItem(false);
    ToastMessages(
      "Revoking NP will reopen all the verified requirements of all the tagged configuration and its integration compliances could be impacted. Are you sure, you want to Revoke this NP?",
      "",
      "Revoke"
    ).then(async (value) => {
      if (value === true) {
        const payload = {
          organisation_interest_sp_id: expandedSelectedData?.alliance_id,
        };
        const data = await apiCallPost(URLS.USER_REVOKE, payload);
        if (data?.status === 200 && data?.data?.status === "success") {
          await getOfferList();
          setIsSuccess(true);
          setShowMsg(data?.data?.data?.message);
        }
      }
    });
  };
  const updateFilterDropdownOptions = (filterMetaDatas = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
      setFiltersPayload({});
    }
    const _filterInputs = filterInputs.map((input) => {
      const options = filterMetaDatas[input?.fetchKey];
      if (input.type === "dropdown") {
        return {
          ...input,
          options: options?.length ? options : input?.options || [],
          value: reset ? "" : input?.value,
        };
      }
      return input;
    });
    setFilterInputs(_filterInputs);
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
          await getExpandedList(item?.organisation_id);
          await getOfferList();
          setIsMoreItem(false);
          setIsSuccess(true);
          setShowMsg(data?.data?.data?.message);
        }
      }
    });
  };

  return (
    <>
      <div className="flex justify-between items-center text-base text-colorLightBlack flex-wrap gap-8p">
        <span className="font-bold block md:inline-block">
          Associated Network Participants
        </span>
        <div className="flex relative w-full md:w-auto">
          <div className="flex flex-col relative w-full md:w-auto">
            <SearchField
              label="Search via name/ type"
              setSearchKey={setSearchKey}
              debouncedQuery={debouncedQuery}
              setDebouncedQuery={setDebouncedQuery}
              autoCompleteOptions={autoCompleteOptions}
              className="input-h-36"
            />
          </div>
          <div
            onClick={() => openFilterPopup()}
            className="rounded-[4px] border border-colorDarkGrey/20 ml-12p min-w-[50px] md:min-w-[87px] flex justify-center md:justify-between items-center px-8p text-sm cursor-pointer h-36p"
          >
            <FilterIcon width="18" height="18" />
            <span className="hidden md:inline-flex">Filter</span>
            {filterCount > 0 && (
              <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                {filterCount}
              </span>
            )}
          </div>
        </div>
      </div>
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left text-gray-500 dark:text-gray-400 w-full mt-24p
        ${tableBody?.length > 0 ? "border" : ""} `}
      >
        {tableBody?.length > 0 ? (
          <NplistTable>
            <TableCrud
              tHead={tableHead}
              tBody={tableBody}
              className="np-list-tb"
              expandableRows
              expandableRowsComponent={ExpandedComponent}
              expandableRowExpanded={(row) => row === currentRow}
            />
          </NplistTable>
        ) : (
          <div className="text-center py-7">
            <div className="font-bold text-md text-colorDarkBlack">
              There are no records to display.
            </div>
          </div>
        )}

        {isMoreItem ? (
          <>
            <span
              className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
              onClick={() => {
                setIsMoreItem(false);
                document.body.classList.remove("overflow-hidden");
              }}
            ></span>
            <ApiTableList
              innerWidth={window.innerWidth}
              coorX={coorX}
              coorY={coorY}
              kebabHeight={kebabHeight}
              className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
            >
              <div
                className="px-12p py-12p flex items-center font-normal cursor-pointer"
                onClick={() =>
                  openExpandData(expandedSelectedData, expandedSelectedIndex)
                }
              >
                <span className="mr-8p min-w-0">{<EditIconGrey />}</span>
                View Configuration
              </div>
              {selectedUser.revoke && (
                <div
                  onClick={() => removeUser(expandedSelectedData)}
                  className="px-12p py-12p flex items-center font-normal cursor-pointer"
                >
                  <span className="mr-8p min-w-0">{<EnableUserIcon />}</span>
                  Revoke
                </div>
              )}
            </ApiTableList>
          </>
        ) : null}

        {filterPopup ? (
          <FilterPopup
            closePopup={() => setFilterPopup(false)}
            inputs={filterInputs}
            setInputs={setFilterInputs}
            submitValues={(values, count) => {
              setFiltersPayload(values);
              setFilterCount(count);
            }}
          />
        ) : (
          ""
        )}
      </div>

      {showPopup && (
        <Popup
          setChildToParentValue={setShowPopup}
          isAccept={isAccept}
          setIsAccept={setIsAccept}
          innerselectedUser={innerSelectedUser}
          setIsSuccess={setIsSuccess}
          setShowMsg={setShowMsg}
          getOfferList={getOfferList}
          getExpandedList={getExpandedList}
          expandedSelectedData={expandedSelectedData}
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

export default NpList;
