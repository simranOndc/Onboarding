import moment from "moment";
import { useContext, useEffect, useState } from "react";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import CloseIcon from "../../../common/icons/CloseIcon";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import EnableUserIcon from "../../../common/icons/EnableUserIcon";
import FilterIcon from "../../../common/icons/FilterIcon";
import MoreIcon from "../../../common/icons/MoreIcon";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { EditPopUpOpen } from "./styled";

const ServiceProviderList = ({ filterDropdown }) => {
  const permission =
    useContext(PermissionContext)?.accessPermissions?.[
      "manage-service-provider"
    ];
  const can_map_sp_permssion = +permission?.map_sp === 1 ? true : false;
  // State declarations
  const [isSPFilter, setIsSPFilter] = useState(false);
  const [searchKey, setSearchKey] = useState();
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [deleteRoles, setDeleteRoles] = useState(false);
  const [deleteServiceProvider, setDeleteServiceProvider] = useState(false);
  const [currentRow, setCurrentRow] = useState("");
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const [selectedUser, setSelectedUser] = useState(false);
  const [statusField, setStatusField] = useState([]);
  const [spType, setSPType] = useState([]);
  const [expandedListData, setExpandedListData] = useState({});
  const [expandedSelectedID, setExpandedSelectedID] = useState();
  const [expandedSelectedIndex, setExpandedSelectedIndex] = useState();
  const [filterLength, setFilterLength] = useState(0);

  useEffect(() => {
    if (expandedSelectedID) {
      getExpandedList(expandedSelectedID);
    }
  }, [expandedSelectedID, expandedSelectedIndex]);

  // Handles editing user details.
  const handleEditUserDetails = (index = expandedSelectedIndex) => {
    setIsMoreItem(false);
    setExpandedSelectedIndex(index);
    let getTab = document.getElementById(`row-${index}`);
    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");
  };

  // Handles displaying more options for a user.
  const handleMoreItem = (e, data, index) => {
    setSelectedUser({ ...data, index });
    setIsMoreItem(true);

    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

  // Placeholder function for removing a service provider
  const removeServiceProvider = () => {
    return (
      <div
        className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[999] flex"
        style={{ background: "rgba(0, 0, 0, 0.5)" }}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap right-0 transform-none relative max-w-[534px] m-auto flex items-center max-h-[92%] min-w-[514px]">
          <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg">
            <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-24p">
              <div className="font-bold text-xl text-colorLightBlack">
                Remove Service Provider
              </div>
              <div className="cursor-pointer" onClick={handleClosePopup}>
                {" "}
                <CloseIcon />{" "}
              </div>
            </div>
            <div className="px-2 whitespace-break-spaces overflow-y-auto relative text-base text-center">
              Are you sure you want to remove <b>“TCS”</b> from this interest?
            </div>
            <div className="p-24p grid grid-cols-2 gap-24p">
              <SubmitBtn type="submit" name="No" className="button-outline" />
              <SubmitBtn type="submit" name="Delete" className="" />
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Renders the modal for removing a service provider.
  const deleteRolePopUp = () => {
    return (
      <div
        className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[999] flex"
        style={{ background: "rgba(0, 0, 0, 0.5)" }}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap right-0 transform-none relative max-w-[534px] m-auto flex items-center max-h-[92%] min-w-[514px]">
          <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg">
            <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-24p">
              <div className="font-bold text-xl text-colorLightBlack">
                Revoke
              </div>
              <div className="cursor-pointer" onClick={handleClosePopup}>
                {" "}
                <CloseIcon />{" "}
              </div>
            </div>
            <div className="px-2 whitespace-break-spaces overflow-y-auto relative text-base text-center">
              Do you want change status to <b>“Revoke”</b>?
            </div>
            <div className="p-24p grid grid-cols-2 gap-24p">
              <SubmitBtn type="submit" name="No" className="button-outline" />
              <SubmitBtn type="submit" name="Delete" className="" />
            </div>
          </div>
        </div>
      </div>
    );
  };

  //  * Renders the content for each table cell based on item title.
  const contentRender = (item, data, index) => {
    return item.title == "Alliance Status" ? (
      <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
    ) : item.title == "#" ? (
      index + 1
    ) : (
      data[item.key]
    );
  };
  //  * Fetches data for the table.
  const getData = async (payload = {}, isFilter = false) => {
    const response = await apiCallPost(URLS.GET_SP_FILTERED, payload, true);
    if (response?.data?.status === "success") {
      if (isFilter && (!isEmpty(spType) || !isEmpty(statusField))) {
        setIsSPFilter(false);
      }
      const listing = response.data.data;
      const column = [];
      let tableHeads = listing.header;
      let tableList = listing.list?.map((data) => {
        const output = data;
        if (data.updated_at) {
          output.updated_at = moment(data.updated_at).format("DD/MM/YYYY");
        }
        if (data.created_at) {
          output.created_at = moment(data.created_at).format("DD/MM/YYYY");
        }
        return output;
      });
      if (tableList) {
        setTableBody(tableList);
      }
      if (tableHeads[0]?.key !== "#") {
        tableHeads.unshift({ title: "#", key: "#" });
      }
      tableHeads?.map((item) => {
        let obj = {
          name: item.title,
          selector: (data, index) =>
            item.key == "#" ? index + 1 : data[item.key],
          cell: (data, index) => contentRender(item, data, index),
          sortable:
            item.title == "Type" ||
            item.title == "Added On" ||
            item.title == "Alliance Status" ||
            item.title == "Modified At"
              ? true
              : false,
        };
        column.push(obj);
      });
      column.push({
        name: "Actions",
        selector: (singleItem, index) => (
          <div
            className="cursor-pointer ml-4p"
            onClick={(e) => handleMoreItem(e, singleItem, index)}
          >
            <MoreIcon />
          </div>
        ),
      });
      setTableHead(column);
    }
  };

  const setChildToParentValue = (value) => {
    setIsSPFilter(value);
  };

  const revokeAlliance = async () => {
    setIsMoreItem(false);
    ToastMessages(
      "Revoking SP will reopen all the SP verified requirements of all the tagged configurations and their integration status could be impacted. Are you sure, you want to Revoke this SP?",
      "",
      "Revoke"
    ).then(async (value) => {
      document.body.classList.remove("overflow-hidden");
      if (value === true) {
        const payload = {
          organisation_interest_sp_id: selectedUser.organisation_interest_sp_id,
        };
        const response = await apiCallPost(
          URLS.SERVICE_PROVIDER_REVOKE,
          payload,
          true
        );
        if (response?.data?.status === "success") {
          getData();
          setIsSuccess(true);
          setShowMsg(response?.data?.data?.message);
        }
      }
    });
  };

  const remove = async (item) => {
    ToastMessages(
      `Are you sure you want to remove "${selectedUser?.sp_organisation_name}" from this interest?`,
      "",
      "Remove Service Provider"
    ).then(async (status) => {
      if (status === true) {
        const payload = {
          organisation_interest_sp_id: item.organisation_interest_sp_id,
        };
        const response = await apiCallPost(
          URLS.SERVICE_PROVIDER_UNMAP_USER,
          payload,
          true
        );
        if (response?.data?.status === "success") {
          handleEditUserDetails();
          await getData();
          resetTable();
          setIsSuccess(true);
          setShowMsg(response?.data?.data?.message);
        }
      }
    });
  };
  const resetTable = () => {
    const _selected = expandedSelectedIndex;
    setExpandedSelectedIndex();
    setExpandedListData({});
    setExpandedSelectedID();
    setTimeout(() => {
      handleEditUserDetails(_selected);
    }, 0);
  };

  //  * Fetches expanded list data for a selected ID.
  const getExpandedList = async (id) => {
    const payload = {
      sp_organisation_id: id,
      status: selectedUser?.status,
      sp_organisation_role_id: selectedUser?.sp_organisation_role_id,
    };
    const response = await apiCallPost(
      URLS.SERVICE_PROVIDER_SP_INTEREST_LIST,
      payload,
      true
    );
    let updatedList = {};
    if (response?.data?.status === "success") {
      const listing = response.data.data;
      const column = [];
      let tableHeads = listing.header;
      let tableList = listing.list?.map((data) => {
        if (data.updated_at) {
          return {
            ...data,
            updated_at: moment(data.updated_at).format("DD/MM/YYYY"),
          };
        }
        return data;
      });
      if (tableHeads[0]?.key !== "#") {
        tableHeads.unshift({ title: "#", key: "#" });
      }
      tableHeads?.map((item) => {
        let obj = {
          name: item.title,
          selector: (data, index) =>
            item.key == "#" ? index + 1 : data[item.key],
          cell: (data, index) => contentRender(item, data, index),
          sortable: true,
        };
        column.push(obj);
      });
      column.push({
        name: "Action",
        selector: (item) => (
          <button
            className={`py-[27px] text-xs font-bold text-colorDarkBlue px- ${
              !can_map_sp_permssion && "disable"
            }`}
            onClick={() => remove(item)}
          >
            UnMap
          </button>
        ),
      });
      updatedList = {
        tableHead: column,
        tableBody: tableList,
      };
    }
    setExpandedListData(updatedList);
  };

  const ExpandedComponent = (selectedInterest) => {
    const selectedID = selectedInterest.data.sp_organisation_id;
    setExpandedSelectedID(selectedID);
    return (
      <div className="flex flex-col">
        <div className="text-sm px-1 py-14p font-bold flex justify-between items-center">
          Mapped configuration
          <span
            onClick={() => handleEditUserDetails()}
            className="cursor-pointer"
          >
            <CloseIcon />
          </span>
        </div>
        <div>
          <TableCrud
            tHead={expandedListData.tableHead}
            tBody={expandedListData.tableBody}
            expandableRows
            className="inner-list"
            pagination={false}
          />
        </div>
      </div>
    );
  };

  useEffect(() => {
    getData();
  }, []);

  // Handles closing the popups.
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    setDeleteRoles(false);
    setDeleteServiceProvider(!deleteServiceProvider);
  };

  const handleSPFilter = () => {
    setIsSPFilter(!isSPFilter);
    if (!isSPFilter) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const changeHandlerMultiStatus = (dataSet) => {
    let getVal = [];
    dataSet.map((item) => {
      getVal.push(item);
    });
    let getValues;
    getValues = [...getVal];
    setStatusField(getValues);
  };

  const changeHandlerMultiSPType = (dataSet) => {
    let getVal = [];
    dataSet.map((item) => {
      getVal.push(item);
    });
    let getValues = [...getVal];
    setSPType(getValues);
  };

  const optionRenderer = (opt = []) => {
    let optionArray = [];
    opt.forEach((data) => {
      if (data) {
        optionArray.push(data);
      }
    });
    return optionArray;
  };

  useEffect(() => {
    getFilteredData();
  }, [searchKey]);

  useEffect(() => {
    if (isEmpty(spType) && isEmpty(statusField)) {
      getFilteredData();
    }
  }, [spType, statusField]);

  const getFilteredData = async () => {
    let statusArr = [];
    statusField?.map((item) => statusArr.push(JSON.parse(item.value)));
    let modifiedArr = [];
    spType?.map((item) => modifiedArr.push(item.value));
    setFilterLength(statusArr.length + modifiedArr.length);

    const payload = {
      filters: {
        sp_oraganisation_role_id: [],
        status: [],
      },
    };
    if (!isEmpty(statusField)) {
      payload.filters.status = statusArr;
    }
    if (!isEmpty(spType)) {
      payload.filters.sp_oraganisation_role_id = modifiedArr;
    }
    if (!isEmpty(searchKey)) {
      payload.search = searchKey;
    }
    if (isSPFilter) {
      getData(payload, true);
    }
  };
  const handleCloseFilter = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  const clearField = () => {
    setStatusField([]);
    setSPType([]);
  };

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      const res = await apiCallPost(URLS.GET_SP_FILTERED, payload, true, false);
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.sp_organisation_name,
            searchY: item.sp_type,
          };
          options.push(obj);
        });
        setAutoCompleteOptions(options);
      }
    };
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const SPFilter = () => {
    return (
      <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[14] flex">
        <div className="shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap transform-none w-[348px] m-auto flex fixed right-0 h-screen">
          <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg">
            <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-14p">
              <div className="font-bold text-xl text-color[#252C32]">
                Filter
              </div>
              <div className="cursor-pointer" onClick={handleCloseFilter}>
                <CloseIcon />
              </div>
            </div>
            <div className="px-24p pt-10p overflow-y-auto flex-auto">
              <DropdownInput
                title="Alliance Status"
                name="allianceStatus"
                placeholder="Alliance Status"
                value={optionRenderer(statusField)}
                options={filterDropdown?.status}
                className=""
                onChange={(e) => changeHandlerMultiStatus(e)}
                isMulti={true}
                chips={true}
              />
              <DropdownInput
                title="SP Type"
                name="SPType"
                placeholder="SP Type"
                value={optionRenderer(spType)}
                options={filterDropdown?.sp_type}
                className=""
                onChange={(e) => changeHandlerMultiSPType(e)}
                isMulti={true}
                chips={true}
              />
            </div>
            <div className="p-24p">
              <SubmitBtn
                type="submit"
                onClickFunc={getFilteredData}
                name="Apply"
                className={`mb-1 ${
                  isEmpty(statusField) && isEmpty(spType) && "disable"
                }`}
              />
              <SubmitBtn
                type="submit"
                onClickFunc={clearField}
                name="Clear"
                className={` button-outline ${
                  isEmpty(statusField) && isEmpty(spType) && "disable"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="flex justify-between items-center text-base text-colorLightBlack flex-wrap">
        <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-3 md:leading-1.5">
          Technology Service Provider (TSP) List
        </span>
        <div className="flex relative w-full md:w-auto">
          <div className="flex flex-col relative w-full md:w-auto">
            <SearchField
              label="Search Name/Type"
              setSearchKey={setSearchKey}
              debouncedQuery={debouncedQuery}
              setDebouncedQuery={setDebouncedQuery}
              autoCompleteOptions={autoCompleteOptions}
            />
          </div>
          <div
            onClick={handleSPFilter}
            className="rounded-lg border border-colorDarkGrey/20 ml-12p flex justify-between items-center px-8p text-sm cursor-pointer h-44p absolute right-0 top-[-64px] md:static"
          >
            <FilterIcon />
            {filterLength > 0 && (
              <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                {filterLength}
              </span>
            )}
          </div>
          {isSPFilter && (
            <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          )}
          {isSPFilter && SPFilter()}
        </div>
      </div>
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left text-gray-500 dark:text-gray-400 w-full mt-24p
        ${tableBody?.length > 0 ? "border" : ""} `}
      >
        {tableBody?.length > 0 ? (
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            className="serviceProviderList spList2"
            expandableRows
            expandableRowsComponent={ExpandedComponent}
            onRowExpandToggled={(bool, row) => {
              setCurrentRow(row);
            }}
            expandableRowExpanded={(row) => row === currentRow}
          />
        ) : (
          <div className="text-center py-7">
            <div className="font-bold text-md text-colorDarkBlack">
              No Technology Service Provider (TSP) Mapped!
            </div>
            <p className="text-sm text-colorDarkGrey mt-4p">
              Please map to see TSP listed here.
            </p>
          </div>
        )}

        {isMoreItem && (
          <>
            <span
              onClick={() => {
                setIsMoreItem(!isMoreItem);
                document.body.classList.remove("overflow-hidden");
              }}
              className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
            ></span>

            <EditPopUpOpen
              innerWidth={window.innerWidth}
              coorX={coorX}
              coorY={coorY}
              className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[195px] right-40p"
            >
              <div
                className={`${
                  !selectedUser?.can_edit && "disable"
                } px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0`}
                onClick={() =>
                  selectedUser?.can_edit &&
                  handleEditUserDetails(selectedUser?.index)
                }
              >
                <span className="mr-8p min-w-0 shrink-0">
                  {<EditIconGrey />}
                </span>
                Edit configuration
              </div>
              <div
                onClick={() => selectedUser?.can_revoke && revokeAlliance()}
                className={`${
                  !selectedUser?.can_revoke && "disable"
                } px-12p py-12p flex items-center font-normal cursor-pointer`}
              >
                <span className="mr-8p min-w-0 shrink-0">
                  {<EnableUserIcon />}
                </span>
                Revoke Alliance
              </div>
            </EditPopUpOpen>
          </>
        )}

        {deleteRoles && (
          <span className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></span>
        )}
        {deleteRoles && deleteRolePopUp()}

        {deleteServiceProvider && (
          <span className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></span>
        )}
        {deleteServiceProvider && removeServiceProvider()}
      </div>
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

export default ServiceProviderList;
