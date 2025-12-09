import { useEffect, useState } from "react";
import BackIcon from "../../../../common/icons/BackIcon";
import EyeShow from "../../../../common/icons/EyeShow";
import MoreIcon from "../../../../common/icons/MoreIcon";
import TableCrud from "../../../../common/tableCrud";
import { ConfigMappedList, PlanTableListPopup } from "../style/styled";
import ClonePlanSetPopup from "./ClonePlanSetPopup";
import InactivePopup from "./InactivePopup";
import ViewConfigurationPopup from "./ViewConfigurationPopup";
import EditSequence from "../../../../common/EditSequence";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import DeleteIconOutline from "../../../../common/icons/DeleteIconOutline";
import ExternalLinkIcon from "../../../../common/icons/ExternalLinkIcon";
import CommonPopup from "../../../../common/popup";
import SubmitBtn from "../../../../common/submitBtn";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import MapRequirementsPopup from "./MapRequirementsPopup";

const ViewMappedRequirements = ({
  backHandler,
  selectedItem,
  planItemDataSet,
  tabsData,
  stageData,
}) => {
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [kebabHeight, setKebabHeight] = useState(0);
  const [selectedRow, setSelectedRow] = useState({});
  const [isClonePlanSetPopup, setIsClonePlanSetPopup] = useState(false);
  const [isInactivePopup, setIsInactivePopup] = useState(false);
  const [isConfigurationPopup, setIsConfigurationPopup] = useState(false);
  const [isMapRequirementsPopup, setIsMapRequirementsPopup] = useState(false);
  const [showSequencePopup, setShowSequencePopup] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [viewResourceLinkModel, setViewResourceLinkModel] = useState({
    status: false,
    data: null,
  });
  const handelConfigurationPopup = () => {
    setIsConfigurationPopup(!isConfigurationPopup);
    if (!isConfigurationPopup) {
      setIsMoreItem(false);
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  useEffect(() => {
    if (selectedItem?.config_planitem_id) {
      getMappedData(selectedItem);
    }
  }, [selectedItem]);

  const getMappedData = async (data) => {
    const payload = {
      config_planitem_id: data?.config_planitem_id,
      config_planset_id: data?.config_planset_id,
    };
    const res = await apiCallPost(URLS.GET_MAPPED_LIST, payload, true);
    if (res?.data?.data) {
      let dataSet = res?.data?.data?.transformedData;
      setTableBody(dataSet);
    }
  };

  useEffect(() => {
    if (planItemDataSet.length) {
      let getfindData = planItemDataSet.find((item) => {
        if (item.planitem_id == selectedItem?.planitem_id) {
          return item;
        }
      });
      setTableBody(getfindData?.obligation_ids);
    }
  }, [planItemDataSet]);

  const setChildToParentValue = (value) => {
    setIsMapRequirementsPopup(value);
    setIsConfigurationPopup(value);
    setIsClonePlanSetPopup(value);
    setIsInactivePopup(value);
  };

  const handelBackViewPlanSetList = () => {
    backHandler({
      planitem_id: selectedItem?.planitem_id,
      obligation_ids: tableBody,
    });
  };

  const handleMoreItem = (e, data) => {
    setSelectedRow(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 4 + 40);
    document.body.classList.toggle("overflow-hidden");
  };

  const handleResourceLinkClick = (resourceLinks) => {
    const validLinks = resourceLinks.filter(
      (link) => link.label && link.full_url
    );

    setViewResourceLinkModel({
      status: true,
      data: validLinks,
    });
  };

  const columns = [
    {
      name: "ID",
      selector: (data) => data.obligation_id,
    },
    {
      name: "Requirement Title",
      selector: (data) => data.title,
    },
    {
      name: "Resource Link",
      selector: (data) => (
        <div className="cursor-pointer flex text-sm form-check-input mb-0 w-24p h-24p">
          {data?.resource_link?.length > 0 ? (
            <span
              className="flex items-center gap-2"
              onClick={() => handleResourceLinkClick(data?.resource_link)}
            >
              <ExternalLinkIcon />
            </span>
          ) : null}
        </div>
      ),
    },
    {
      name: "Input type",
      selector: (data) =>
        data?.input_type?.length ? data?.input_type.join(",") : "",
    },
    {
      name: "Seq.",
      selector: (data, index) => index + 1,
    },
    {
      name: "Actions",
      selector: (singleItem) => (
        <>
          <div
            className="cursor-pointer"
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
              <PlanTableListPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                kebabHeight={kebabHeight}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[140px] right-40p"
              >
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  onClick={handelConfigurationPopup}
                >
                  <span className="mr-8p shrink-0">{<EyeShow />}</span>
                  View
                </div>
                {tableBody?.length > 1 ? (
                  <div
                    className="px-12p py-12p flex items-center font-normal cursor-pointer"
                    onClick={() => {
                      setIsMoreItem(false);
                      document.body.classList.remove("overflow-hidden");
                      setIsInactivePopup(true);
                    }}
                  >
                    <span className="mr-8p shrink-0">
                      {<DeleteIconOutline />}
                    </span>
                    Unmap
                  </div>
                ) : null}
              </PlanTableListPopup>
            </>
          ) : null}
        </>
      ),
    },
  ];

  const unmapHandler = (data) => {
    const dataSet = [...tableBody];
    const filteredData = dataSet.filter((item) => {
      if (
        item.planitem_obligation_mapping_id !==
        data.planitem_obligation_mapping_id
      ) {
        return item;
      }
    });
    setTableBody(filteredData);
  };

  const handelMapRequirementsPopup = () => {
    setIsMapRequirementsPopup(!isMapRequirementsPopup);
    if (!isMapRequirementsPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const selectHandler = (data) => {
    setTableBody(data);
  };

  const changeIndexHandler = (data) => {
    setShowSequencePopup(false);
    setTableBody(data);
    setShowMsg("Update Successfully!");
    setIsSuccess(true);
  };

  return (
    <>
      <div className="font-bold text-base lg:text-xl leading-30p text-colorLightBlack mb-1">
        Map Plan-Set to Configuration
      </div>

      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex flex-wrap justify-between mb-1 gap-1">
          <div className="flex items-center font-bold text-base text-colorLightBlack">
            <span
              className=" shrink-0 cursor-pointer mr-8p"
              onClick={handelBackViewPlanSetList}
            >
              <BackIcon />
            </span>
            Mapped Requirements List
          </div>
          <div className="flex flex-wrap items-center gap-1 lg:gap-2">
            <SubmitBtn
              type="button"
              className={"button-small button-outline button-border-hide"}
              name="Edit Requirement Sequence"
              onClickFunc={() => setShowSequencePopup(true)}
            />
            <SubmitBtn
              type="button"
              className={"button-outline button-small"}
              name="Map Requirement"
              onClickFunc={handelMapRequirementsPopup}
            />
          </div>
        </div>
        <div className="mb-1 border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center">
          <div className="text-sm font-bold text-[#484D68] flex py-10p mx-1">
            <span className="inline-flex mr-8p shrink-0">Plan Item Title </span>
            <span className="text-colorGrey font-normal">
              {selectedItem?.title}
            </span>
          </div>
        </div>
        <ConfigMappedList>
          <TableCrud
            tHead={columns}
            tBody={tableBody}
            expandableRows={false}
            className="planset-config-mapped-list border border-colorGreyLight rounded-lg"
          />
        </ConfigMappedList>
      </div>

      {isClonePlanSetPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isClonePlanSetPopup && (
        <ClonePlanSetPopup setChildToParentValue={setChildToParentValue} />
      )}
      {isInactivePopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isInactivePopup && (
        <InactivePopup
          setChildToParentValue={setChildToParentValue}
          unmapMode="unmappedReqList"
          inactiveHandler={() => {
            unmapHandler(selectedRow);
            setIsInactivePopup(false);
            document.body.classList.remove("overflow-hidden");
            setIsMoreItem(false);
          }}
        />
      )}

      {isConfigurationPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isConfigurationPopup && (
        <ViewConfigurationPopup
          setChildToParentValue={setChildToParentValue}
          selectedData={selectedRow}
          planSetView={false}
        />
      )}

      {isMapRequirementsPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isMapRequirementsPopup && (
        <MapRequirementsPopup
          setChildToParentValue={setChildToParentValue}
          selectedPlanSet={selectedItem}
          planSetView={false}
          tabsData={tabsData}
          stageData={stageData}
          getSelectedRows={selectHandler}
          selectedItems={tableBody}
        />
      )}

      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}

      {showSequencePopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {showSequencePopup && (
        <EditSequence
          heading="Edit Requirement Sequence"
          closeHandler={() => setShowSequencePopup(false)}
          dataSet={tableBody}
          submitHandler={changeIndexHandler}
          keyName="obligation_id"
        />
      )}

      {viewResourceLinkModel.status && (
        <CommonPopup
          setShowInfo={() => setViewResourceLinkModel({ status: false })}
          title="Resource Links"
          submitBtn={true}
           btnOne={"Close"}
          btnOneClass="btn primary-btn"
         
        >
          <>
            {viewResourceLinkModel.data.length > 0 ? (
              viewResourceLinkModel.data?.map((link, index) => {
                return (
                  <div
                    className="flex py-2p"
                    key={index}
                    onClick={() => setViewResourceLinkModel({ status: false })}
                  >
                    <span className="shrink-0 w-[20px] mr-8p">
                      {index + 1}.{" "}
                    </span>
                    <a
                      href={link?.full_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-colorDarkBlue"
                    >
                      {link?.label}
                    </a>
                  </div>
                );
              })
            ) : (
              <p className="text-center">No Resource Available</p>
            )}
          </>
        </CommonPopup>
      )}
    </>
  );
};

export default ViewMappedRequirements;
