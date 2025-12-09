import { useEffect, useState } from "react";
import DeleteIconOutline from "../../../../common/icons/DeleteIconOutline";
import EyeShow from "../../../../common/icons/EyeShow";
import MoreIcon from "../../../../common/icons/MoreIcon";
import PlugIcon from "../../../../common/icons/PlugIcon";
import TableCrud from "../../../../common/tableCrud";
import { getStagingColor } from "../../../../utils/common";
import { EditPlanSetList, PlanTableListPopup } from "../style/styled";
import InactivePopup from "./InactivePopup";
import ViewConfigurationPopup from "./ViewConfigurationPopup";

const SelectedConfigurationPlanSetTable = ({
  rows,
  verticalType,
  unmapHandler,
  mapRequirementHandler = () => {},
}) => {
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [selectedRow, setSelectedRow] = useState({});
  const [kebabHeight, setKebabHeight] = useState(0);
  const [isInactivePopup, setIsInactivePopup] = useState(false);
  const [isConfigurationPopup, setIsConfigurationPopup] = useState(false);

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
    const filterData = rows?.filter((item) => {
      if (item.vertical_type == verticalType) {
        return item;
      }
    });
    if (filterData.length) {
      setTableBody(filterData);
    } else {
      setTableBody(filterData);
    }
  }, [rows, verticalType]);

  const setChildToParentValue = (value) => {
    setIsConfigurationPopup(value);
    setIsInactivePopup(value);
  };

  const handleMoreItem = (e, data) => {
    setSelectedRow(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 3 + 30);
    document.body.classList.toggle("overflow-hidden");
  };

  const columns = [
    {
      name: "ID",
      selector: (data) => data.planitem_id,
    },
    {
      name: "Plan Item Title",
      selector: (data) => data.title,
    },
    {
      name: "Mapped Req. Count",
      selector: (data) =>
        data?.obligation_ids?.length ? data?.obligation_ids?.length : 0,
      sortable: true,
    },
    {
      name: "Stage",
      selector: (data) => data.stage_text,
    },
    {
      name: "Status",
      selector: (data) => (
        <div className={getStagingColor(data.status_text)}>
          {data.status_text}
        </div>
      ),
    },
    {
      name: "Seq.",
      selector: (data) => data.list_sequence_number,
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
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  onClick={() => {
                    mapRequirementHandler(selectedRow);
                    setIsMoreItem(false);
                    document.body.classList.remove("overflow-hidden");
                  }}
                >
                  <span className="mr-8p shrink-0">{<PlugIcon />}</span>
                  Map Requirements
                </div>
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer"
                  onClick={() => setIsInactivePopup(true)}
                >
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
    },
  ];

  return (
    <>
      {tableBody.length ? (
        <EditPlanSetList>
          <TableCrud
            tHead={columns}
            tBody={tableBody}
            expandableRows={false}
            className="edit-plset-list border border-colorGreyLight rounded-lg"
          />
        </EditPlanSetList>
      ) : (
        <div className="w-full text-center py-[100px] text-colorDarkGrey text-sm">
          <div className="text-colorLightBlack text-md font-bold">
            No Plan Items
          </div>
          Plan Items will be listed here
        </div>
      )}
      {isInactivePopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isInactivePopup && (
        <InactivePopup
          setChildToParentValue={setChildToParentValue}
          unmapMode="unmapMode"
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
        />
      )}
    </>
  );
};

export default SelectedConfigurationPlanSetTable;
