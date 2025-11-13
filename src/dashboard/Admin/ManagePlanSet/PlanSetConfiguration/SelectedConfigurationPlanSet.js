import React, { useEffect, useState } from "react";
import BackIcon from "../../../../common/icons/BackIcon";
import SubmitBtn from "../../../../common/submitBtn";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";

import MapPlanItemConfigurationPopup from "./MapPlanItemConfigurationPopup";
import SelectedConfigurationPlanSetTable from "./SelectedConfigurationPlanSetTable";
import { tabData } from "./utils";
import EditSequence from "../../../../common/EditSequence";
import CommonPopup from "../../../../common/popup";
import ConfirmationPopup from "./ConfirmationPopup";
import ViewMappedRequirements from "./ViewMappedRequirements";
import { ToastSucessMsg } from "../../../../common/ToastMessages";

const initialData = {
  status: false,
  heading: "",
  paraGraph: "",
  btnCancelName: "",
  btnSubmitName: "",
  type: 0,
};

const SelectedConfigurationPlanSet = ({
  setIsCreatePlanSetList,
  selectedPlanSet,
  editMode,
  getDataParentListing,
}) => {
  const [tabsData, setTabsData] = useState(tabData);
  const [stageData, setStageData] = useState({});
  const [selectedDataForMap, setSelectedDataForMap] = useState({});
  const [selectedRows, setSelectedRows] = useState([]);
  const [showMapReqScreen, setShowMapReqScreen] = useState(false);
  const [planItemDataSet, setPlanItemDataSet] = useState([]);
  const [confiPopup, setConfiPopup] = useState(initialData);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showSequencePopup, setShowSequencePopup] = useState(false);
  const [resetData, setResetData] = useState(false);

  const [isMapPlanItemConfigurationPopup, setIsMapPlanItemConfigurationPopup] =
    useState(false);

  const handelBackViewPlanSetList = () => {
    setIsCreatePlanSetList();
  };

  const setChildToParentValue = (value) => {
    setIsMapPlanItemConfigurationPopup(value);
  };

  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    getDropDownInputDatas();
    if (selectedPlanSet?.config_planset_id) {
      getData(selectedPlanSet?.config_planset_id);
    }
  }, [selectedPlanSet, resetData]);

  const getData = async (id) => {
    const payload = {
      config_planset_id: id,
    };
    const response = await apiCallPost(URLS.GET_PLANITEM_LIST, payload, true);
    if (response.status === 200) {
      addDataInTableObj(response?.data?.data?.list);
    }
  };

  const addDataInTableObj = (dataSet) => {
    const prevData = [...selectedRows];
    const tempData = [];
    const tempData2 = [];
    if (prevData.length) {
      dataSet.map((dataInner, index) => {
        if (prevData.indexOf(dataInner) == -1) {
          tempData.push({
            vertical_type: dataInner.vertical_type,
            planitem_id: dataInner.planitem_id,
            obligation_ids: [],
          });
          tempData2.push({
            ...dataInner,
            seq: index + 1,
            obligation_ids: [],
          });
        } else {
          planItemDataSet.forEach((itemSet) => {
            if (itemSet.planitem_id == dataInner.planitem_id) {
              tempData.push(itemSet);
            }
          });
          tempData2.push(dataInner);
        }
      });
      setPlanItemDataSet([...tempData]);
      setSelectedRows([...tempData2]);
    } else {
      dataSet.map((dataInner, index) => {
        tempData.push({
          planitem_id: dataInner.planitem_id,
          obligation_ids: dataInner.obligation_ids,
          vertical_type: dataInner.vertical_type,
        });
        tempData2.push({ ...dataInner, seq: index + 1 });
      });
      setPlanItemDataSet(tempData);
      setSelectedRows(tempData2);
    }
  };

  const getDropDownInputDatas = async () => {
    const response = await apiCallPost(URLS.MANAGE_PLAN_ITEM_META, {}, true);

    if (response.status === 200) {
      setStageData(response?.data?.data?.stage);
    }
  };

  const handelMapPlanItemConfigurationPopup = () => {
    setIsMapPlanItemConfigurationPopup(!isMapPlanItemConfigurationPopup);
    if (!isMapPlanItemConfigurationPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  // tab data start
  useEffect(() => {
    getTabData();
  }, []);

  const getTabData = async () => {
    //setting vertical id to tab data
    const payload = {};
    const data = await apiCallPost(URLS.POST_CREATE_PLAN_META, payload, true);
    if (data?.data?.status === "success") {
      const arr = data.data.data.vertical_type;
      const updatedTabData = [];
      arr.forEach((data, key) => {
        updatedTabData.push({
          id: data.value,
          name: data.label,
          selected: key === 0 ? true : false,
        });
      });
      setTabsData(updatedTabData);
    }
  };

  const changeTab = (id) => {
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

  const selectedTabData = tabsData?.find((tab) => tab.selected);
  const selectedTabID = selectedTabData?.id;

  // tab code end

  const submitHandler = async (type) => {
    const dataSet = [];
    planItemDataSet.forEach((item, key) => {
      dataSet.push({
        planitem_id: item.planitem_id,
        obligation_ids: [],
        vertical_type: item?.vertical_type,
      });
      if (item?.seq_no) {
        dataSet[key].seq_no = item?.seq_no;
      }
      item?.obligation_ids?.forEach((innerItem) => {
        if (innerItem.obligation_id) {
          dataSet[key].obligation_ids.push(innerItem.obligation_id);
        } else {
          dataSet[key].obligation_ids.push(innerItem);
        }
      });
    });

    const payload = {
      config_planset_id: selectedPlanSet?.config_planset_id,
      planitem_ids: dataSet,
      status:
        editMode && selectedPlanSet?.status != 2
          ? selectedPlanSet?.status
          : type,
    };
    if (type == 1) {
      payload.is_create = 1;
    }
    if (editMode) {
      payload.is_create = 0;
    }

    const data = await apiCallPost(URLS.SAVE_PLANSET, payload, true);
    if (data?.data?.status === "success") {
      setShowSuccessPopup(true);
      getDataParentListing();
    } else {
      setConfiPopup(initialData);
    }
  };

  const closeHandler = () => {
    setConfiPopup(initialData);
    handelBackViewPlanSetList();
  };

  const unmapHandler = (item) => {
    let selectedItems = [...selectedRows];
    let selectedPlanItemDataSet = [...planItemDataSet];
    const getFilterdData = selectedItems.filter((data) => {
      if (data.planitem_id !== item.planitem_id) {
        return data;
      }
    });
    const getFilterdDataSet = selectedPlanItemDataSet.filter((data) => {
      if (data.planitem_id !== item.planitem_id) {
        return data;
      }
    });
    setPlanItemDataSet(getFilterdDataSet);
    setSelectedRows(getFilterdData);
  };

  const mapRequirementHandler = async (data) => {
    setSelectedDataForMap(data);
    setShowMapReqScreen(true);
  };

  const createDataSetHandler = (data) => {
    const dataSet = [...planItemDataSet];
    const dataSet2 = [...selectedRows];

    const isSelected = dataSet.some(
      (row) => row.planitem_id === data.planitem_id
    );

    if (isSelected) {
      dataSet.forEach((item) => {
        if (item.planitem_id == data.planitem_id) {
          item.obligation_ids = data.obligation_ids;
        }
        return item;
      });
      dataSet2.forEach((item) => {
        if (item.planitem_id == data.planitem_id) {
          item.obligation_ids = data.obligation_ids;
        }
        return item;
      });
    } else {
      dataSet.push(data);
    }
    setSelectedRows(dataSet2);
    setPlanItemDataSet(dataSet);
  };

  const discardHandler = (type) => {
    setConfiPopup(initialData);
    if (type == 2) {
      setPlanItemDataSet([]);
      setSelectedRows([]);
      setResetData((prev) => !prev);
    }
  };

  const changeIndexHandler = (data, dataExtra) => {
    const dataSet = selectedRows?.filter((item) => {
      if (item.vertical_type != selectedTabID) {
        return item;
      }
    });
    const dataSetPayload = planItemDataSet?.filter((item) => {
      if (item.vertical_type != selectedTabID) {
        return item;
      }
    });
    const addKey = data?.map((item, index) => {
      return { ...item, seq_no: index + 1 };
    });
    const addKeyPayload = dataExtra?.map((item, index) => {
      return { ...item, seq_no: index + 1 };
    });
    setShowSequencePopup(false);
    setSelectedRows([...addKey, ...dataSet]);
    setPlanItemDataSet([...addKeyPayload, ...dataSetPayload]);

    setIsSuccess(true);
    setShowMsg("Sequence updated successfully");
  };
  return (
    <>
      <div
        className="font-bold text-base lg:text-xl leading-30p text-colorLightBlack mb-1"
        style={{ display: showMapReqScreen ? "none" : "block" }}
      >
        Map Plan-Set to Configuration
      </div>
      {showMapReqScreen ? (
        <ViewMappedRequirements
          selectedItem={selectedDataForMap}
          backHandler={(data) => {
            setShowMapReqScreen(false);
            createDataSetHandler(data);
          }}
          tabsData={tabsData}
          stageData={stageData}
          planItemDataSet={planItemDataSet}
        />
      ) : null}
      <div
        style={{ display: showMapReqScreen ? "none" : "block" }}
        className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1"
      >
        <div className="flex flex-wrap justify-between mb-1 gap-1">
          <div className="">
            <div className="flex items-center font-bold text-base text-colorLightBlack">
              <span
                className=" shrink-0 cursor-pointer mr-8p"
                onClick={handelBackViewPlanSetList}
              >
                <BackIcon />
              </span>
              Plan-Set (ID - {selectedPlanSet?.config_planset_id})
            </div>
            <div className="pl-32p text-sm ">
              Create Plan-Set for selected Configuration
            </div>
          </div>
          <div className="flex items-center gap-1 md:gap-x-5 xl:gap-x-7">
            {selectedPlanSet?.statusText && (
              <div className={getStagingColor(selectedPlanSet?.statusText)}>
                {selectedPlanSet?.statusText}
              </div>
            )}
            {editMode && selectedPlanSet?.status != 2 ? (
              <SubmitBtn
                type="button"
                className={"button-outline button-small"}
                name="Save Changes"
                onClickFunc={() =>
                  setConfiPopup({
                    status: true,
                    heading: "Save Changes",
                    paraGraph:
                      "Do you really want to save these changes? These changes would reflect in the Plan-Set.",
                    btnCancelName: "Discard Changes",
                    btnSubmitName: "Save",
                    type: 2,
                  })
                }
              />
            ) : (
              <div className="flex gap-1">
                <SubmitBtn
                  type="button"
                  className={"button-outline button-small"}
                  name="Save"
                  onClickFunc={() =>
                    setConfiPopup({
                      status: true,
                      heading: "Save Changes",
                      paraGraph:
                        "Do you really want to save these changes? These changes would reflect in the Plan-Set.",
                      btnCancelName: "Discard Changes",
                      btnSubmitName: "Save",
                      type: 2,
                    })
                  }
                />
                <SubmitBtn
                  type="button"
                  className={"button-small"}
                  name="Publish"
                  onClickFunc={() =>
                    setConfiPopup({
                      status: true,
                      heading: "Publish",
                      paraGraph:
                        "Do you want to publish this plan-set? After publish, it will become active and would reflect in integration journeys.",
                      btnCancelName: "Cancel",
                      btnSubmitName: "Publish",
                      type: 1,
                    })
                  }
                />
              </div>
            )}
          </div>
        </div>
        <div className="mb-1 border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center justify-between">
          <div className="flex flex-wrap">
            <div className="text-sm font-bold text-[#484D68] flex  py-10p mx-1">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                Role -
              </span>
              <span className="inline-flex">{selectedPlanSet?.role_name}</span>
            </div>
            <div className="text-sm font-bold text-[#484D68] flex  py-10p mx-1">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                Domain -
              </span>
              <span className="inline-flex">
                {selectedPlanSet?.category_name}
              </span>
            </div>
            <div className="text-sm font-bold text-[#484D68] flex py-10p mx-1">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                Transaction Type -
              </span>
              <span className="inline-flex">
                {selectedPlanSet?.transaction_name}
              </span>
            </div>
            <div className="text-sm font-bold text-[#484D68] flex py-10p mx-1">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                API -
              </span>
              <span className="inline-flex">{selectedPlanSet?.version}</span>
            </div>
            <div className="text-sm font-bold text-[#484D68] flex py-10p mx-1">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                Config Id -
              </span>
              <span className="inline-flex">
                {selectedPlanSet?.configuration_id}
              </span>
            </div>
          </div>
          {selectedPlanSet?.module ? (
            <div className="text-sm font-bold text-[#484D68] flex py-10p mx-1">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                Type -
              </span>
              <span className="inline-flex">{selectedPlanSet?.module}</span>
            </div>
          ) : null}
        </div>
        {/*----------start tab-------------*/}
        <div className="flex flex-wrap justify-between gap-1 mb-1">
          <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar">
            <div className="tabs flex flex-auto gap-1 items-center relative shrink-0">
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
                    {selectedPlanSet?.module === "Integrations Plan-Set"
                      ? tab.name !== "Generic" && tab.name
                      : tab.name}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1 lg:gap-24p">
            <SubmitBtn
              type="button"
              className={"button-small button-outline button-border-hide"}
              name="Edit Plan Item Sequence"
              onClickFunc={() => setShowSequencePopup(true)}
            />
            <SubmitBtn
              type="button"
              className={"button-outline button-small"}
              name="Add Plan Item"
              onClickFunc={handelMapPlanItemConfigurationPopup}
            />
          </div>
        </div>
        <div id="panels" className="w-full">
          <div className={`panel-2 tab-content active`}>
            <SelectedConfigurationPlanSetTable
              verticalType={selectedTabID}
              rows={selectedRows}
              unmapHandler={unmapHandler}
              mapRequirementHandler={mapRequirementHandler}
            />
          </div>
        </div>
        {confiPopup.status && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {confiPopup.status && (
          <ConfirmationPopup
            closeHandler={discardHandler}
            submitHandler={() => submitHandler(confiPopup?.type)}
            popupData={confiPopup}
          />
        )}
        {showSequencePopup && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {showSequencePopup && (
          <EditSequence
            heading="Edit Plan Item Sequence"
            closeHandler={() => setShowSequencePopup(false)}
            dataSet={selectedRows?.filter((item) => {
              if (item.vertical_type == selectedTabID) {
                return item;
              }
            })}
            extraDataSet={planItemDataSet?.filter((item) => {
              if (item.vertical_type == selectedTabID) {
                return item;
              }
            })}
            submitHandler={changeIndexHandler}
            keyName="planitem_id"
          />
        )}
        {showSuccessPopup && (
          <CommonPopup
            setShowInfo={closeHandler}
            submitBtn={true}
            descriptionClass="justify-center flex text-center"
            title={
              confiPopup?.type == 1
                ? "Published Successfully"
                : "Changes Saved Successfully"
            }
          >
            <div className="w-full">
              <div className="text-center mb-1">
                <img
                  className="w-[80px] md:w-[100px]"
                  src="/img/check-mark-verified.gif"
                  alt=""
                />
              </div>
              <div className="mb-1">
                Plan-set ID-
                <strong>{selectedPlanSet?.config_planset_id}</strong> has been
                successfully {confiPopup?.type == 1 ? "published" : "saved"} .
              </div>
              <div className="py-8p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap">
                <div className="px-12p my-4p sm:w-[50%] flex justify-start text-left">
                  <span className="font-bold text-[#484D68] mr-8p">Role:</span>
                  <span className="text-colorDarkGrey inline-flex">
                    {selectedPlanSet?.role_name}
                  </span>
                </div>

                <div className="px-12p my-4p sm:w-[50%] flex justify-start text-left">
                  <span className="font-bold text-[#484D68] mr-8p">
                    Transaction Type:
                  </span>
                  <span className="text-colorDarkGrey inline-flex">
                    {selectedPlanSet?.transaction_name}
                  </span>
                </div>

                <div className="px-12p my-4p sm:w-[50%] flex justify-start text-left">
                  <span className="font-bold text-[#484D68] mr-8p">
                    Domain:
                  </span>
                  <span className="text-colorDarkGrey inline-flex">
                    {selectedPlanSet?.category_name}
                  </span>
                </div>

                <div className="px-12p my-4p sm:w-[50%] flex justify-start text-left">
                  <span className="font-bold text-[#484D68] mr-8p">API:</span>
                  <span className="text-colorDarkGrey inline-flex">
                    {selectedPlanSet?.version}
                  </span>
                </div>
                <div className="px-12p my-4p sm:w-[50%] flex justify-start text-left">
                  <span className="font-bold text-[#484D68] mr-8p">Type:</span>
                  <span className="text-colorDarkGrey inline-flex">
                    {selectedPlanSet?.module}
                  </span>
                </div>
              </div>
            </div>
          </CommonPopup>
        )}
        {isMapPlanItemConfigurationPopup && (
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
        )}
        {isMapPlanItemConfigurationPopup && (
          <MapPlanItemConfigurationPopup
            setChildToParentValue={setChildToParentValue}
            selectedPlanSet={selectedPlanSet}
            tabsData={tabsData}
            stageData={stageData}
            selectedItems={selectedRows}
            getSelectedRows={addDataInTableObj}
            verticalType={selectedTabID}
          />
        )}
      </div>

      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
    </>
  );
};

export default SelectedConfigurationPlanSet;
