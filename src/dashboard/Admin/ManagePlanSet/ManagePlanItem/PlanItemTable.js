import moment from "moment";
import React, { useEffect, useState, useContext } from "react";
import MoreIcon from "../../../../common/icons/MoreIcon";
import TableCrud from "../../../../common/tableCrud";
import { PlanTableList, PlanTableListPopup } from "../style/styled";
import EyeShow from "../../../../common/icons/EyeShow";
import EditIconGrey from "../../../../common/icons/EditIconGrey";
import PlugIcon from "../../../../common/icons/PlugIcon";
import ViewPlanItemPopup from "./ViewPlanItemPopup";
import { getStagingColor } from "../../../../utils/common";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";

const PlanItemTable = ({
  planitemData,
  handleEditPlanitem,
  setIsMapRequirementVisible,
  handleSelectedPlanItem,
  getManagePlanitemList,
  setPerPage,
  perPage,
  totalPages,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [kebabHeight, setKebabHeight] = useState(0);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [canMap, setCanMap] = useState(false);
  const [isViewPlanItemPopup, setIsViewPlanItemPopup] = useState(false);
  const [selectedPlanItem, setSelectedPlanItem] = useState();
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  const handelViewPlanItemPopup = () => {
    setIsViewPlanItemPopup(!isViewPlanItemPopup);
    if (!isViewPlanItemPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const setChildToParentValue = (value) => {
    setIsViewPlanItemPopup(value);
  };

  useEffect(() => {
    tableRendrer(planitemData);
  }, [planitemData, isMoreItem]);

  const handleMoreItem = (e, data) => {
    setCanMap(data.can_map);
    setSelectedPlanItem(data);
    handleSelectedPlanItem(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 3 + 30);
    document.body.classList.toggle("overflow-hidden");
  };

  const tableRendrer = (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(
        tableList?.map((data) => {
          if (data.created_at) {
            return {
              ...data,
              created_at: moment(data.created_at).format("DD/MM/YYYY"),
            };
          }
          return data;
        })
      );
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) =>
          item.key == "#" ? index + 1 : data[item.key],
        cell: (data, index) => contentRenderer(data, item, index),
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (singleItem) => (
        <>
          <div
            className="cursor-pointer ml-4p"
            onClick={(e) => handleMoreItem(e, singleItem)}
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
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
              >
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  onClick={() => {
                    handelViewPlanItemPopup();
                    setIsMoreItem(!isMoreItem);
                  }}
                >
                  <span className="mr-8p shrink-0">{<EyeShow />}</span>
                  View
                </div>

                <div
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                    !getPermission?.can_edit && "disable"
                  }`}
                  onClick={() => {
                    handleEditPlanitem();
                    setIsMoreItem(!isMoreItem);
                  }}
                >
                  <span className="mr-8p shrink-0">{<EditIconGrey />}</span>
                  Edit
                </div>

                {canMap ? (
                  <div
                    className={`px-12p py-12p flex items-center font-normal cursor-pointer ${
                      !getPermission?.can_edit && "disable"
                    }`}
                    onClick={() => {
                      setIsMapRequirementVisible(true);
                      setIsMoreItem(!isMoreItem);
                      document.body.classList.remove("overflow-hidden");
                    }}
                  >
                    <span className="mr-8p shrink-0">{<PlugIcon />}</span>
                    Map Requirements
                  </div>
                ) : null}
              </PlanTableListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  // Function to handle per page change
  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getManagePlanitemList(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getManagePlanitemList(pageNum, perPage);
  };

  return (
    <>
      <PlanTableList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          className="plan-list border border-colorGreyLight rounded-lg"
          pagination={true}
          paginationServer={true}
          paginationPerPage={perPage}
          totalPages={totalPages}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
        />
      </PlanTableList>

      {isViewPlanItemPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isViewPlanItemPopup && (
        <ViewPlanItemPopup
          setChildToParentValue={setChildToParentValue}
          selectedPlanItem={selectedPlanItem}
          setIsMoreItem={setIsMoreItem}
        />
      )}
    </>
  );
};

const contentRenderer = (data, item, index) => {
  if (item.key == "status_text") {
    return <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>;
  } else if (item.key == "#") {
    return index + 1;
  } else if (item.key === "updated_at") {
    return data[item.key] ? moment(data[item.key]).format("DD/MM/YYYY") : "";
  } else {
    return data[item.key];
  }
};

export default PlanItemTable;
