import moment from "moment";
import React, { useEffect, useState } from "react";
import EditIconGrey from "../../../../common/icons/EditIconGrey";
import MoreIcon from "../../../../common/icons/MoreIcon";
import TableCrud from "../../../../common/tableCrud";
import { getStagingColor } from "../../../../utils/common";
import { RoleTableList, RoleTableListPopup } from "./styled";
import DeleteIconOutline from "../../../../common/icons/DeleteIconOutline";
import CommonPopup from "../../../../common/popup";
import { URLS } from "../../../../utils/endpoints";

const RoleListing = ({
  roleList,
  setSelectedUserRow,
  selectedUserRow,
  setCreateModal,
  setShowMsg,
  setIsSuccess,
  getListing,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const openEditPopup = () => {
    document.body.classList.remove("overflow-hidden");
    setCreateModal(true);
    setIsMoreItem(false);
  };

  const handleMoreItem = (e, data, index) => {
    setIsMoreItem(!isMoreItem);
    setSelectedUserRow({
      ...data,
      index,
    });
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

  const disableUser = () => {
    setIsMoreItem(false);
    setShowInfo(true);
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
        selector: (data) => data[item.key],
        cell: (data, index) => contentRenderer(data, item, index),
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (singleItem, index) => (
        <>
          <div
            className="cursor-pointer"
            onClick={(e) => {
              handleMoreItem(e, singleItem, index);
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
                  setSelectedUserRow({});
                  document.body.classList.remove("overflow-hidden");
                }}
              ></span>
              <RoleTableListPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[240px] right-40p"
              >
                <div
                  className={`${
                    !selectedUserRow?.can_edit && "disable"
                  } px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0`}
                  onClick={openEditPopup}
                >
                  <span className="mr-8p shrink-0">{<EditIconGrey />}</span>
                  Edit Role
                </div>
                <div
                  onClick={() => disableUser()}
                  className={`${
                    !selectedUserRow?.can_delete && "disable"
                  } px-12p py-12p flex items-center font-normal cursor-pointer`}
                >
                  <span className="mr-8p shrink-0">
                    {<DeleteIconOutline />}
                  </span>
                  Delete
                </div>
              </RoleTableListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item, index) => {
    if (item.key == "sno") {
      return index + 1;
    } else if (item.key == "created_at" || item.key === "updated_at") {
      return data[item.key]
        ? moment(data[item.key]).format("DD/MM/YYYY, H:mm")
        : "--";
    } else if (item.key == "status_text") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else if (item.key == "parent_category_name") {
      if (data[item.key] === null) {
        return <div>---</div>;
      } else {
        return data[item.key];
      }
    } else {
      return data[item.key];
    }
  };

  useEffect(() => {
    tableRendrer(roleList);
  }, [roleList, isMoreItem]);

  return (
    <>
      <RoleTableList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          className="roleList border border-colorGreyLight rounded-lg"
        />
      </RoleTableList>

      {showInfo && (
        <CommonPopup
          title="Delete Role"
          description={
            "Are you sure you want to delete this role? Deleting a role will impact the user associated with it by setting their permissions to Default."
          }
          setShowInfo={setShowInfo}
          descriptionClass="justify-center flex text-center"
          submitBtn={true}
          url={URLS?.ADMIN_USER_ROLE_DELETE}
          payload={{
            admin_role_id: selectedUserRow.id,
          }}
          callbackFn={async (message) => {
            await getListing();
            setIsSuccess(true);
            setShowMsg(message);
          }}
          btnOne="No"
          btnTwo="Yes"
        />
      )}
    </>
  );
};

export default RoleListing;
