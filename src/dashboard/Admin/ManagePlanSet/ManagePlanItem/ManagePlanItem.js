import React, { useContext, useEffect, useMemo, useState } from "react";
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
import CreatePlanItemPopup from "./CreatePlanItemPopup";
import PlanItemTable from "./PlanItemTable";
import PlanitemMapRequirement from "./PlanitemMapRequirement";
import { inputsJSON, tabData } from "./utils";

const ManagePlanItem = () => {
  const [tabsData, setTabsData] = useState(tabData);
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [dropdownVerticalOption, setDropdownVerticalOption] = useState();
  const [dropdownStageOption, setDropdownStageOption] = useState();
  const [dropdownStatusOption, setDropdownStatusOption] = useState();
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [planitemData, setPlanitemData] = useState([]);
  const [perPage, setPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState("");
  const [selectPlanitemData, setSelectPlanitemData] = useState([]);
  const [isCreatePlanItemPopup, setIsCreatePlanItemPopup] = useState(false);
  const [editCreatePlanitemPopup, setEditCreatePlanitemPopup] = useState(false);
  const [isMapRequirementVisible, setIsMapRequirementVisible] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState({});
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      const res = await apiCallPost(
        URLS.MANAGE_PLAN_ITEM_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item?.planitem_id?.toString(),
            searchY: item?.title,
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
  // tab data start
  useEffect(() => {
    getTabData();
  }, []);

  const handleSelectedPlanItem = (planItem) => {
    setSelectPlanitemData(planItem);
  };

  const getTabData = async () => {
    //setting vertical id to tab data
    const payload = {};
    const data = await apiCallPost(URLS.MANAGE_PLAN_ITEM_META, payload, true);
    if (data?.data?.status === "success") {
      updateFilterDropdownOptions(data.data.data, false);
      // const arr = data?.data?.data?.vertical_type || [];
      // const updatedTabData = [];
      // for (let i = 2; i <= 6; i++) {
      //   const apiObj = arr.find((tab) => tab.value === i);
      //   updatedTabData.push({
      //     ...tabData.find((tab) => tab.id === i),
      //     id: +apiObj?.value || tabData.find((tab) => tab.id === i).id,
      //   });
      // }
      // setTabsData(updatedTabData);

      //Setting Drpdown Input Values
      const statusValues = data?.data?.data?.status;
      const top2StatusValues = statusValues.slice(0, 2);
      setDropdownVerticalOption(data?.data?.data?.vertical);
      setDropdownStageOption(data?.data?.data?.stage);
      setDropdownStatusOption(top2StatusValues);
    }
  };

  const changeTab = (id) => {
    setEditCreatePlanitemPopup(false);
    const _tabsData = JSON.parse(JSON.stringify(tabsData));
    const updatedData = _tabsData.map((tab) => {
      if (tab.id === id) {
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsData(updatedData);
  };

  const selectedTabData = useMemo(
    () => tabsData?.find((tab) => tab.selected),
    [tabsData]
  );

  const selectedTab = selectedTabData?.name;
  const selectedTabID = selectedTabData?.id;

  // tab code end

  useEffect(() => {
    getManagePlanitemList();
  }, [selectedTabID, searchKey, editCreatePlanitemPopup, filtersPayload]);

  const getManagePlanitemList = async (
    page = 1,
    perPage = 20,
    filters = filtersPayload
  ) => {
    const payload = {
      page_number: page,
      page_size: perPage,
      vertical_type: selectedTabID,
      search: searchKey,
      filters,
    };
    const data = await apiCallPost(URLS.MANAGE_PLAN_ITEM_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setPlanitemData(data.data.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  const handelCreatePlanItemPopup = () => {
    setIsCreatePlanItemPopup(!isCreatePlanItemPopup);
    if (!isCreatePlanItemPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const setChildToParentValue = (value) => {
    setIsCreatePlanItemPopup(value);
  };

  const handleEditPlanitem = () => {
    setIsCreatePlanItemPopup(!isCreatePlanItemPopup); //to open popupchack
    setEditCreatePlanitemPopup(!editCreatePlanitemPopup); // to edit CreateResourcePopup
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

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="font-bold text-xl text-colorLightBlack mb-1">
        Manage Plan Item
      </div>
      {isMapRequirementVisible ? (
        <PlanitemMapRequirement
          selectPlanitemData={selectPlanitemData}
          isMapRequirementVisible={isMapRequirementVisible}
          setIsMapRequirementVisible={setIsMapRequirementVisible}
          getManagePlanitemList={getManagePlanitemList}
          setSearchKey={setSearchKey}
        />
      ) : (
        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
          <div className="flex justify-between pb-1 flex-wrap gap-1">
            <div>
              <span className="font-bold block text-base text-colorLightBlack ">
                Plan Items List
              </span>
              <span className="block text-sn text-colorGrey">
                Manage and edit plan items created by you.
              </span>
            </div>
            <div className="flex relative w-full md:w-auto">
              <div className="flex flex-wrap items-start md:flex-row relative w-full md:w-auto gap-1">
                <div className="w-full md:w-[160px]">
                  <SubmitBtn
                    type="button"
                    className={`button-outline button-small ${
                      !getPermission?.can_edit && "disable"
                    }`}
                    name="Create Plan Item"
                    onClickFunc={handelCreatePlanItemPopup}
                  />
                </div>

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
                  onClick={() => setFilterPopup(true)}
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
          </div>

          {/*----------start tab-------------*/}
          <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar">
            <div className="mb-1 tabs flex flex-auto gap-1 items-center relative shrink-0">
              {tabsData.map((tab) => {
                return (
                  <button
                    key={tab.uniID}
                    id={tab.uniID ? tab.uniID : ""}
                    onClick={() => changeTab(tab.id)}
                    className={`${tab.disable && "disable"}   ${
                      tab.selected
                        ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                        : "font-normal"
                    } 
                    tab text-left relative text-colorDarkGrey py-10p hover:text-colorLightBlack focus:outline-none text-sm shrink-0`}
                  >
                    {tab.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div id="panels" className="w-full">
            {selectedTab === "Policy" ? (
              <div
                className={`panel-2 tab-content ${
                  selectedTab === "Policy" ? "active" : ""
                }`}
              >
                <PlanItemTable
                  planitemData={planitemData}
                  handleEditPlanitem={handleEditPlanitem}
                  setIsMapRequirementVisible={setIsMapRequirementVisible}
                  handleSelectedPlanItem={handleSelectedPlanItem}
                  editCreatePlanitemPopup={editCreatePlanitemPopup}
                  setEditCreatePlanitemPopup={setEditCreatePlanitemPopup}
                  getManagePlanitemList={getManagePlanitemList}
                  setPerPage={setPerPage}
                  perPage={perPage}
                  totalPages={totalPages}
                />
              </div>
            ) : null}
            {selectedTab === "Tech" ? (
              <div
                className={`panel-2 tab-content ${
                  selectedTab === "Tech" ? "active" : ""
                }`}
              >
                <PlanItemTable
                  planitemData={planitemData}
                  handleEditPlanitem={handleEditPlanitem}
                  setIsMapRequirementVisible={setIsMapRequirementVisible}
                  handleSelectedPlanItem={handleSelectedPlanItem}
                  getManagePlanitemList={getManagePlanitemList}
                  setPerPage={setPerPage}
                  perPage={perPage}
                  totalPages={totalPages}
                />
              </div>
            ) : null}
            {selectedTab === "Operational Readiness" ? (
              <div
                className={`panel-2 tab-content ${
                  selectedTab === "Operational Readiness" ? "active" : ""
                }`}
              >
                <PlanItemTable
                  planitemData={planitemData}
                  handleEditPlanitem={handleEditPlanitem}
                  setIsMapRequirementVisible={setIsMapRequirementVisible}
                  handleSelectedPlanItem={handleSelectedPlanItem}
                  getManagePlanitemList={getManagePlanitemList}
                  setPerPage={setPerPage}
                  perPage={perPage}
                  totalPages={totalPages}
                />
              </div>
            ) : null}
            {selectedTab === "Growth" ? (
              <div
                className={`panel-2 tab-content ${
                  selectedTab === "Growth" ? "active" : ""
                }`}
              >
                <PlanItemTable
                  planitemData={planitemData}
                  handleEditPlanitem={handleEditPlanitem}
                  setIsMapRequirementVisible={setIsMapRequirementVisible}
                  handleSelectedPlanItem={handleSelectedPlanItem}
                  getManagePlanitemList={getManagePlanitemList}
                  setPerPage={setPerPage}
                  perPage={perPage}
                  totalPages={totalPages}
                />
              </div>
            ) : null}
            {selectedTab === "Generic" ? (
              <div
                className={`panel-2 tab-content ${
                  selectedTab === "Generic" ? "active" : ""
                }`}
              >
                <PlanItemTable
                  planitemData={planitemData}
                  handleEditPlanitem={handleEditPlanitem}
                  setIsMapRequirementVisible={setIsMapRequirementVisible}
                  handleSelectedPlanItem={handleSelectedPlanItem}
                  getManagePlanitemList={getManagePlanitemList}
                  setPerPage={setPerPage}
                  perPage={perPage}
                  totalPages={totalPages}
                />
              </div>
            ) : null}
          </div>
          {isCreatePlanItemPopup && (
            <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          )}
          {isCreatePlanItemPopup && (
            <CreatePlanItemPopup
              setChildToParentValue={setChildToParentValue}
              dropdownVerticalOption={dropdownVerticalOption}
              dropdownStageOption={dropdownStageOption}
              dropdownStatusOption={dropdownStatusOption}
              setShowMsg={setShowMsg}
              setIsSuccess={setIsSuccess}
              getManagePlanitemList={getManagePlanitemList}
              selectPlanitemData={selectPlanitemData} //selected filed data
              editCreatePlanitemPopup={editCreatePlanitemPopup} // to eable edit mode
              setEditCreatePlanitemPopup={setEditCreatePlanitemPopup}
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
      )}
    </div>
  );
};

export default ManagePlanItem;
