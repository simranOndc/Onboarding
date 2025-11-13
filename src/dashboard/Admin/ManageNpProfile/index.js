import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import FilterPopup from "../../../common/FilterPopup";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import Breadcrum from "../../../common/breadCrum";
import EnableUserIcon from "../../../common/icons/EnableUserIcon";
import EyeShow from "../../../common/icons/EyeShow";
import FilterIcon from "../../../common/icons/FilterIcon";
import LogoutIcon from "../../../common/icons/LogoutIcon";
import MoreIcon from "../../../common/icons/MoreIcon";
import ProfileOutline from "../../../common/icons/ProfileOutline";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import SuspendPopup from "../ManageInteration/ManageNpProfile/SuspendPopup";
import ManageProfileDetails from "../ManageProfileDetails";
import ViewInterestUser from "../ManageProfileDetails/ViewInterestUser";
import AddAccountManager from "./AddAccountManager";
import SearchBar from "./SearchBar";
import ViewList from "./ViewList";
import { KababMenuList, NpsProfileList } from "./styled";
import { inputsJSON } from "./utils ";

const VIEWINTEREST_PAGE = "view-interest-page";
const VIEW_CONFIG_PAGE = "view-config-page";

const ManageNpProfile = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [npListData, setNPListData] = useState([]); //ok for list
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filterCount, setFilterCount] = useState(0);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [searchPayload, setSearchPayload] = useState("");
  const [isViewData, setIsViewData] = useState(false);
  const [viewData, setViewData] = useState([]);
  const [title, setTitle] = useState("");
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [kebabHeight, setKebabHeight] = useState(0);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [showAccount, setShowAccount] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState("");
  const [viewPage, setViewPage] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState("");
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    if (isSubmitted) {
      getNPList();
    }
  }, [searchPayload, filtersPayload]);

  useEffect(() => {
    if (npListData) {
      tableRendrer(npListData);
    }
  }, [npListData, isMoreItem]);

  const getNPList = async (
    page = pageNumber,
    perPageNum = perPage,
    searchpayload = searchPayload,
    filters = filtersPayload
  ) => {
    const payload = {
      ...searchpayload,
      filters,
      page_number: page,
      page_size: perPageNum,
    };
    const data = await apiCallPost(URLS.ADMIN_NP_PROFILE_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setNPListData(data.data.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  const navigateToManageProfie = () => {
    document.body.classList.remove("overflow-hidden");
    setCurrentPage(VIEW_CONFIG_PAGE);
    setIsMoreItem(!isMoreItem);
  };

  const addAccountHandler = () => {
    setShowAccount(true);
    setIsMoreItem((prevState) => !prevState);
  };

  const handleMoreItem = (e, data) => {
    setSelectedUser(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 20);
    document.body.classList.add("overflow-hidden");
  };

  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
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
          item.key == "network_status_text"
            ? data[item.key]
            : contentRenderer(data, item, index),
        cell: (data, index) => contentRenderer(data, item, index),
        sortable:
          item.key == "account_manager" || item.key == "network_status_text"
            ? true
            : false,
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
              <KababMenuList
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                kebabHeight={kebabHeight}
                className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
              >
                <div
                  onClick={navigateToManageProfie}
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border-b border-solid border-colorLightGrey"
                >
                  <span className="mr-8p min-w-0">{<EyeShow />}</span>
                  View Profile Details
                </div>
                <div
                  onClick={() => {
                    setViewPage("");
                    setCurrentPage(VIEWINTEREST_PAGE);
                    setIsMoreItem(!isMoreItem);
                  }}
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border-b border-solid border-colorLightGrey"
                >
                  <span className="mr-8p min-w-0">{<EyeShow />}</span>
                  View Interests & Users
                </div>
                <div
                  className={` ${
                    getPermission?.can_edit ? "" : "disable "
                  } px-12p py-12p flex items-center font-normal cursor-pointer border-b border-solid border-colorLightGrey`}
                  onClick={addAccountHandler}
                >
                  <span className="mr-8p min-w-0">{<ProfileOutline />}</span>
                  {selectedUser.account_manager === null ||
                  selectedUser.account_manager === ""
                    ? "Add Account Manager"
                    : "Edit Account Manager"}
                </div>
                <div
                  className={`${
                    getPermission?.can_edit ? "" : "disable "
                  } px-12p py-12p flex items-center font-normal cursor-pointer`}
                >
                  <span className="mr-8p min-w-24p w-24p ">
                    {!selectedUser?.is_suspended ? (
                      <LogoutIcon color="#838383" width="20" height="20" />
                    ) : (
                      <EnableUserIcon />
                    )}
                  </span>
                  {!selectedUser?.is_suspended ? (
                    <span
                      onClick={() => {
                        setIsMoreItem(false);
                        setIsPopupOpen(true);
                      }}
                    >
                      Suspend
                    </span>
                  ) : (
                    <span onClick={() => handlePopup()}>Revoke</span>
                  )}
                </div>
              </KababMenuList>
            </>
          ) : null}
        </>
      ),
    });

    setTableHead(column);
  };

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getNPList(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    setPageNumber(pageNum);
    getNPList(pageNum, perPage);
  };

  const contentRenderer = (data, item, index) => {
    if (item.key === "#") {
      return <>{index + 1 + "."}</>;
    } else if (item.key == "network_status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key === "organisation_details") {
      return (
        <div>
          <p>ID: {data[item.key]?.organisation_id}</p>
          <p>Name: {data[item.key]?.name}</p>
          <p>Website: {data[item.key]?.website}</p>
        </div>
      );
    } else if (item.key === "categories") {
      let tempData = [];
      data[item.key]?.forEach((item) => {
        tempData.push({
          id: item.parent_category_id,
          parentName: item.parent_category_name,
          childData: item.child.map((xItem) => {
            return { id: xItem.category_id, childName: xItem.name };
          }),
        });
      });
      return (
        <div>
          {data[item.key]?.slice(0, 2)?.map((xItem, index) => {
            return (
              <div key={index}>
                <div>{xItem?.parent_category_name}</div>
                <div className={`${xItem?.parent_category_name && "ml-[7px]"}`}>
                  {xItem?.child?.map((item) => {
                    return (
                      <div key={item.category_id}>
                        {(xItem?.parent_category_name ? "- " : "") + item.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {data[item.key]?.length > 2 && (
            <div
              className=" cursor-pointer mt-8p text-colorDarkBlue text-sm font-bold"
              onClick={() => {
                setViewData(tempData);
                setIsViewData(true);
                setTitle("Live Domains");
              }}
            >
              View More
            </div>
          )}
        </div>
      );
    } else if (item.key === "roles") {
      let tempData = [];
      data[item.key]?.forEach((item) => {
        tempData.push({ id: item.role_id, parentName: item.role_name });
      });
      return (
        <div>
          {data[item.key].slice(0, 2)?.map((item) => {
            return <div key={item.role_id}>{item.role_name}</div>;
          })}
          {data[item.key]?.length > 2 && (
            <div
              className=" cursor-pointer mt-8p text-colorDarkBlue text-sm font-bold"
              onClick={() => {
                setViewData(tempData);
                setIsViewData(true);
                setTitle("Roles");
              }}
            >
              View More
            </div>
          )}
        </div>
      );
    } else if (item.key === "area_of_operations") {
      let tempData = [];
      let charLength = "";

      Array.isArray(data[item.key]) &&
        data[item.key]?.forEach((item) => {
          charLength += item.state.state_name;
          tempData.push({
            id: item.state.id,
            parentName: item.state.state_name,
            childData: item.cities.map((xItem) => {
              charLength += xItem.name;
              return { id: xItem.id, childName: xItem.name };
            }),
          });
        });
      return (
        <>
          {Array.isArray(data[item.key]) && !isEmpty(data[item.key]) ? (
            <div>
              {(
                (charLength?.length < 30
                  ? data[item?.key]
                  : data[item?.key].slice(0, 1)) || []
              ).map((item) => {
                return (
                  <>
                    <div key={item.state.id}>{item.state.state_name}</div>
                    {item?.cities.slice(0, 2)?.map((xItem) => {
                      return (
                        <div
                          className={`${item.state.state_name && "ml-[8px]"}`}
                          key={xItem.id}
                        >
                          {(item.state.state_name ? "- " : "") + xItem.name}
                        </div>
                      );
                    })}
                  </>
                );
              })}
              {charLength?.length > 30 && (
                <div
                  className=" cursor-pointer mt-8p text-colorDarkBlue text-sm font-bold"
                  onClick={() => {
                    setViewData(tempData);
                    setIsViewData(true);
                    setTitle("Area of Operations");
                  }}
                >
                  View More
                </div>
              )}
            </div>
          ) : (
            data[item.key]
          )}
        </>
      );
    } else {
      return data[item.key];
    }
  };

  const saveHandler = async (date) => {
    const body = {
      organisation_id: selectedUser?.organisation_details?.organisation_id,
      is_suspended: 1,
      suspend_date: moment(date).format("YYYY-MM-DD"),
    };
    const res = await apiCallPost(URLS.ADMIN_SUSPEND_NP_USER, body, true);
    if (res?.data?.data) {
      setIsPopupOpen(false);
      let errorMessage = res.data?.data?.message;
      setIsSuccess(true);
      setShowMsg(errorMessage);
      getNPList();
    }
  };

  const handlePopup = () => {
    setIsMoreItem(false);
    let text =
      "Are you sure, you want to Revoke Suspension of this Organization?";
    let title = "Revoke";
    ToastMessages(text, "", title, "No", "Yes").then(async (value) => {
      if (value === true) {
        const body = {
          organisation_id: selectedUser?.organisation_details?.organisation_id,
          is_suspended: 0,
        };
        const res = await apiCallPost(URLS.ADMIN_SUSPEND_NP_USER, body, true);
        if (res?.data?.data) {
          let message = res.data?.data?.message;
          setIsSuccess(true);
          setShowMsg(message);
          getNPList();
        }
      }
    });
  };

  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  useEffect(() => {
    getFilterMetaData();
  }, []);

  const getFilterMetaData = async () => {
    const response = await apiCallPost(URLS.ADMIN_NP_PROFILE_META, {}, true);
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      updateFilterDropdownOptions(data, false);
    }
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
    <>
      {currentPage === VIEWINTEREST_PAGE && (
        <ViewInterestUser
          selectedUserParent={selectedUser}
          setCurrentPage={setCurrentPage}
          VIEW_PAGE={viewPage}
        />
      )}
      {currentPage === VIEW_CONFIG_PAGE && (
        <ManageProfileDetails
          selectedUserParent={selectedUser}
          setCurrentPage={setCurrentPage}
          setViewPage={setViewPage}
        />
      )}
      <div
        className={`${
          (currentPage === VIEWINTEREST_PAGE ||
            currentPage === VIEW_CONFIG_PAGE) &&
          "hidden"
        }`}
      >
        <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
          <Breadcrum />
          <div className="flex flex-wrap pb-1 justify-between gap-1">
            <div className="font-bold text-xl leading-30p text-colorLightBlack">
              Manage NP Profile
            </div>
          </div>
          <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
            <div className="text-base text-colorLightBlack pb-1 flex-wrap">
              <SearchBar
                setSearchPayload={setSearchPayload}
                isSubmitted={isSubmitted}
                setIsSubmitted={setIsSubmitted}
                resetFilterData={() => updateFilterDropdownOptions({}, true)}
              />
              {isSubmitted && (
                <>
                  <div className="mt-24p flex justify-between items-center text-base text-colorLightBlack pb-1 flex-wrap">
                    <div className="font-bold">List of NPs</div>
                    <div className="relative">
                      <div
                        onClick={() => openFilterPopup()}
                        className="rounded-[4px] font-bold  border border-colorDarkGrey/20 md:min-w-[87px] flex justify-between items-center px-10p text-sm cursor-pointer h-36p"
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
                  <NpsProfileList>
                    <TableCrud
                      tHead={tableHead}
                      tBody={tableBody}
                      expandableRows={false}
                      pagination={true}
                      paginationServer={true}
                      paginationPerPage={perPage}
                      totalPages={totalPages}
                      onChangeRowsPerPage={handlePerRowsChange}
                      onChangePage={handlePageChange}
                      className="nps-profile-table border border-colorGreyLight rounded-lg"
                    />
                  </NpsProfileList>{" "}
                </>
              )}
            </div>
          </div>
        </div>

        {isSubmitted && filterPopup ? (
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
        {isViewData && (
          <ViewList
            title={title}
            setShowInfo={setIsViewData}
            viewListData={viewData}
          />
        )}
        {isPopupOpen && (
          <SuspendPopup
            handleClosePopup={() => setIsPopupOpen(false)}
            saveHandler={saveHandler}
          />
        )}

        {showAccount && (
          <AddAccountManager
            setShowAccount={setShowAccount}
            selectedUser={selectedUser}
            getNPList={getNPList}
            setShowMsg={setShowMsg}
            setIsSuccess={setIsSuccess}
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
    </>
  );
};

export default ManageNpProfile;
