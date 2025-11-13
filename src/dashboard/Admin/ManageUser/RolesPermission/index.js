import React, { useContext, useEffect, useState } from "react";
import FilterPopup from "../../../../common/FilterPopup";
import SearchField from "../../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import Breadcrum from "../../../../common/breadCrum";
import FilterIcon from "../../../../common/icons/FilterIcon";
import SubmitBtn from "../../../../common/submitBtn";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../../utils/api";
import { isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import CreateRole from "./CreateRole";
import RoleListing from "./RoleListing";
import { inputsJSON } from "./utils";

const ManageUserRolesPermission = () => {
  const [selectedUserRow, setSelectedUserRow] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [listing, setListing] = useState({});

  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [filterCount, setFilterCount] = useState(0);

  // for search
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);

  const [createModal, setCreateModal] = useState(false);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  const handelCreateRole = () => {
    setCreateModal(true);
  };

  const setChildToParentValue = (value) => {
    setFilterPopup(value);
  };

  useEffect(() => {
    getFilterMeta();
  }, []);

  useEffect(() => {
    getListing();
  }, [searchKey, filtersPayload]);

  const getListing = async () => {
    const payload = {
      search: searchKey || "",
      filter: filtersPayload,
    };
    const res = await apiCallPost(URLS.ADMIN_USER_ROLE_LISTING, payload, true);
    if (res?.status === 200 && res?.data?.data) {
      setListing(res.data.data);
    }
  };

  const getFilterMeta = async () => {
    const payload = {};
    const res = await apiCallPost(
      URLS.ADMIN_USER_ROLE_FILTER_META,
      payload,
      true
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

  // search autocomplete function
  const getAutoComplete = async () => {
    let payload = {
      filter: filtersPayload,
    };
    if (!isEmpty(debouncedQuery)) {
      payload.search = debouncedQuery;
    }
    const res = await apiCallPost(
      URLS.ADMIN_USER_ROLE_LISTING,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item.id,
          searchY: item.role,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />

      {createModal ? (
        <CreateRole
          closePopup={() => {
            setSelectedUserRow({});
            setCreateModal(false);
          }}
          getListing={getListing}
          editID={selectedUserRow?.id}
          setIsSuccess={setIsSuccess}
          setShowMsg={setShowMsg}
        />
      ) : (
        <>
          <div className="flex items-center justify-between gap-1 mb-1">
            <div className="font-bold text-xl leading-30p text-colorLightBlack">
              Roles & Permissions
            </div>

            <div className="shrink-0">
              <SubmitBtn
                type="button"
                className={`button-outline button-small ${
                  !getPermission?.can_edit && "disable"
                }`}
                name="Create User Role"
                onClickFunc={handelCreateRole}
              />
            </div>
          </div>
          <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
            <div className="flex items-center justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-1">
              <div className="font-bold block text-base text-colorLightBlack ">
                List of Role
              </div>
              <div className="flex flex-wrap items-start justify-between md:flex-row relative w-full md:w-auto gap-12p">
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
                  className="rounded-[4px] border border-colorDarkGrey/20 min-w-[87px] flex justify-between items-center px-8p text-sm cursor-pointer h-36p"
                >
                  <FilterIcon />
                  Filter
                  {filterCount > 0 && (
                    <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                      {filterCount}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* User Table Call and passing props */}
            <RoleListing
              roleList={listing}
              setCreateModal={setCreateModal}
              setChildToParentValue={setChildToParentValue}
              setSelectedUserRow={setSelectedUserRow}
              selectedUserRow={selectedUserRow}
              setShowMsg={setShowMsg}
              setIsSuccess={setIsSuccess}
              getListing={getListing}
            />
          </div>
        </>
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
  );
};

export default ManageUserRolesPermission;
