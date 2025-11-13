import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BouncyLoader from "../../../common/BouncyLoader";
import LinearChart from "../../../common/linearChart";
import TableCrud from "../../../common/tableCrud/";
import { tailwindClass } from "./tailwindClasses";

const ContentList = ({
  complianceData,
  getCompliance = () => {},
  roleTab,
  typeTab,
  tabHandler = () => {},
  activeTab,
  loader,
  module,
  backData,
  typeID,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);

  const navigate = useNavigate();
  useEffect(() => {
    getData();
  }, [complianceData, typeID]);

  useEffect(() => {
    if (roleTab[0]?.role_id || backData?.typeID == 0 || backData?.typeID) {
      if (module === "ROLE") {
        getCompliance(backData?.typeID, module);
      } else {
        getCompliance(backData?.typeID, module);
      }
    }
  }, [roleTab]);

  const contentRender = (data, item, index) => {
    if (item.title === "#") {
      return <>{index + 1}</>;
    }
    if (item.key === "status") {
      return (
        <div className="flex gap-[12px]">
          <div>
            <div className={tailwindClass.redBox}></div>
            <span className={tailwindClass.comp_status_text}>
              {data?.[item?.key]?.not_compliant}
            </span>
          </div>
          <div>
            <div className={tailwindClass.yellowBox}></div>
            <span className={tailwindClass.comp_status_text}>
              {data?.[item?.key]?.due}
            </span>
          </div>
          <div>
            <div className={tailwindClass.greenBox}></div>
            <span className={tailwindClass.comp_status_text}>
              {data?.[item?.key]?.compliant}
            </span>
          </div>
        </div>
      );
    } else {
      return data[item.key];
    }
  };

  const actionHandler = (item) => {
    if (activeTab === "type-3") {
      navigate("/admin/message");
    } else {
      let queryParamsObj = {
        organisation_id: backData.organisation_id,
        organisation_interest_id: item.organisation_interest_id,
        module: item.module,
        typeID: typeID,
      };
      const configData = {
        backData: { ...backData, module_name: module, ui_activeTab: activeTab },
      };
      const _temp = queryParamsObj;
      navigate("/admin/view-compliances", {
        state: {
          ..._temp,
          ...configData,
          module_name: module,
          ui_activeTab: activeTab,
        },
      });
    }
  };

  const getData = async () => {
    const column = [];
    let tableHeads = complianceData?.header;
    let tableList = complianceData?.configurationList;
    if (tableList) {
      setTableBody(tableList);
    }
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "#", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRender(data, item, index),
        sortable:
          item.title == "Role" ||
          item.title == "Domain" ||
          item.title == "Transaction Type" ||
          item.title == "API" ||
          item.title == "Pending" ||
          item.title == "Extensions",
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (item) => (
        <span
          onClick={() => actionHandler(item)}
          className={`border-[1.5px] cursor-pointer border-colorDarkBlue text-center rounded block w-[60px] h-32p text-colorDarkBlue text-sm font-bold p-4p mx-auto ${
            backData?.canView ? "" : "disable"
          }`}
        >
          View
        </span>
      ),
    });
    setTableHead(column);
  };
  const getChartData = (item) => {
    const data = [
      {
        percent: item.compliant,
        bg: "rgba(18, 183, 106, 1)",
        id: `1`,
      },
      {
        percent: item.due,
        bg: "rgba(242, 156, 73, 1)",
        id: `2`,
      },
      {
        percent: item.not_compliant,
        bg: "rgba(225, 46, 46, 1)",
        id: `3`,
      },
    ];
    return data;
  };

  return (
    <>
      <div className="grid lg:grid-cols-2 gap-24p">
        {/* --------------- start left ------------------ */}
        <div className={tailwindClass.wrapBox}>
          <div className={tailwindClass.rlc_title}>Role Level</div>
          <div className="flex flex-wrap gap-10p">
            {roleTab?.map((item) => {
              return (
                <div
                  onClick={() => tabHandler(item, "ROLE")}
                  key={item?.role_id}
                  className={`${
                    activeTab === `role-${item?.role_id}`
                      ? tailwindClass.rlc_tab_active
                      : tailwindClass.rlc_tab_inactive
                  }`}
                >
                  <div className={tailwindClass.rlc_tab_title}>
                    {item?.role_name}
                  </div>
                  <div className={tailwindClass.rlc_tab_bar_wrap}>
                    <div className={tailwindClass.rlc_tab_bar_text}>
                      {item?.compliant} of {item?.total} compliant
                    </div>
                    <LinearChart data={getChartData(item)} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* --------------- end left ------------------ */}

        {/* --------------- start right ------------------ */}
        <div className={tailwindClass.wrapBox}>
          <div className={tailwindClass.rlc_title}>Type of Compliances</div>
          <div className="flex flex-wrap gap-10p">
            {typeTab.map((item) => {
              return (
                <div
                  onClick={() => tabHandler(item, "TYPE")}
                  key={item?.module}
                  className={`${
                    activeTab === `type-${item?.module}`
                      ? tailwindClass.rlc_tab_active
                      : tailwindClass.rlc_tab_inactive
                  }`}
                >
                  <div className={tailwindClass.rlc_tab_title}>
                    {item?.modules_text}
                  </div>
                  <div className={tailwindClass.rlc_tab_bar_wrap}>
                    <div className={tailwindClass.rlc_tab_bar_text}>
                      {item?.compliant} of {item?.total} compliant
                    </div>
                    <LinearChart data={getChartData(item)} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* --------------- end right ------------------ */}
      </div>

      <div className={tailwindClass.whiteBoxWrap}>
        <div className={tailwindClass.table_title}>Active Configurations</div>
        {loader ? (
          <BouncyLoader />
        ) : (
          <div
            className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
              tableBody?.length > 0 ? "border" : ""
            } `}
          >
            {tableBody?.length > 0 ? (
              /* class for generic table: genericList */
              <TableCrud
                className="complianceList"
                tHead={tableHead}
                tBody={tableBody}
                pagination={true}
              />
            ) : (
              <div className="text-center py-[100px] text-colorDarkGrey text-sm">
                <div className="text-colorLightBlack text-md font-bold">
                  No Records found
                </div>
                {/* Please add Configuration. */}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default ContentList;
