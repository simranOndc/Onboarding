import moment from "moment";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TableCrud from "../../../../common/tableCrud";
import { tailwind } from "./tailwind";

const CompliancesSummary = ({ activeTabData, backData, metaData }) => {
  const [tableBody, setTableBody] = useState([]);
  const [tableHead, setTableHead] = useState([]);
  const navigate = useNavigate();
  const { css_1, css_2 } = tailwind;

  // Effect to update table head and body when activeTabData changes
  useEffect(() => {
    const column = [];
    let tableHeaders = activeTabData?.listing?.header;
    let tableList = activeTabData?.listing?.list;

    if (tableList) {
      // Filter table body based on vertical_type if the key is "integrationSummary"
      if (activeTabData?.key === "integrationSummary") {
        let _tableBody = tableList?.filter(
          (xItem) => +xItem.vertical_type !== 6
        );
        setTableBody(_tableBody);
      } else {
        setTableBody(tableList);
      }
    }

    // Map table headers to columns for the table
    tableHeaders?.map((item) => {
      let obj = {
        name: renderHeading(item),
        selector: (data, index) => contentRenderer(item, data, index),
      };
      column.push(obj);
    });

    // Add actions column to the table
    column.push({
      key: "action",
      name: "Actions",
      selector: (data) => {
        const isCurrentRowEqualsTotal = data?.vertical_type === "Total";
        return (
          !isCurrentRowEqualsTotal && (
            <button
              className={css_2}
              onClick={() => clickHandler(data, "All", activeTabData?.module)}
            >
              View
            </button>
          )
        );
      },
    });

    // Set table head columns
    setTableHead(column);
  }, [activeTabData?.key]);

  // Render table heading based on item properties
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

  // Render cell content based on item key and data
  const contentRenderer = (item, data, index) => {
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
            ? clickHandler(data, item?.title, activeTabData?.module)
            : {}
        }
        className={
          clickableRows
            ? "cursor-pointer underline"
            : data[item.key] === 0
            ? "no-underline"
            : ""
        }
        id={index}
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

  // Handle click events on table rows
  const clickHandler = (data, statusKey, module) => {
    const selectedStatus = {
      value:
        statusKey == "Pending"
          ? "1"
          : statusKey == "Submitted"
          ? "2"
          : statusKey == "Verified"
          ? "3"
          : statusKey == "All"
          ? "all"
          : "",
      label: statusKey,
    };
    navigate("/manage-compliances/view-compliances/configuration-compliance", {
      state: {
        ...backData,
        ...data,
        selectedStatus,
        module: module,
        ...metaData,
        activeTabData: activeTabData,
      },
    });
  };

  // Redirect to manage compliances if backData is null
  if (backData === null) {
    navigate("/manage-compliances");
  }
  return (
    <div className={`${css_1} ${tableBody?.length > 0 ? "border" : ""} `}>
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
