import moment from "moment";
import { useContext, useEffect, useState } from "react";
import swal from "sweetalert";
import Breadcrum from "../../../../common/breadCrum";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import SearchField from "../../../../common/FormsFields/SearchField";
import CloseIcon from "../../../../common/icons/CloseIcon";
import FilterIcon from "../../../../common/icons/FilterIcon";
import SubmitBtn from "../../../../common/submitBtn";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../../utils/api";
import { isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import CreateUserGroup from "./CreateUserGroup";
import UserGroupListing from "./UserGroupListing";

const ManageUserGroup = () => {
  const initialState = {
    groupName: [],
    status: [],
    modifiedBy: [],
    toDate: "",
    fromDate: "",
  };
  const [isCreateUserGroup, setIsCreateUserGroup] = useState(false);
  const [isViewDetailPopup, setIsViewDetailPopup] = useState(false);
  const [groupList, setGroupList] = useState([]);
  const [selectedRow, setSelectedRow] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const [isIntrestFilter, setIsIntrestFilter] = useState(false);
  const [filterMeta, setFilterMeta] = useState(initialState);
  const [filterOptions, setFilterOptions] = useState([]);
  const [totalFilterCount, setTotalFilterCount] = useState(0);

  const [editMode, setEditMode] = useState(false);
  // for search
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(null);
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    getGroupData(searchKey);
  }, [searchKey]);

  const getGroupData = async (search) => {
    let payload = {};
    if (search) {
      payload.search = search;
    }
    const data = await apiCallPost(URLS?.GET_USER_GROUPS, payload, true);
    if (data?.data?.status === "success") {
      setGroupList(data?.data?.data);
    }
  };

  const handleCreateUserGroup = () => {
    setEditMode(false);
    setIsCreateUserGroup(!isCreateUserGroup);
    if (!isCreateUserGroup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  const setChildToParentValue = (value) => {
    setIsIntrestFilter(value);
    setIsCreateUserGroup(value);
  };

  const changeHandlerMulti = (dataSet, dropDownType) => {
    let _filterMeta = {};
    if (dropDownType !== "fromDate" && dropDownType !== "toDate") {
      let getVal = [];
      dataSet.map((item) => {
        getVal.push(item);
      });
      let getValues = [...getVal];
      _filterMeta = { ...filterMeta, [dropDownType]: getValues };
    } else {
      _filterMeta = {
        ...filterMeta,
        [dropDownType]: dataSet,
      };
    }
    setFilterMeta(_filterMeta);
    const _filterCount =
      _filterMeta?.status?.length +
      _filterMeta?.groupName?.length +
      _filterMeta?.modifiedBy?.length +
      (_filterMeta?.fromDate ? 1 : 0) +
      (_filterMeta?.toDate ? 1 : 0);
    setTotalFilterCount(_filterCount);
    if (_filterCount === 0) {
      clearField();
    }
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
    getModifiedData();
  }, []);

  const getModifiedData = async () => {
    const res = await apiCallPost(URLS.USER_GROUP_META, {}, true);
    if (res?.status === 200 && res?.data?.data) {
      setFilterOptions(res?.data?.data);
    }
  };

  const getFilteredData = async (_filterMeta = filterMeta) => {
    let payload = {};
    Object.keys(_filterMeta).forEach((item) => {
      let data = _filterMeta[item];
      if (!isEmpty(data)) {
        let payloadArr = [];
        data?.map((X) => payloadArr.push(X.value));
        payload[item] = [...payloadArr];
      } else if (!Array.isArray(data) && data !== "") {
        if (["fromDate", "toDate"].includes(item)) {
          let _date = moment(data).format("YYYY-MM-DD");
          payload[item] = _date;
        } else {
          payload[item] = data;
        }
      }
    });
    const realPayload = {
      search: searchKey,
    };
    if (Object.keys(payload).length) {
      realPayload.filters = payload;
    }
    const res = await apiCallPost(URLS.GET_USER_GROUPS, realPayload, true);
    if (res.status === 200 && res.data.data) {
      setIsIntrestFilter(false);
      setGroupList(res?.data?.data);
      document.body.classList.remove("overflow-hidden");
    }
  };

  const clearField = () => {
    setFilterMeta(initialState);
    setIsIntrestFilter(false);
    document.body.classList.remove("overflow-hidden");
    setTotalFilterCount(0);
    getFilteredData(initialState);
  };

  const handleIntrestFilter = () => {
    setIsIntrestFilter(!isIntrestFilter);
    if (!isIntrestFilter) {
      getModifiedData();
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  // search autocomplete function
  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      const res = await apiCallPost(URLS.GET_USER_GROUPS, payload, true, false);
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.groupName,
            searchY: item.description,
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

  const intrestFilter = () => {
    return (
      <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[14] flex">
        <div className="shadow-lightGrey bg-colorWhite top-0 transform-none w-[348px] flex fixed right-0 h-screen">
          <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg">
            <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-14p">
              <div className="font-bold text-xl text-color[#252C32] relative">
                Filter
              </div>
              <div className="cursor-pointer" onClick={handleClosePopup}>
                <CloseIcon />
              </div>
            </div>
            <div className="px-24p pt-10p overflow-y-auto flex-auto">
              <DropdownInput
                title="Group Name"
                name="groupName"
                placeholder="Group Name"
                value={optionRenderer(filterMeta["groupName"])}
                options={filterOptions?.groupName}
                className=""
                onChange={(e) => changeHandlerMulti(e, "groupName")}
                isMulti={true}
                chips={true}
              />
              <DropdownInput
                title="Status"
                name="status"
                placeholder="Status"
                value={optionRenderer(filterMeta["status"])}
                options={filterOptions?.status}
                className=""
                onChange={(e) => changeHandlerMulti(e, "status")}
                isMulti={true}
                chips={true}
              />
              <DropdownInput
                title="Modified By"
                name="modifiedBy"
                placeholder="Modified By"
                value={optionRenderer(filterMeta["modifiedBy"])}
                options={filterOptions?.modifiedBy}
                className=""
                onChange={(e) => changeHandlerMulti(e, "modifiedBy")}
                isMulti={true}
                chips={true}
              />
              <DateInput
                name="Modified From"
                passDateToComponent={(date) =>
                  changeHandlerMulti(date, "fromDate")
                }
                selectedDate={filterMeta?.fromDate}
                classParent="BINGN mb-20p ondcDropdown"
                dateFormat="dd/MM/yyyy"
              />
              <DateInput
                name="Modified To"
                passDateToComponent={(date) =>
                  changeHandlerMulti(date, "toDate")
                }
                selectedDate={filterMeta?.toDate}
                dateFormat="dd/MM/yyyy"
                minDate={filterMeta?.fromDate}
              />
            </div>
            <div className="p-24p">
              <SubmitBtn
                type="submit"
                onClickFunc={() => getFilteredData()}
                name="Apply"
                className={`mb-1 ${
                  isEmpty(checkEmpty()) &&
                  (filterMeta?.fromDate || filterMeta?.toDate) == ""
                    ? "disable"
                    : ""
                }`}
              />
              <SubmitBtn
                type="submit"
                onClickFunc={clearField}
                name="Clear"
                className={` button-outline ${
                  isEmpty(checkEmpty()) &&
                  (filterMeta?.fromDate || filterMeta?.toDate) == ""
                    ? "disable"
                    : ""
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const disableUser = () => {
    swal({
      title: "Activate User Group",
      text: "Are you sure you want to Activate this User Group?",
      buttons: {
        no: {
          text: "No",
          value: false,
        },
        yes: {
          text: "Yes",
          value: true,
        },
        closeModal: true,
        defeat: false,
      },
    }).then(async (value) => {
      if (value === true) {
        const payload = {
          group_name: selectedRow?.groupName,
          status: 1,
          description: selectedRow?.description,
          group_id: selectedRow.groupId,
        };
        const data = await apiCallPost(URLS.UPDATE_USER_GROUP, payload, true);
        if (data?.data?.status === "success") {
          setShowMsg(data?.data?.data?.message);
          setIsSuccess(true);
          setSelectedRow("");
          getGroupData();
        }
      }
    });
  };

  const checkEmpty = () =>
    Object.keys(filterMeta).filter((item) => !isEmpty(filterMeta[item]));

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex items-center justify-between flex-wrap gap-1 mb-1">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          User Group
        </div>

        <div
          className={`flex items-center justify-between w-full sm:w-auto gap-12p ${
            !getPermission?.can_edit && "disable"
          }`}
        >
          <SubmitBtn
            type="button"
            className={"button-outline button-small"}
            name="Create User Group"
            onClickFunc={handleCreateUserGroup}
          />
        </div>
      </div>

      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex items-center justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-1">
          <div className="font-bold block text-base text-colorLightBlack ">
            User Group List
          </div>
          <div className="flex flex-wrap items-start justify-between md:flex-row relative w-full md:w-auto gap-12p">
            <div className="w-full md:w-auto">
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
              onClick={handleIntrestFilter}
              className="rounded-[4px] border border-colorDarkGrey/20 flex justify-between items-center px-8p text-sm cursor-pointer h-36p"
            >
              <FilterIcon />
              {totalFilterCount > 0 && (
                <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                  {totalFilterCount}
                </span>
              )}
            </div>
            {isIntrestFilter && (
              <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
            )}
            {isIntrestFilter && intrestFilter()}
          </div>
        </div>

        {/* User Table Call and passing props */}
        <UserGroupListing
          groupList={groupList}
          setChildToParentValue={setChildToParentValue}
          setSelectedRow={setSelectedRow}
          selectedRow={selectedRow}
          setIsSuccess={setIsSuccess}
          setIsCreateUserGroup={() => {
            setIsCreateUserGroup(true);
            setEditMode(true);
          }}
          setIsViewDetailPopup={setIsViewDetailPopup}
          isViewDetailPopup={isViewDetailPopup}
          setShowMsg={setShowMsg}
          disableUser={disableUser}
          getGroupData={getGroupData}
        />

        {isCreateUserGroup && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {isCreateUserGroup && (
          <CreateUserGroup
            setChildToParentValue={setChildToParentValue}
            editMode={editMode}
            getListing={getGroupData}
            selectedData={selectedRow}
            setShowMsg={setShowMsg}
            setIsSuccess={setIsSuccess}
            setSelectedRow={setSelectedRow}
          />
        )}

        {showMsg && (
          <ToastSucessMsg
            msgData={showMsg}
            isSuccess={isSuccess}
            setState={setShowMsg}
            heading="Notification"
          />
        )}
      </div>
    </div>
  );
};

export default ManageUserGroup;
