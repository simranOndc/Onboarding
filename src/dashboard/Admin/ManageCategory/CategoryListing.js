import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import EyeShow from "../../../common/icons/EyeShow";
import MoreIcon from "../../../common/icons/MoreIcon";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { getStagingColor } from "../../../utils/common";
import ViewCategoryPopup from "./ViewCategoryPopup";
import { CategoryTableList, CategoryTableListPopup } from "./styled";

const CategoryListing = ({
  categoryList,
  setChildToParentValue,
  setSelectedCategoryRow,
  selectedCategoryRow,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [editCategoryPopup, setEditCategoryPopup] = useState(false);
  const [viewCategoryPopup, setViewCategoryPopup] = useState(false);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  const handleEditCategoryPopup = () => {
    setEditCategoryPopup(!editCategoryPopup);
    setChildToParentValue(true);
    setIsMoreItem(false);
    if (editCategoryPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const handleViewCategoryPopup = () => {
    setViewCategoryPopup(!viewCategoryPopup);
    setIsMoreItem(false);
    if (viewCategoryPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const handleMoreItem = (e, data) => {
    setIsMoreItem(!isMoreItem);
    setSelectedCategoryRow(data);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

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
        cell: (data) => contentRenderer(data, item),
        selector: (data) => data[item.key] || "",
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (singleItem) => (
        <>
          <div
            className="cursor-pointer"
            onClick={(e) => {
              handleMoreItem(e, singleItem);
            }}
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
              <CategoryTableListPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[140px] right-40p"
              >
                <div
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                    !getPermission?.can_edit && "disable"
                  }`}
                  onClick={handleEditCategoryPopup}
                >
                  <span className="mr-8p shrink-0">{<EditIconGrey />}</span>
                  Edit
                </div>

                <div
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                    !getPermission?.can_view && "disable"
                  }`}
                  onClick={handleViewCategoryPopup}
                >
                  <span className="mr-8p shrink-0">{<EyeShow />}</span>
                  View
                </div>
              </CategoryTableListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "created_at" || item.key == "updated_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key == "status_text") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else if (item.key == "parent_category_name") {
      if (data[item.key] === null) {
        return "--";
      } else {
        return data[item.key];
      }
    } else {
      return data[item.key];
    }
  };

  useEffect(() => {
    tableRendrer(categoryList);
  }, [categoryList, isMoreItem]);

  return (
    <>
      <CategoryTableList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          className="categoryList border border-colorGreyLight rounded-lg"
        />
      </CategoryTableList>

      {viewCategoryPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}

      {viewCategoryPopup && (
        <ViewCategoryPopup
          viewCategoryPopup={viewCategoryPopup}
          setViewCategoryPopup={setViewCategoryPopup}
          setChildToParentValue={setChildToParentValue}
          selectedCategoryRow={selectedCategoryRow}
        />
      )}
    </>
  );
};

export default CategoryListing;
