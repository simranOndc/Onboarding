import React, { useContext, useEffect, useState } from "react";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import Breadcrum from "../../../common/breadCrum";
import FilterIcon from "../../../common/icons/FilterIcon";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import CategoryListing from "./CategoryListing";
import CreateCategoryPopup from "./CreateCategoryPopup";

import FilterPopup from "../../../common/FilterPopup";
import { inputsJSON } from "./constant";
const ManageCategory = () => {
  const [categoryList, setCategoryList] = useState([]);
  const [dropdownStatusOption, setDropdownStatusOption] = useState();
  const [dropdownParentCategory, setDropdownParentCategory] = useState();
  const [isCreateCategoryPopup, setIsCreateCategoryPopup] = useState(false);
  const [editCategoryPopup, setEditCategoryPopup] = useState(false);
  const [selectedCategoryRow, setSelectedCategoryRow] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState({});
  const getPermission = useContext(PermissionContext)?.getAdminPermission();
  // api call for get category list

  useEffect(() => {
    getFiterMeta();
  }, []);
  // call apis in useEffect
  useEffect(() => {
    getCategoryList();
    getDropDownValues();
  }, [searchKey, filtersPayload]);

  // search autocomplete function
  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.suggestiveSearch = debouncedQuery;
      }
      const res = await apiCallPost(
        URLS.GET_CATEGORY_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchS: item.category_id,
            searchX: item.name,
            searchY: item.parent_category_name,
            searchZ: item.reg_mapping_code,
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

  const getCategoryList = async () => {
    let payload = {};
    if (Number.isInteger(searchKey)) {
      payload.isId = true;
    } else {
      payload.isId = false;
    }
    payload.search = searchKey;
    payload = { ...payload, ...filtersPayload };
    const data = await apiCallPost(URLS?.GET_CATEGORY_LIST, payload, true);
    if (data?.data?.status === "success") {
      setCategoryList(data?.data?.data);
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

  // api call for get dropdown value
  const getDropDownValues = async () => {
    const data = await apiCallPost(URLS.CREATE_CATEGORY_META, {}, true);
    if (data?.data?.status === "success") {
      const optionsStatus = data.data.data.status.map((data) => {
        return {
          label: data.label,
          value: data.value,
        };
      });
      const optionsCategory = [];
      data.data.data.Category.map((data) => {
        if (data.value === null) {
          optionsCategory.push({ label: data.label, value: 0 });
        } else {
          optionsCategory.push({ label: data.label, value: data.value });
        }
      });
      setDropdownStatusOption(optionsStatus);
      setDropdownParentCategory(optionsCategory);
    }
  };

  //category popup actions
  const handleCreateCategoryPopup = () => {
    setIsCreateCategoryPopup(!isCreateCategoryPopup);
    if (!isCreateCategoryPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const setChildToParentValue = (value) => {
    setIsCreateCategoryPopup(value);
    setEditCategoryPopup(value);
  };

  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  const getFiterMeta = async () => {
    const response = await apiCallPost(
      URLS.DOMAIN_META_FILTER,
      {},
      true,
      false
    );
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      updateFilterDropdownOptions(data, false);
    }
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex items-center justify-between gap-1 mb-1">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          Manage Domain
        </div>
        <SubmitBtn
          type="button"
          className={`button-outline button-small ${
            !getPermission?.can_edit && "disable"
          }`}
          name="Create Domain"
          onClickFunc={handleCreateCategoryPopup}
        />
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap gap-1">
          <div className="font-bold block text-base text-colorLightBlack ">
            List of Domain
            <p className="font-normal">
              Manage and edit domain created by you.
            </p>
          </div>
          <div className="flex gap-1 relative w-full md:w-auto">
            <div className="flex flex-wrap items-start md:flex-row relative w-full md:w-auto gap-1">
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
        {/* Category Table Call and passing props */}
        <CategoryListing
          categoryList={categoryList}
          setChildToParentValue={setChildToParentValue}
          setSelectedCategoryRow={setSelectedCategoryRow}
          selectedCategoryRow={selectedCategoryRow}
        />
        {/* Category popup Call and passing props */}
        {isCreateCategoryPopup && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {isCreateCategoryPopup && (
          <CreateCategoryPopup
            setChildToParentValue={setChildToParentValue}
            dropdownStatusOption={dropdownStatusOption}
            dropdownParentCategory={dropdownParentCategory}
            setEditCategoryPopup={setEditCategoryPopup}
            editCategoryPopup={editCategoryPopup}
            getCategoryList={getCategoryList}
            setSelectedCategoryRow={setSelectedCategoryRow}
            selectedCategoryRow={selectedCategoryRow}
            setShowMsg={setShowMsg}
            setIsSuccess={setIsSuccess}
            getFiterMeta={getFiterMeta}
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
      {filterPopup && (
        <FilterPopup
          closePopup={() => setFilterPopup(false)}
          inputs={filterInputs}
          setInputs={setFilterInputs}
          submitValues={(values, count) => {
            setFiltersPayload(values);
            setFilterCount(count);
          }}
        />
      )}
    </div>
  );
};

export default ManageCategory;
