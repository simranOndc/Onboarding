import moment from "moment";
import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import Breadcrum from "../../../common/breadCrum";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import EnableUserIcon from "../../../common/icons/EnableUserIcon";
import ExternalLinkIcon from "../../../common/icons/ExternalLinkIcon";
import FilterIcon from "../../../common/icons/FilterIcon";
import MoreIcon from "../../../common/icons/MoreIcon";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import FilterPopup from "../../../common/FilterPopup";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import CreateResourcePopup from "./CreateResourcePopup";
import { ManageResourceTable, ManageResourceTableList } from "./styled";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { inputsJSON } from "./utils ";

const ManageResource = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [resourceData, setResourceData] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [kebabHeight, setKebabHeight] = useState(0);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [editUserDetailsPopUp, setEditUserDetailsPopUp] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isCreateResourcePopup, setIsCreateResourcePopup] = useState(false);
  const [dropdownVerticapOption, setDropdownVerticalOption] = useState();
  const [dropdownDocumentTypeOption, setDropdownDocumentTypeOption] =
    useState();
  const [fileType, setFileType] = useState();
  const [editCreateResourcePopup, setEditCreateResourcePopup] = useState(false);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState({});
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    getDropDownInputDatas(); //create resource popup
  }, []);

  useEffect(() => {
    getResourceList();
  }, [searchKey, filtersPayload]);

  useEffect(() => {
    tableRendrer(resourceData);
  }, [resourceData, selectedUser, isMoreItem]);

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      const res = await apiCallPost(URLS.GET_RESOURCE, payload, true, false);
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.forEach((item) => {
          let obj = {
            searchX: item.title,
            searchY: item.resource_name,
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

  // filter meta data
  useEffect(() => {
    getModifiedData();
  }, []);

  const handleEditUserDetails = () => {
    setIsCreateResourcePopup(!isCreateResourcePopup); //to open popupchack
    setEditCreateResourcePopup(true); // to edit CreateResourcePopup
    setIsMoreItem(false);
    setEditUserDetailsPopUp(!editUserDetailsPopUp);
    if (!editUserDetailsPopUp) {
      document.body.classList.add("overflow-hidden");
    }
  };

  const getDropDownInputDatas = async () => {
    const response = await apiCallPost(
      URLS.ADMIN_CREATE_RESOURCE_META,
      {},
      true
    );

    if (response.status === 200) {
      setDropdownVerticalOption(response?.data?.data?.vertical);
      setDropdownDocumentTypeOption(response?.data?.data?.DocumentType);
      setFileType(response?.data?.data?.fileType);
    }
  };

  const getResourceList = async (filters = filtersPayload) => {
    let payload = { ...filters, search: debouncedQuery };
    const data = await apiCallPost(URLS.GET_RESOURCE, payload, true);
    if (data.status === 200 && data.data.data) {
      setResourceData(data.data.data);
    }
  };

  const handleMoreItem = (e, data) => {
    setSelectedUser(data); // get data for createResoucepopup in edit maode
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 20);
    document.body.classList.toggle("overflow-hidden");
  };

  const expireDateCal = (date) => {
    let endDate = new Date(date);
    let startDate = new Date();
    let expiredDate = (endDate - startDate) / (1000 * 60 * 60 * 24);
    return parseInt(expiredDate);
  };
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(
        tableList?.map((data) => {
          if (data.created_at) {
            return {
              ...data,
              created_at: moment(data.created_at).format("DD/MM/YYYY"),
            };
          }
          return data;
        })
      );
    }
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "S.No", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: false,
      };
      column.push(obj);
    });
    column.unshift({
      selector: (item) => (
        <span className="expireDate text-colorRed bg-colorRed/20 text-xs absolute left-0 py-2p px-1 top-0 rounded-br-[50px]">
          Expires in {expireDateCal(item.expiry_date)} days
        </span>
      ),
    });
    column.push({
      name: "Action",
      selector: (singleItem) => (
        <>
          <div
            className="cursor-pointer ml-4p"
            onClick={(e) => handleMoreItem(e, singleItem)}
          >
            <MoreIcon />
          </div>
          {/* isMoreItem */}
          {isMoreItem ? (
            <>
              <span
                className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
                onClick={() => {
                  setIsMoreItem(false);
                  document.body.classList.remove("overflow-hidden");
                }}
              ></span>
              <ManageResourceTableList
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                kebabHeight={kebabHeight}
                className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
              >
                <div
                  className={`px-0 lg:px-12p py-12p flex items-center font-normal cursor-pointer ${
                    !getPermission?.can_edit && "disable"
                  }`}
                  onClick={() => handleEditUserDetails()}
                >
                  <span className="mr-8p min-w-0">{<EditIconGrey />}</span>
                  Edit Resource
                </div>
                {selectedUser.status_text != "Draft" && (
                  <div
                    onClick={() => enableDisableUser()}
                    className={`px-0 lg:px-12p py-12p flex items-center font-normal cursor-pointer ${
                      getPermission?.can_edit ? "" : "disable"
                    }`}
                  >
                    <span className="mr-8p min-w-0">{<EnableUserIcon />}</span>
                    {selectedUser.status === 0
                      ? "Enable Resource"
                      : "Disable Resource"}
                  </div>
                )}
              </ManageResourceTableList>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const enableDisableUser = () => {
    let msgData =
      selectedUser.status === 0
        ? "Are you sure you want to change the status to “Enable” for this resource?"
        : "Are you sure you want to change the status to “Disable” for this resource?";
    ToastMessages(msgData, false, "Change status").then(async (_status) => {
      if (_status === true) {
        const payload = {
          resource_id: selectedUser.resource_id,
          status: selectedUser.status === 0 ? 1 : 0,
        };
        const data = await apiCallPost(URLS.RESOURCE_STATUS, payload, true);
        if (data.status === 200 && data.data.data) {
          document.body.classList.remove("overflow-hidden");
          setIsMoreItem(false);
          setIsSuccess(true);
          setShowMsg(data?.data?.data?.message);
          getResourceList();
        } else {
          document.body.classList.remove("overflow-hidden");
          setIsMoreItem(false);
        }
      }
    });
  };

  const contentRenderer = (data, item, index) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "#") {
      return index + 1;
    } else if (item.key == "updated_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key == "expiry_date") {
      return data[item.key] === null
        ? ""
        : moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key == "filepath") {
      return (
        <Link target="_blank" to={data["resource_document"][0]?.url}>
          <div className="cursor-pointer flex text-sm form-check-input mb-0 w-24p h-24p">
            <ExternalLinkIcon />
          </div>
        </Link>
      );
    } else {
      return data[item.key];
    }
  };

  const handelCreateResourcePopup = () => {
    setIsCreateResourcePopup(!isCreateResourcePopup);
    if (!isCreateResourcePopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const setChildToParentValue = (value) => {
    setIsCreateResourcePopup(value);
  };

  // calling filter meta
  const getModifiedData = async () => {
    const res = await apiCallPost(URLS.GET_RESOURCE_META, {}, true);
    if (res?.status === 200 && res?.data?.data) {
      const data = res?.data?.data;
      updateFilterDropdownOptions(data, false);
    }
  };

  const openFilterPopup = () => {
    setFilterPopup(true);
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

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex flex-wrap pb-1 justify-between gap-1">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          Resource Management
        </div>
        <SubmitBtn
          type="button"
          className={`button-outline button-small ${
            getPermission?.can_edit ? "" : "disable"
          }`}
          name="Create Resource"
          onClickFunc={handelCreateResourcePopup}
        />
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap">
          <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-3 md:leading-1.5">
            Document list
          </span>
          <div className="flex relative w-full md:w-auto">
            <div className="flex flex-col relative w-full md:w-auto">
              <SearchField
                label="Search here... "
                setSearchKey={setSearchKey}
                debouncedQuery={debouncedQuery}
                setDebouncedQuery={setDebouncedQuery}
                autoCompleteOptions={autoCompleteOptions}
              />
            </div>
            <div
              onClick={() => openFilterPopup()}
              className="rounded-lg border border-colorDarkGrey/20 ml-12p min-w-[87px] flex justify-between items-center px-8p text-sm cursor-pointer h-44p absolute right-0 top-[-64px] md:static"
            >
              <FilterIcon />
              Filter
              {filterCount > 0 && (
                <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                  {filterCount}
                </span>
              )}
            </div>
            {filterPopup && (
              <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
            )}
          </div>
        </div>
        <ManageResourceTable>
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            expandableRows={false}
            className="manageResourceList border border-colorGreyLight rounded-lg"
          />
        </ManageResourceTable>

        {isCreateResourcePopup && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {isCreateResourcePopup && (
          <CreateResourcePopup
            setChildToParentValue={setChildToParentValue}
            dropdownVerticapOption={dropdownVerticapOption}
            dropdownDocumentTypeOption={dropdownDocumentTypeOption}
            fileType={fileType}
            setShowMsg={setShowMsg}
            setIsSuccess={setIsSuccess}
            getResourceList={getResourceList}
            selectedUser={selectedUser}
            editCreateResourcePopup={editCreateResourcePopup}
            setEditCreateResourcePopup={setEditCreateResourcePopup}
          />
        )}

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

        {showMsg && (
          <ToastSucessMsg
            msgData={showMsg}
            isSuccess={isSuccess}
            setState={setShowMsg}
          />
        )}
      </div>
    </div>
  );
};

export default ManageResource;
