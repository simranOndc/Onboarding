import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import SearchField from "../../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import Breadcrum from "../../../../common/breadCrum";
import BackIcon from "../../../../common/icons/BackIcon";
import EyeShow from "../../../../common/icons/EyeShow";
import MoreIcon from "../../../../common/icons/MoreIcon";
import SubmitBtn from "../../../../common/submitBtn";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import CreateMapping from "./CreateMapping";
import ViewPopup from "./Viewpop";
import EditIconGrey from "../../../../common/icons/EditIconGrey";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import {
  SpConfigurationTableList,
  SpManageConfigurationTable,
} from "../MappingSP/styled";

const RegisrtyMapping = ({ backHandler }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [selectedData, setSelectedData] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isOpenCreateRole, setIsOpenCreateRole] = useState(false);
  const [registryListing, setRegistryListing] = useState([]);
  const [showViewPopUp, setShowViewPopUp] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [totalPages, setTotalPages] = useState("");
  const [perPage, setPerPage] = useState(20);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  const getList = async (page = 1, perPages = 20, search) => {
    const response = await apiCallPost(
      URLS.ADMIN_REISTRY_LIST,
      { page_number: page, page_size: perPages, search: search },
      true,
      true
    );
    setTotalPages(response?.data?.data?.totalRecords);
    setRegistryListing(response?.data?.data);
  };

  useEffect(() => {
    getList(1, perPage, searchKey);
  }, [searchKey]);

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getList(1, perPageNum, searchKey);
  };
  const handlePageChange = (pageNum) => {
    getList(pageNum, perPage, searchKey);
  };

  useEffect(() => {
    tableRendrer(registryListing);
  }, [registryListing, isMoreItem]);

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = { page_number: 1, page_size: 20 };
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      const res = await apiCallPost(
        URLS.ADMIN_REISTRY_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.configuration_id,
            searchY: item.role,
            searchZ: item.category,
            searchU: item.transaction_type,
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

  const handleMoreItem = (e, data) => {
    setSelectedData(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

  const handleViewPop = () => {
    setIsMoreItem(!isMoreItem);
    setShowViewPopUp(!showViewPopUp);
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
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        cell: (data, index) => contentRenderer(data, item, index),
        selector: (data) => data[item.key],
        sortable: item?.key == "obligations" ? false : true,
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
              <SpConfigurationTableList
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
              >
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer"
                  onClick={() => editHandler()}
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
              </SpConfigurationTableList>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const editHandler = () => {
    setIsMoreItem(false);
    document.body.classList.remove("overflow-hidden");
    setEditMode(true);
    setIsOpenCreateRole(true);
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
    } else if (item.key == "obligations") {
      let htmlData = [];
      data[item.key]?.map((id) => {
        htmlData.push(`<p>${id?.stage_name}: ${id?.obligation_id}</p>`);
      });
      return (
        <div dangerouslySetInnerHTML={{ __html: htmlData.join(" ") }}></div>
      );
    } else {
      return data[item.key];
    }
  };

  const openCreateRolePopUp = () => {
    setIsOpenCreateRole(!isOpenCreateRole);
  };

  const closeviewPopup = () => {
    setShowViewPopUp(!showViewPopUp);
  };

  const successHandler = (msg) => {
    getList();
    setEditMode(false);
    setIsSuccess(true);
    setShowMsg(msg);
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex flex-wrap pb-1 justify-between gap-1">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          <span onClick={() => backHandler()} className="cursor-pointer">
            <BackIcon />
          </span>{" "}
          Registry Mapping
        </div>
        <div className="flex gap-1">
          <SubmitBtn
            type="button"
            className={`button-outline button-small ${
              getPermission?.can_edit ? "" : "disable"
            }`}
            name="Create Registry Mapping"
            onClickFunc={openCreateRolePopUp}
          />
        </div>
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap">
          <div className="flex flex-col">
            <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-3 md:leading-1.5">
              List of Registry Mapping
            </span>
            <span className="block md:inline-block mb-1 md:mb-0 leading-3 md:leading-1.5">
              Manage and edit Registry Mapping
            </span>
          </div>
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
          </div>
        </div>
        <SpManageConfigurationTable className="registry">
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            expandableRows={false}
            className="manageConfigurationList border border-colorGreyLight rounded-lg"
            paginationServer={true}
            totalPages={totalPages}
            paginationPerPage={perPage}
            onChangeRowsPerPage={handlePerRowsChange}
            onChangePage={handlePageChange}
          />
        </SpManageConfigurationTable>
        {isOpenCreateRole && (
          <CreateMapping
            editMode={editMode}
            successHandler={successHandler}
            handleClosePopup={() => {
              setEditMode(false);
              setSelectedData({});
              setIsOpenCreateRole(false);
            }}
            selectedData={selectedData}
          />
        )}

        {showViewPopUp && (
          <ViewPopup
            closeviewPopup={closeviewPopup}
            viewPopupData={selectedData}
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
  );
};

export default RegisrtyMapping;
