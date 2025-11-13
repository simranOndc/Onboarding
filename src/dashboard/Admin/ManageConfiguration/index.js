import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import Breadcrum from "../../../common/breadCrum";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import EyeShow from "../../../common/icons/EyeShow";
import MoreIcon from "../../../common/icons/MoreIcon";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import CreateConfiguration from "./CreateConfiguration";
import SpMapping from "./MappingSP";
import RegisrtyMapping from "./RegisrtyMapping";
import ViewPopup from "./Viewpop";
import { inputsJSON } from "./utils";
import FilterPopup from "../../../common/FilterPopup";
import FilterIcon from "../../../common/icons/FilterIcon";
import { ConfigurationTableList, ManageConfigurationTable } from "./styled";

const ManageConfiguration = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [kebabHeight, setKebabHeight] = useState(0);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isOpenCreateRole, setIsOpenCreateRole] = useState(false);
  const [isOpenCreateRoleType, setIsOpenCreateRoleType] = useState(false);
  const [registryMode, setRegistryMode] = useState(false);
  const [resourceData, setResourceData] = useState([]);
  const [showViewPopUp, setShowViewPopUp] = useState(false);
  const [editCreatePopup, setEditCreatePopup] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [metaData, setMetaData] = useState();

  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [filterCount, setFilterCount] = useState(0);

  const [perPage, setPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState("");

  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    getMetaData();
    getFilterMeta();
  }, []);

  useEffect(() => {
    getResourceList();
  }, [searchKey, filtersPayload]);

  useEffect(() => {
    tableRendrer(resourceData);
  }, [resourceData, selectedUser, isMoreItem]);

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {
        filters: filtersPayload,
      };
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      const res = await apiCallPost(
        URLS.ADMIN_CONFIGURATION_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.configuration_id,
            searchY: item.category_name,
            searchZ: item.role_name,
            searchU: item.transaction_type_name,
            searchV: item.api_version_name,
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

  const getMetaData = async () => {
    const response = await apiCallPost(URLS.ADMIN_CONFIGURATION_META, {}, true);
    if (response.status === 200) {
      setMetaData(response?.data?.data);
    }
  };

  const getResourceList = async (page = 1, perPage = 20) => {
    let payload = {
      page_number: page,
      page_size: perPage,
      filters: filtersPayload,
    };
    if (Number.isInteger(searchKey)) {
      payload.isId = true;
    } else {
      payload.isId = false;
    }
    payload.search = searchKey;
    const data = await apiCallPost(
      URLS.ADMIN_CONFIGURATION_LIST,
      payload,
      true
    );

    if (data.status === 200 && data.data.data) {
      setResourceData(data.data.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  const getFilterMeta = async () => {
    const payload = {};
    const res = await apiCallPost(
      URLS.ADMIN_MANAGE_CONFIG_FILTER_META,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      updateFilterDropdownOptions(res.data.data);
    }
  };

  const updateFilterDropdownOptions = (filterMetaData = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
    }
    const _filterInputs = filterInputs.map((input) => {
      const obj = {
        ...input,
        value: reset ? "" : input.value,
      };
      if (input.type === "dropdown") {
        obj.options = filterMetaData[input?.fetchKey] || [];
      }
      return obj;
    });
    setFilterInputs(_filterInputs);
  };

  const handleEditUserDetails = () => {
    setEditCreatePopup(true);
    setIsOpenCreateRole(!isOpenCreateRole);
    setIsMoreItem(!isMoreItem);
  };

  const handleMoreItem = (e, data) => {
    setSelectedUser(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 20);
    document.body.classList.toggle("overflow-hidden");
  };

  const handleViewPop = () => {
    setIsMoreItem(!isMoreItem);
    setShowViewPopUp(!showViewPopUp);
    document.body.classList.toggle("overflow-hidden");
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
        selector: (data) => {
          return data[item.key];
        },
        cell: (data) => contentRenderer(data, item),
        sortable:
          item.key === "plan_set" || item.key === "mapping_Data" ? false : true,
      };
      column.push(obj);
    });

    column.push({
      name: "Actions",
      selector: (singleItem) => (
        <>
          <div
            className="cursor-pointer ml-4p"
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
              <ConfigurationTableList
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                kebabHeight={kebabHeight}
                className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
              >
                <div
                  className={`${
                    getPermission?.can_edit ? "" : "disable "
                  } px-12p py-12p flex items-center font-normal cursor-pointer border-b border-colorGreyLight `}
                  onClick={() => handleEditUserDetails()}
                >
                  <span className="mr-8p min-w-0">{<EditIconGrey />}</span>
                  Edit
                </div>
                <div
                  onClick={() => handleViewPop()}
                  className="px-12p py-12p flex items-center font-normal cursor-pointer"
                >
                  <span className="mr-8p min-w-0">{<EyeShow />}</span>
                  View
                </div>
              </ConfigurationTableList>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "plan_set") {
      const obj = data[item.key];
      return (
        <div className="w-full flex flex-col gap-6p">
          <div
            className={`${
              obj?.Integration ? "text-[#317021]" : "text-colorRed"
            }`}
          >
            Integration: {obj?.Integration || "-"}
          </div>
          <div
            className={`${
              obj?.Compliance ? "text-[#317021]" : "text-colorRed"
            }`}
          >
            Compliance: {obj?.Compliance || "-"}
          </div>
          <div
            className={`${
              obj?.Operational ? "text-[#317021]" : "text-colorRed"
            }`}
          >
            Operational: {obj?.Operational || "-"}
          </div>
          <div
            className={`${
              obj?.Assessment ? "text-[#317021]" : "text-colorRed"
            }`}
          >
            Assessment ID: {obj?.Assessment || "-"}
          </div>
        </div>
      );
    } else if (item.key == "mapping_Data") {
      const obj = data[item.key];
      const sp_data = obj?.SP;
      return (
        <div className="w-full flex flex-col gap-6p">
          <div
            className={`${obj?.Registry ? "text-[#317021]" : "text-colorRed"}`}
          >
            Registry: {obj?.Registry || "-"}
          </div>
          <div
            className={`${
              sp_data?.length ? "text-[#317021]" : "text-colorRed"
            }`}
          >
            Sp: {sp_data?.length ? sp_data.join(",") : "-"}
          </div>
        </div>
      );
    } else if (item.key == "created_at" || item.key == "updated_at") {
      return data[item.key] === null
        ? "..."
        : moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key == "name") {
      return data[item.key] === null
        ? "No Configuration Created"
        : data[item.key];
    } else {
      return data[item.key];
    }
  };

  const openManageRoleType = (registryType = false) => {
    if (registryType) {
      setRegistryMode(!registryMode);
    }
    setIsOpenCreateRoleType(!isOpenCreateRoleType);
  };

  const openCreateRolePopUp = () => {
    setIsOpenCreateRole(!isOpenCreateRole);
  };

  const closeviewPopup = () => {
    setShowViewPopUp(!showViewPopUp);
  };
  // Function to handle per page change
  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getResourceList(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getResourceList(pageNum, perPage);
  };

  return (
    <>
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
      {!isOpenCreateRoleType ? (
        <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
          <Breadcrum />
          <div className="flex flex-wrap pb-1 justify-between gap-1">
            <div className="font-bold text-xl leading-30p text-colorLightBlack">
              Manage Configuration
            </div>
            <div className="flex flex-wrap gap-1">
              <SubmitBtn
                type="button"
                className={`button-outline button-small`}
                name="Regisrty Mapping"
                onClickFunc={() => openManageRoleType(true)}
              />
              <SubmitBtn
                type="button"
                className={`button-outline button-small`}
                name="SP Mapping"
                onClickFunc={openManageRoleType}
              />
              <SubmitBtn
                type="button"
                className={`${
                  getPermission?.can_edit ? "" : "disable"
                } button-outline button-small`}
                name="Create Configuration"
                onClickFunc={openCreateRolePopUp}
              />
            </div>
          </div>
          <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
            <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-12p">
              <div className="flex flex-col">
                <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-1 md:leading-1.5">
                  List of Configurations
                </span>
                <span className="block md:inline-block mb-1 md:mb-0 leading-1 md:leading-1.5">
                  Manage and edit configuration created by you
                </span>
              </div>
              <div className="flex items-start justify-between md:flex-row relative w-full md:w-auto gap-12p">
                <div className="w-full sm:w-auto">
                  <SearchField
                    label="Search here... "
                    className="input-h-36"
                    setSearchKey={setSearchKey}
                    debouncedQuery={debouncedQuery}
                    setDebouncedQuery={setDebouncedQuery}
                    autoCompleteOptions={autoCompleteOptions}
                  />
                </div>
                <div
                  onClick={() => setFilterPopup(!filterPopup)}
                  className="rounded-[4px] border border-colorDarkGrey/20 min-w-[40px] md:min-w-[87px] flex justify-between items-center px-8p text-sm cursor-pointer h-36p"
                >
                  <FilterIcon />
                  <span className=" hidden md:inline-flex">Filter</span>
                  {filterCount > 0 && (
                    <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                      {filterCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <ManageConfigurationTable>
              <TableCrud
                tHead={tableHead}
                tBody={tableBody}
                expandableRows={false}
                className="manageConfigurationList border border-colorGreyLight rounded-lg"
                pagination={true}
                paginationServer={true}
                paginationPerPage={perPage}
                totalPages={totalPages}
                onChangeRowsPerPage={handlePerRowsChange}
                onChangePage={handlePageChange}
              />
            </ManageConfigurationTable>
            {isOpenCreateRole && (
              <CreateConfiguration
                setIsOpenCreateRole={setIsOpenCreateRole}
                selectedUser={selectedUser}
                editCreatePopup={editCreatePopup}
                setEditCreatePopup={setEditCreatePopup}
                metaData={metaData}
                getResourceList={getResourceList}
                setIsSuccess={setIsSuccess}
                setShowMsg={setShowMsg}
                getFilterMeta={getFilterMeta}
              />
            )}
            {showViewPopUp && (
              <ViewPopup
                closeviewPopup={closeviewPopup}
                viewPopupData={selectedUser}
              />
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
      ) : registryMode ? (
        <RegisrtyMapping
          backHandler={() => {
            setIsOpenCreateRoleType(false);
            setRegistryMode(false);
            getResourceList();
          }}
        />
      ) : (
        <SpMapping
          setIsOpenCreateRoleType={(e) => {
            setIsOpenCreateRoleType(e);
            getResourceList();
          }}
        />
      )}
    </>
  );
};

export default ManageConfiguration;
