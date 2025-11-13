import React, { useEffect, useState } from "react";
import DownOutlineArrow from "../../../../common/icons/DownOutlineArrow";
import FilledDownArrow from "../../../../common/icons/FilledDownArrow";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import ExpandedDetail from "./ExpandedDetail";
import { OtherDetailUI } from "./styled";

const ConfigDetails = ({ selectedData }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [currentRow, setCurrentRow] = useState();
  const [tableResponse, setTableResponse] = useState({});
  const [expandedListData, setExpandedListData] = useState({});
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [childToParentValue, setChildToParentValue] = useState(false);

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    if (tableResponse?.header) {
      renderTable();
    }
  }, [expandedListData?.organisation_interest_id]);

  const getData = async (updated) => {
    let payload = {
      organisation_id: selectedData?.organisation_details?.organisation_id, //this will come from main list, id as props
    };
    const res = await apiCallPost(
      URLS.ADMIN_PROFILE_CONFIGDETALS,
      payload,
      true
    );
    if (res?.data?.status === "success") {
      const data = res.data.data;
      setTimeout(() => {
        setTableResponse(data);
        renderTable(data, updated);
      }, 7);
    }
  };

  const renderTable = (tableData = tableResponse, updated) => {
    const column = [];
    let tableHeads = tableData.header;
    let tableList = tableData.result;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeads?.forEach((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        sortable: true,
        cell: (data) => {
          if (item?.key === "onboarding_stage_text") {
            return (
              <div className={getStagingColor(data[item.key])}>
                {data[item.key]}
              </div>
            );
          } else {
            return data[item.key];
          }
        },
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (data, index) => {
        const isSelected =
          data?.organisation_interest_id ===
          expandedListData?.organisation_interest_id;
        return (
          <div
            onClick={() => openExpandData(data, index, isSelected)}
            className="cursor-pointer"
          >
            {isSelected ? <FilledDownArrow /> : <DownOutlineArrow />}
          </div>
        );
      },
    });
    setTableHead(column);
    setTimeout(() => {
      if (expandedIndex !== null && updated) {
        openExpandData(tableList[expandedIndex]);
      }
    }, 0);
  };

  const openExpandData = async (data, index = expandedIndex, isSelected) => {
    setExpandedListData(isSelected ? {} : data);
    setExpandedIndex(isSelected ? null : index);
    let getTab = document.getElementById(`row-${index}`);
    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");
  };

  const ExpandedComponent = () => {
    return (
      <ExpandedDetail
        expandData={expandedListData}
        getData={getData}
        childToParentValue={childToParentValue}
        setChildToParentValue={setChildToParentValue}
        selectedData={selectedData}
      />
    );
  };

  return (
    <OtherDetailUI>
      <div className="mb-1 text-base font-bold text-colorLightBlack">
        Configuration Details
      </div>
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <TableCrud
            className="otherDetailTbl crud_tbale"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
            expandableRows
            expandableRowsComponent={ExpandedComponent}
            onRowExpandToggled={(bool, row) => {
              setCurrentRow(row);
            }}
            expandableRowExpanded={(row) => row === currentRow}
          />
        ) : (
          <div className="text-center py-[100px] text-colorDarkGrey text-sm">
            No Records Found.
          </div>
        )}
      </div>
    </OtherDetailUI>
  );
};

export default ConfigDetails;
