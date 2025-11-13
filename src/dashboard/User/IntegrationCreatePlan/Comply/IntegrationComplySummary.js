import moment from "moment";
import React, { useEffect, useState } from "react";
import CircleWithTick from "../../../../common/icons/CircleWithTick";
import TableCrud from "../../../../common/tableCrud";
import { tailwindClass } from "../tailwindClasses";

const IntegrationComplySummary = ({
  summeryTable,
  changeTab,
  metaData,
  getSummery,
  setActiveTab = () => {},
  setSelectedStage,
  activeTab,
}) => {
  const [tableBody, setTableBody] = useState([]);
  const [tableHead, setTableHead] = useState([]);
  const [stages, setStages] = useState([]);
  const [actionHandler, setActionHandler] = useState(true);

  // Effect to handle stage completion and activation logic
  useEffect(() => {
    if (metaData?.is_stage_complete && metaData?.mini_statge) {
      let stages = [...metaData.mini_statge];
      metaData.is_stage_complete?.map((data, key) => {
        if (data) {
          if (stages[key + 1]) {
            stages[key + 1].isActive = true;
          }
        } else {
          if (stages[key + 1]) {
            stages[key + 1].isActive = false;
          }
        }
      });
      stages[0].isActive = true;
      let isCall = true;
      stages.forEach((dataInner, key) => {
        if (metaData?.is_stage_complete?.includes(false)) {
          if (
            stages[stages.length - 1] &&
            stages[stages.length - 1].isActive &&
            isCall &&
            actionHandler
          ) {
            isCall = false;
            setActionHandler(false);
            filterCall(stages[stages.length - 1]);
          }
          if (!dataInner.isActive) {
            if (stages[key - 1] && isCall && actionHandler) {
              isCall = false;
              setActionHandler(false);
              filterCall(stages[key - 1]);
            }
          }
        } else {
          if (isCall && actionHandler) {
            isCall = false;
            setActionHandler(false);
            filterCall({ isActive: false, label: "View All", value: 0 });
          }
        }
      });
      stages.push({ isActive: false, label: "View All", value: 0 });
      setStages(stages);
    }
  }, [metaData]);

  // Function to handle filtering and selecting a stage
  const filterCall = (item) => {
    setActiveTab(item.value);
    getSummery(item.value);
    setSelectedStage(item);
  };

  // Effect to handle table header and body data setup
  useEffect(() => {
    const column = [];
    let tableHeaders = summeryTable?.summary?.header;
    let tableList = summeryTable?.summary?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => (
          <p
            onClick={() =>
              item.key == "planned_end_date"
                ? {}
                : data[item.key] != 0
                ? clickHandler(data?.vertical_type, item.key)
                : {}
            }
            className={
              data[item.key] != 0
                ? item.key == "planned_end_date" ||
                  item.key == "vertical_type_text"
                  ? "cursor-pointer"
                  : "cursor-pointer underline"
                : "text-colorDarkGrey"
            }
          >
            {item.key == "planned_end_date"
              ? data[item.key]
                ? moment(data[item.key]).format("DD/MM/YYYY")
                : "-"
              : data[item.key] == 0
              ? "-"
              : data[item.key]}
          </p>
        ),
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (data) => (
        <button
          className="block py-[5px] px-10p text-center text-sm font-bold border-colorDarkBlue text-colorDarkBlue border-[1.5px] rounded-[4px] cursor-pointer min-w-[100px]"
          onClick={() => changeTab(data.vertical_type)}
        >
          View
        </button>
      ),
    });
    setTableHead(column);
  }, [summeryTable]);

  // Function to handle click events on table cells
  const clickHandler = (vertical_type, filter) => {
    changeTab(vertical_type, filter);
  };

  return (
    <>
      <div className="overflow-x-auto overflow-y-hidden w-full hide-scrollbar">
        <div className={tailwindClass.stepWrap}>
          {stages?.map((item, key) => (
            <div
              key={key}
              className={tailwindClass.stepWrapIn}
              onClick={() => {
                filterCall(item);
              }}
              style={{ cursor: "pointer" }}
            >
              <div
                className={
                  activeTab === item.value
                    ? tailwindClass.stepInprogress
                    : tailwindClass.stepInitial
                }
              >
                {summeryTable.is_stage_complete ? (
                  summeryTable.is_stage_complete[key] ? (
                    <CircleWithTick
                      className="mr-6p"
                      color="#12B76A"
                      height="14"
                      width="14"
                    />
                  ) : null
                ) : null}
                {item.label}
              </div>
              <div
                className={
                  activeTab === item.value
                    ? tailwindClass.stepInprogress_arrow
                    : tailwindClass.stepInitial_arrow
                }
              ></div>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <TableCrud
            className="complyList"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
          />
        ) : (
          <></>
        )}
      </div>
    </>
  );
};

export default IntegrationComplySummary;
