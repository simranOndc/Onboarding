import { useEffect, useState } from "react";
import TableCrud from "../../../../common/tableCrud";
import moment from "moment";

const statusKeys = {
  pending: 1,
  submitted: 2,
  verified: 3,
  over_due: 6,
};

const CompliancesSummary = ({ activeTabData, redirectPlanset }) => {
  const [tableBody, setTableBody] = useState([]);
  const [tableHead, setTableHead] = useState([]);

  useEffect(() => {
    const column = [];
    let tableHeaders = activeTabData?.listing?.header;
    let tableList = activeTabData?.listing?.list;
    if (tableList) {
      if (activeTabData?.key === "integrationSummary") {
        let _tableBody = tableList?.filter(
          (xItem) => +xItem.vertical_type !== 6
        );
        setTableBody(_tableBody);
      } else {
        setTableBody(tableList);
      }
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: renderHeading(item),
        selector: (data) => contentRenderer(item, data),
      };
      column.push(obj);
    });
    column.push({
      key: "action",
      name: "Actions",
      selector: (data) => {
        const isCurrentRowEqualsTotal = data?.vertical_type === "Total";
        return (
          !isCurrentRowEqualsTotal && (
            <button
              className="block py-[5px] px-10p text-center text-sm font-bold border-colorDarkBlue text-colorDarkBlue border-[1.5px] rounded-[4px] cursor-pointer min-w-[100px]"
              onClick={() =>
                redirectPlanset({
                  vertical_type: data.vertical_type,
                })
              }
            >
              View
            </button>
          )
        );
      },
    });
    setTableHead(column);
  }, [activeTabData?.key]);

  const renderHeading = (item) => {
    const showColor =
      item.key === "pending" ||
      item.key === "submitted" ||
      item.key === "verified" ||
      item.key === "over_due";

    const colorClassName =
      item.key === "pending" || item.key === "submitted"
        ? "bg-bgDarkYellow"
        : item.key === "verified"
        ? "bg-colorGreen"
        : item.key === "over_due"
        ? "bg-colorRed"
        : "";
    return (
      <div className="flex items-center">
        {showColor && (
          <div className={`w-16p h-16p rounded-[3px] ${colorClassName}`}></div>
        )}
        <span className="ml-4p">{item.title}</span>
      </div>
    );
  };

  const contentRenderer = (item, data) => {
    const isCurrentRowEqualsTotal = data?.vertical_type === "Total";
    const lastCol =
      data[item.key] === "Integration" ||
      data[item.key] === "Policy" ||
      data[item.key] === "Operational Readiness" ||
      data[item.key] === "Growth" ||
      data[item.key] === "Generic";
    const clickableRows =
      data[item.key] != 0 &&
      !isCurrentRowEqualsTotal &&
      !lastCol &&
      item.key !== "planned_end_date" &&
      item.key !== "action";
    return (
      <p
        onClick={() =>
          clickableRows
            ? clickHandler(
                data?.vertical_type,
                item.key == "over_due" ? "pending" : item.key
              )
            : {}
        }
        className={
          clickableRows
            ? "cursor-pointer underline"
            : data[item.key] === 0
            ? "no-underline"
            : ""
        }
      >
        {item.key == "planned_end_date"
          ? data[item.key]
            ? moment(data[item.key]).format("DD/MM/YYYY")
            : ""
          : data[item.key] === 0
          ? "-"
          : data[item.key]}
      </p>
    );
  };

  const clickHandler = (vertical_type, filter) => {
    redirectPlanset({
      vertical_type: vertical_type,
      status: statusKeys[filter],
    });
  };

  return (
    <div
      className={`mt-1 relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
        tableBody?.length > 0 ? "border" : ""
      } `}
    >
      {tableBody?.length > 0 ? (
        <TableCrud
          className="view-comp-list"
          tHead={tableHead}
          tBody={tableBody}
          pagination={true}
        />
      ) : (
        <></>
      )}
    </div>
  );
};

export default CompliancesSummary;
