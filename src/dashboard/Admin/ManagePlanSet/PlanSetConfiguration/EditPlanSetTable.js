import React, { useEffect, useState } from "react";
import EyeShow from "../../../../common/icons/EyeShow";
import MoreIcon from "../../../../common/icons/MoreIcon";
import TableCrud from "../../../../common/tableCrud";
import { EditPlanSetList, PlanTableListPopup } from "../style/styled";
import { getStagingColor } from "../../../../utils/common";
import InactivePopup from "./InactivePopup";
import DeleteIconOutline from "../../../../common/icons/DeleteIconOutline";
import ViewConfigurationPopup from "./ViewConfigurationPopup";

const EditPlanSetTable = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [kebabHeight, setKebabHeight] = useState(0);
  const [selectedUser, setSelectedUser] = useState({});

  const [isInactivePopup, setIsInactivePopup] = useState(false);
  const [isConfigurationPopup, setIsConfigurationPopup] = useState(false);

  const handelConfigurationPopup = () => {
    setIsConfigurationPopup(!isConfigurationPopup);
    if (!isConfigurationPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const setChildToParentValue = (value) => {
    setIsConfigurationPopup(value);
    setIsInactivePopup(value);
  };

  const dummyTableHead = [
    { title: "Plan Item Description", key: "planItemDescription" },
    { title: "Status", key: "status" },
    { title: "Stage", key: "stage" },
  ];
  const dummyTableBody = [
    {
      planItemDescription: "Please provide your certification details..",
      stage: "Staging",
    },
    {
      planItemDescription: "Please provide your certification details..",
      stage: "Pre-Prod",
    },
    {
      planItemDescription: "Please provide your certification details..",
      stage: "Beta-Prod",
    },
  ];

  useEffect(() => {
    tableRendrer();
  }, [selectedUser, isMoreItem]);

  const handleMoreItem = (e, data, index) => {
    setSelectedUser({ ...data, index });
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 20);
    document.body.classList.toggle("overflow-hidden");
  };

  const tableRendrer = () => {
    const column = [];
    let tableHeaders = dummyTableHead;
    let tableList = dummyTableBody;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeaders?.forEach((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => {
          if (item.key == "sno") {
            return index + 1;
          } else if (item?.key == "status") {
            return <div className={getStagingColor("Active")}>Active</div>;
          } else {
            return data[item.key];
          }
        },
        sortable: false,
      };

      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (singleItem, index) => (
        <>
          <div
            className="cursor-pointer"
            onClick={(e) => handleMoreItem(e, singleItem, index)}
          >
            <MoreIcon />
          </div>
          {/* isMoreItem */}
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
                <div className="px-12p py-12p flex items-center font-normal cursor-pointer">
                  <span className="mr-8p shrink-0">
                    {<DeleteIconOutline />}
                  </span>
                  Unmap
                </div>
              </PlanTableListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  return (
    <>
      <EditPlanSetList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          className="webinar-list border border-colorGreyLight rounded-lg"
        />
      </EditPlanSetList>
      {isInactivePopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isInactivePopup && (
        <InactivePopup setChildToParentValue={setChildToParentValue} />
      )}

      {isConfigurationPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isConfigurationPopup && (
        <ViewConfigurationPopup setChildToParentValue={setChildToParentValue} />
      )}
    </>
  );
};

export default EditPlanSetTable;
