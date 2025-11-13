import React, { useEffect, useState, useContext } from "react";
import Breadcrum from "../../../../common/breadCrum";
import SearchField from "../../../../common/FormsFields/SearchField";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import UserListing from "./UserListing";
import FilterIcon from "../../../../common/icons/FilterIcon";
import SubmitBtn from "../../../../common/submitBtn";
import FilterPopup from "../../../../common/FilterPopup";
import CreateUser from "./CreateUser";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import { inputsJSON } from "./utils";
import { isEmpty } from "../../../../utils/common";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";

const ManageUserList = () => {
  const [isCreateUserPopup, setIsCreateUserPopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [userList, setUserList] = useState([]);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState();
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [dropdownStatusOption, setDropdownStatusOption] = useState();
  const [dropdownUserRoleOption, setDropdownUserRoleOption] = useState();
  const getPermission = useContext(PermissionContext)?.getAdminPermission();
  // call apis in useEffect
  useEffect(() => {
    getUserList();
  }, [searchKey, filtersPayload]);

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
      URLS.ADMIN_MANAGE_USER_LIST,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item.user_id,
          searchY: item.full_name,
          searchZ: item.email,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  useEffect(() => {
    getFilterMetaData();
  }, []);
  // api call for get user list
  const getUserList = async (filters = filtersPayload) => {
    const payload = {
      search: searchKey || "",
      filters,
    };
    const data = await apiCallPost(URLS?.ADMIN_MANAGE_USER_LIST, payload, true);
    if (data?.data?.status === "success") {
      setUserList(data?.data?.data);
    }
  };

  const getFilterMetaData = async () => {
    const response = await apiCallPost(URLS.ADMIN_USER_META, {}, true);
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      updateFilterDropdownOptions(data, false);
      const optionsStatus = data.status.map((data) => {
        return {
          label: data.label,
          value: data.value,
        };
      });
      const optionsUserRole = data.adminRole.map((data) => {
        return {
          label: data.label,
          value: data.value,
        };
      });
      setDropdownStatusOption(optionsStatus);
      setDropdownUserRoleOption(optionsUserRole);
    }
  };

  const updateFilterDropdownOptions = (filterMetaData = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
    }
    const _filterInputs = filterInputs.map((input) => {
      if (input.type === "dropdown") {
        return {
          ...input,
          options: filterMetaData[input?.fetchKey] || [],
          value: reset ? "" : input.value,
        };
      }
      return input;
    });
    setFilterInputs(_filterInputs);
  };

  const handleAddUser = () => {
    setSelectedUser({});
    setIsCreateUserPopup(!isCreateUserPopup);
    if (!isCreateUserPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const setChildToParentValue = (value) => {
    setIsCreateUserPopup(value);
  };

  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex items-center justify-between flex-wrap gap-1 mb-1">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          User List
        </div>

        <div className="flex items-center justify-between w-full sm:w-auto gap-12p">
          <SubmitBtn
            type="button"
            className={`button-small ${!getPermission?.can_edit && "disable"}`}
            name="Add User"
            onClickFunc={handleAddUser}
          />
        </div>
      </div>

      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex items-center justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-1">
          <div className="font-bold block text-base text-colorLightBlack ">
            List of User details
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

        {/* User Table Call and passing props */}
        <UserListing
          userList={userList}
          setIsCreateUserPopup={setIsCreateUserPopup}
          setSelectedUser={setSelectedUser}
          selectedUser={selectedUser}
          setChildToParentValue={setChildToParentValue}
          getUserList={getUserList}
        />

        {isCreateUserPopup && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {isCreateUserPopup && (
          <CreateUser
            setChildToParentValue={setChildToParentValue}
            setIsSuccess={setIsSuccess}
            setShowMsg={setShowMsg}
            getUserList={getUserList}
            dropdownStatusOption={dropdownStatusOption}
            dropdownUserRoleOption={dropdownUserRoleOption}
            setIsCreateUserPopup={setIsCreateUserPopup}
            setSelectedUser={setSelectedUser}
            selectedUser={selectedUser}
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
  );
};

export default ManageUserList;
