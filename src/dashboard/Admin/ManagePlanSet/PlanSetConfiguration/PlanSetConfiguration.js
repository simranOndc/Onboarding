import React, { useContext, useEffect, useState } from "react";
import SearchField from "../../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import Breadcrum from "../../../../common/breadCrum";
import SubmitBtn from "../../../../common/submitBtn";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import PlanSetConfigurationTable from "./PlanSetConfigurationTable";
import SelectConfiguration from "./SelectConfiguration";
import SelectedConfigurationPlanSet from "./SelectedConfigurationPlanSet";
import ViewPlanSetTable from "./ViewPlanSetTable";

const PlanSetConfiguration = () => {
  const [isCreatePlanSetList, setIsCreatePlanSetList] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [isPlanSetScreen, setIsPlanSetScreen] = useState(false);
  const [isViewPlanSet, setIsViewPlanSet] = useState(false);
  const [selectedPlanSet, setSelectedPlanSet] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedRow, setSelectedRow] = useState({});
  const [editMode, setEditMode] = useState(false);
  const [planSetItemList, setPlanSetItemList] = useState([]);
  const [backToPlanSet, setBackToPlanSet] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [perPage, setPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState("");
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  const handelCreatePlanSetList = () => {
    setEditMode(false);
    setIsCreatePlanSetList(true);
  };

  useEffect(() => {
    getData();
  }, [debouncedQuery]);

  const getData = async (page = 1, perPage = 20) => {
    const res = await apiCallPost(
      URLS.GETPLANSET_LIST_v2,
      { search: debouncedQuery || "", page_number: page, page_size: perPage },
      true
    );
    if (res?.data?.data) {
      setTableData(res?.data?.data);
      setTotalPages(res?.data?.data?.totalRecords);
    }
  };

  const publishHandler = async (data) => {
    const payload = {
      config_planset_id: data.config_planset_id,
      status: 1,
    };
    const res = await apiCallPost(URLS.EDIT_PLANSET, payload, true);
    if (res?.data?.data) {
      getData();
      setIsSuccess(true);
      setShowMsg(res?.data?.data.message);
      if (isViewPlanSet) {
        viewPlanSetHandler();
      }
    }
  };

  const handelDeletePlanset = async (selectedRow) => {
    const data = await apiCallPost(URLS.DELETE_PLAN_SET, {
      config_planset_id: selectedRow?.config_planset_id,
    });
    document.body.classList.remove("overflow-hidden");
    if (data?.data?.status === "success") {
      setIsSuccess(true);
      getData();
      if (isViewPlanSet) {
        viewPlanSetHandler();
      }
      setShowMsg(data?.data?.data?.message);
      setIsMoreItem(false);
    }
  };

  const successHandler = (data) => {
    getData();
    setSelectedPlanSet(data);
    setIsPlanSetScreen(true);
  };

  const editHandler = (data, backtoPlan) => {
    if (backtoPlan) {
      setBackToPlanSet(true);
    } else {
      setBackToPlanSet(false);
    }
    setEditMode(true);
    setSelectedPlanSet(data);
    setIsViewPlanSet();
    setIsPlanSetScreen(true);
    setIsCreatePlanSetList(true);
  };
  const submitHandler = (message) => {
    setIsSuccess(true);
    setShowMsg(message);
  };

  const viewPlanSetHandler = async (data) => {
    setIsViewPlanSet(true);
    if (data) {
      setSelectedRow(data);
    }
    const res = await apiCallPost(
      URLS.GET_PLANSET_LIST,
      {
        configuration_id: data
          ? data?.configuration_id
          : selectedRow?.configuration_id,
        module: data ? data?.module_no : selectedRow?.module_no,
      },
      true
    );
    if (res?.data?.data) {
      setPlanSetItemList(res.data.data);
    }
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />

      {isCreatePlanSetList ? (
        isPlanSetScreen ? (
          <SelectedConfigurationPlanSet
            setIsCreatePlanSetList={() => {
              if (backToPlanSet) {
                setIsViewPlanSet(true);
              }
              setIsCreatePlanSetList(false);
              setIsPlanSetScreen(false);
            }}
            selectedPlanSet={selectedPlanSet}
            submitMsg={submitHandler}
            editMode={editMode}
            getDataParentListing={getData}
          />
        ) : (
          <SelectConfiguration
            setIsCreatePlanSetList={setIsCreatePlanSetList}
            successHandler={successHandler}
          />
        )
      ) : isViewPlanSet ? (
        <ViewPlanSetTable
          backHandler={() => setIsViewPlanSet(false)}
          tableData={planSetItemList}
          selectedItem={selectedRow}
          getData={viewPlanSetHandler}
          editHandler={editHandler}
          handelDeletePlanset={handelDeletePlanset}
          publishHandler={publishHandler}
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
            <div className="font-bold text-base lg:text-xl leading-30p text-colorLightBlack">
              Map Plan-Set to Configuration
            </div>
            <SubmitBtn
              type="button"
              className={`button-outline button-small ${
                !getPermission?.can_edit && "disable"
              }`}
              name="Create Plan-Set"
              onClickFunc={handelCreatePlanSetList}
            />
          </div>
          <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
            <div className="flex justify-between flex-wrap">
              <div className="font-bold block text-base text-colorLightBlack mb-1">
                Configuration Plan-Set List
              </div>
              <div className="flex flex-col relative w-full md:w-auto mb-1">
                <SearchField
                  label="Search here... "
                  debouncedQuery={debouncedQuery}
                  setDebouncedQuery={setDebouncedQuery}
                />
              </div>
            </div>
            <PlanSetConfigurationTable
              tableData={tableData}
              editHandler={editHandler}
              viewPlanSetHandler={viewPlanSetHandler}
              getData={getData}
              publishHandler={publishHandler}
              handelDeletePlanset={handelDeletePlanset}
              isMoreItem={isMoreItem}
              setIsMoreItem={setIsMoreItem}
              perPage={perPage}
              setPerPage={setPerPage}
              totalPages={totalPages}
            />
          </div>
        </>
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

export default PlanSetConfiguration;
