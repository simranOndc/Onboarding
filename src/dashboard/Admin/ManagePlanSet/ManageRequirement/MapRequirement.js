import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import swal from "sweetalert";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import BackIcon from "../../../../common/icons/BackIcon";
import ExternalLinkIcon from "../../../../common/icons/ExternalLinkIcon";
import SubmitBtn from "../../../../common/submitBtn";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { MappedReqList } from "../style/styled";
import CreatePlanItemMapRequirementPopup from "./createPlanitemMapRequirementPopup";

const MapRequirement = ({
  selectPlanitemData,
  isMapRequirementVisible,
  setIsMapRequirementVisible,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedObligation, setSelectedObligation] = useState([]);
  const [mappedObligationData, setMappedObligationData] = useState({});
  const [
    isCreatePlanItemMapRequirementPopup,
    setIsCreatePlanItemMapRequirementPopup,
  ] = useState(false);

  const handelCreatePlanItemPopup = () => {
    setIsCreatePlanItemMapRequirementPopup(
      !isCreatePlanItemMapRequirementPopup
    );
    if (!isCreatePlanItemMapRequirementPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  useEffect(() => {
    getMappedObligationitemList();
  }, []);

  const getMappedObligationitemList = async () => {
    const payload = { planitem_id: selectPlanitemData.planitem_id };
    const data = await apiCallPost(URLS.MAPPED_OBLIGATION_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setMappedObligationData(data.data.data);
      const obligationIds = data.data.data.transformedData?.map(
        (obligation) => obligation.obligation_id
      );
      setSelectedObligation(obligationIds);
    }
  };

  useEffect(() => {
    tableRendrer(mappedObligationData);
  }, [mappedObligationData]);

  const setChildToParentValue = (value) => {
    setIsCreatePlanItemMapRequirementPopup(value);
  };

  const unmapObligation = async (dataValue) => {
    document.body.classList.toggle("overflow-hidden");
    swal({
      title: "Unmap Requirement",
      text: "Are you sure you want to unmap Requirement from this Plan item?",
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
      if (value && value !== "closeModal") {
        const payload = {
          planitem_obligation_mapping_id:
            dataValue.planitem_obligation_mapping_id,
        };
        const data = await apiCallPost(URLS.UNMAP_OBLIGATION, payload, true);
        if (data?.data?.status === "success") {
          getMappedObligationitemList();
        }
      }
    });
  };

  const tableRendrer = (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.transformedData;
    if (tableList) {
      setTableBody(tableList);
    }
    if (tableHeads[0]?.key !== "index") {
      tableHeads.unshift({ title: "S.No", key: "index" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: false,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (singleItem) => (
        <div
          className="cursor-pointer text-sm font-bold text-bgDarkBlue"
          onClick={() => unmapObligation(singleItem)}
        >
          Unmap
        </div>
      ),
    });
    setTableHead(column);
  };

  return (
    <>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex justify-between pb-24p flex-wrap gap-1">
          <div className="flex items-center font-bold text-base text-colorLightBlack">
            <span
              className=" shrink-0 cursor-pointer mr-8p"
              onClick={() =>
                setIsMapRequirementVisible(!isMapRequirementVisible)
              }
            >
              <BackIcon />
            </span>
            <span className="inline-flex">Mapped Requirements List</span>
          </div>
          <div className="w-full md:w-[160px]">
            <SubmitBtn
              type="button"
              className={"button-outline button-small"}
              name="Map Requirement"
              onClickFunc={handelCreatePlanItemPopup}
            />
          </div>
        </div>

        <div className="px-1 py-8p mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap md:flex-nowrap">
          <span className="font-bold text-[#484D68] mr-1 shrink-0">
            Plan Item Description:
          </span>
          <span className="text-colorDarkGrey inline-flex">
            {selectPlanitemData?.description}
          </span>
        </div>

        <MappedReqList>
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            expandableRows={false}
            className="mapped-req-list border border-colorGreyLight rounded-lg"
          />
        </MappedReqList>
      </div>

      {isCreatePlanItemMapRequirementPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isCreatePlanItemMapRequirementPopup && (
        <CreatePlanItemMapRequirementPopup
          setChildToParentValue={setChildToParentValue}
          selectPlanitemData={selectPlanitemData}
          selectedObligation={selectedObligation}
          setShowMsg={setShowMsg}
          setIsSuccess={setIsSuccess}
          getMappedObligationitemList={getMappedObligationitemList}
        />
      )}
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

const contentRenderer = (data, item, index) => {
  if (item.key === "status_text") {
    return <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>;
  } else if (item.key === "index") {
    return index + 1;
  } else if (item.key === "resource_link") {
    return (
      <Link to={"#"}>
        <div className="cursor-pointer flex text-sm form-check-input mb-0 w-24p h-24p">
          <ExternalLinkIcon />
        </div>
      </Link>
    );
  } else {
    return data[item.key];
  }
};

export default MapRequirement;
