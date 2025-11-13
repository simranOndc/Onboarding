import React, { useState, useEffect } from "react";
import { URLS } from "../../../../utils/endpoints";
import { apiCallPost } from "../../../../utils/api";
import { NPCompList } from "./styled";
import TableCrud from "../../../../common/tableCrud";

const ComplianceDetails = (entityId) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [complianceDetails, setComplianceDetailsData] = useState([]);
  const Compliance_Details = complianceDetails?.details;

  useEffect(() => {
    getComplianceDetailsList();
  }, []);

  useEffect(() => {
    tableRendrer(complianceDetails);
  }, [complianceDetails]); //selectedUser,

  // Function to fetch Compliance details list from API
  const getComplianceDetailsList = async () => {
    const payload = { organisation_id: entityId?.entityId };
    const data = await apiCallPost(
      URLS.COMPLIANCE_DETAILSDATA_LIST,
      payload,
      true
    );
    if (data.status === 200 && data.data.data) {
      setComplianceDetailsData(data.data.data);
    }
  };

  // Function to render table with fetched data
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        cell: (data) => data[item.key],
        sortable: item.key == "total" ? false : true,
      };
      column.push(obj);
    });
    setTableHead(column);
  };

  return (
    <>
      <div className="mb-1 text-base font-bold text-colorLightBlack">
        Compliance Details
      </div>
      <div className="border border-colorGreyLight rounded-lg mb-24p max-w-[650px]">
        <div className="flex border-b border-colorGreyLight p-12p">
          <label className="text-colorDarkGrey text-sm font-normal basis-1/2 leading-[27px] pr-10p">
            Compliance Score
          </label>
          <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 text-right md:text-left">
            {Compliance_Details?.compliance_score}
          </span>
        </div>
        <div className="flex border-b border-colorGreyLight p-12p">
          <label className="text-colorDarkGrey text-sm font-normal basis-1/2 leading-[27px] pr-10p">
            Integration Compliances
          </label>
          <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 text-right md:text-left">
            {Compliance_Details?.integration_score}
          </span>
        </div>
        <div className="flex border-b border-colorGreyLight p-12p">
          <label className="text-colorDarkGrey text-sm font-normal basis-1/2 leading-[27px] pr-10p">
            Live Operation Compliances
          </label>
          <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 text-right md:text-left">
            {Compliance_Details?.live_score}
          </span>
        </div>
        <div className="flex border-b border-colorGreyLight p-12p last:border-b-0">
          <label className="text-colorDarkGrey text-sm font-normal basis-1/2 leading-[27px] pr-10p">
            Open Incidents
          </label>
          <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 text-right md:text-left">
            {Compliance_Details?.incidents_score}
          </span>
        </div>
        <div className="flex border-b border-colorGreyLight p-12p last:border-b-0">
          <label className="text-colorDarkGrey text-sm font-normal basis-1/2 leading-[27px] pr-10p">
            Open Messages
          </label>
          <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 text-right md:text-left">
            {Compliance_Details?.message_score}
          </span>
        </div>
      </div>
      <div className="mb-1 text-base font-bold text-colorLightBlack">
        Configuration-Wise Open Compliances
      </div>
      <NPCompList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          pagination={tableBody?.length > 20 ? true : false}
          className="np-comp-list border border-colorGreyLight rounded-lg"
        />
      </NPCompList>
    </>
  );
};

export default ComplianceDetails;
