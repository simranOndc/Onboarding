import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import CloneIcon from "../../../../../common/icons/CloneIcon";
import EditIconGrey from "../../../../../common/icons/EditIconGrey";
import ExternalLinkIcon from "../../../../../common/icons/ExternalLinkIcon";
import EyeShow from "../../../../../common/icons/EyeShow";
import JoinLinkIcon from "../../../../../common/icons/JoinLinkIcon";
import MoreIcon from "../../../../../common/icons/MoreIcon";
import CommonPopup from "../../../../../common/popup";
import TableCrud from "../../../../../common/tableCrud";
import { PermissionContext } from "../../../../../context/roleAccessPermissions/accessContext";
import {
  GET_RESPONSE_TYPES_LABEL,
  getStagingColor,
} from "../../../../../utils/common";
import { PlanTableReqListPopup, RequirementList } from "../../style/styled";

const RequirementTable = ({
  listing,
  setTableHead,
  setTableBody,
  tableHead,
  tableBody,
  selectItem,
  setUpdateForm,
  setTagsList,
  setInputType,
  setViewForm,
  setShowLinkRequirement,
  setIsCopied,
  setIsCreated,
  paginationPerPage,
  totalPages,
  onChangeRowsPerPage,
  onChangePage,
}) => {
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [kebabHeight, setKebabHeight] = useState(0);

  const [viewResourceLinkModel, setViewResourceLinkModel] = useState({
    status: false,
    data: "",
  });
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    const column = [];
    listing?.header?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => {
          if (item.key == "#") {
            return index + 1;
          } else if (item.key == "status") {
            return data["statusText"];
          } else {
            return data[item.key];
          }
        },
        cell: (data, index) => {
          if (item.key == "#") {
            return index + 1;
          } else if (item.key == "module") {
            return data[item.key] == 0 ? "Integration" : "Compliance";
          } else if (item.key == "created_at" || item.key == "updated_at") {
            return data[item.key]
              ? moment(data[item.key]).format("DD/MM/YYYY")
              : "";
          } else if (item.key == "status") {
            return (
              <div className={getStagingColor(data["statusText"])}>
                {data["statusText"]}
              </div>
            );
          } else if (item.key == "response_list") {
            if (data["response_list"].length >= 1) {
              const response = data["response_list"].map((item) =>
                GET_RESPONSE_TYPES_LABEL(item.response_type)
              );
              return <div>{response.toString()} </div>;
            }
          } else if (item.key == "resource") {
            return (
              <div
                className="cursor-pointer"
                onClick={() => viewResourceLink(data)}
              >
                <ExternalLinkIcon />
              </div>
            );
          } else if (item.key == "title") {
            return (
              <div dangerouslySetInnerHTML={{ __html: data[item.key] }}></div>
            );
          } else {
            return data[item.key];
          }
        },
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
          {isMoreItem ? (
            <>
              <span
                className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
                onClick={() => {
                  setIsMoreItem(false);
                  document.body.classList.remove("overflow-hidden");
                }}
              />
              <PlanTableReqListPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                kebabHeight={kebabHeight}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
              >
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  onClick={() => {
                    setViewForm(true);
                    setIsMoreItem(false);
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
                    setUpdateForm(true);
                    setIsCopied(false);
                    setIsMoreItem(false);
                  }}
                >
                  <span className="mr-8p shrink-0">{<EditIconGrey />}</span>
                  Edit
                </div>
                <div
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                    !getPermission?.can_edit && "disable"
                  }`}
                  onClick={() => {
                    setShowLinkRequirement(true);
                    setIsMoreItem(false);
                    setIsCreated(true);
                  }}
                >
                  <span className="mr-8p shrink-0">{<JoinLinkIcon />}</span>
                  Link Other Requirement
                </div>
                <div
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                    !getPermission?.can_edit && "disable"
                  }`}
                  onClick={() => {
                    setUpdateForm(true);
                    setIsCopied(true);
                    setIsMoreItem(false);
                  }}
                >
                  <span className="mr-8p shrink-0">{<CloneIcon />}</span>
                  Copy Requirement
                </div>
              </PlanTableReqListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
    setTableBody(
      listing?.list?.map((data) => {
        if (data.expectedDate) {
          return {
            ...data,
            expectedDate: moment(data.expectedDate).format("DD/MM/YYYY"),
          };
        }
        return data;
      })
    );
  }, [listing, isMoreItem]);

  const viewResourceLink = (item) => {
    setViewResourceLinkModel({ status: true, data: item });
  };

  /* Single Row handle*/
  const handleMoreItem = (e, data2) => {
    const data = JSON.parse(JSON.stringify(data2));
    const tags = data?.tags?.split(",") || "";
    const resource_link = [];
    const response = [];
    const sessionResource = [];
    if (data?.resource.length >= 1) {
      data?.resource?.map((item) => {
        sessionResource.push(item?.resource_id);
        resource_link.push({
          value: item?.resource_id,
          label: item?.resources?.label,
        });
      });
    }
    if (data?.response_list.length >= 1) {
      data?.response_list?.map((item) => {
        return item.possible_options?.options
          ? response.push({
              input: GET_RESPONSE_TYPES_LABEL(item?.response_type),
              AddToProfile: item?.is_add_to_profile,
              isEditable: item?.is_editable,
              isDeclare: item?.is_declare,
              label: item?.possible_options?.label,
              options: item.possible_options.options,
              obligation_response_id: item?.obligation_response_id,
            })
          : response.push({
              input: GET_RESPONSE_TYPES_LABEL(item?.response_type),
              AddToProfile: item?.is_add_to_profile,
              isEditable: item?.is_editable,
              isDeclare: item?.is_declare,
              label: item?.possible_options?.label,
              obligation_response_id: item?.obligation_response_id,
            });
      });
    }
    const res = {
      ...data,
      ["tags"]: tags,
      ["resource_link"]: resource_link,
      ["response"]: response,
    };
    sessionStorage.setItem("InputType", JSON.stringify(response));
    sessionStorage.setItem("Resource", JSON.stringify(sessionResource));
    if (tags != "") {
      setTagsList(tags);
    }
    selectItem(res);
    setInputType(response);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 20);
    document.body.classList.toggle("overflow-hidden");
  };
  return (
    <>
      <RequirementList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          className="requirement-list border border-colorGreyLight rounded-lg"
          paginationServer
          paginationPerPage={paginationPerPage}
          totalPages={totalPages}
          onChangeRowsPerPage={onChangeRowsPerPage}
          onChangePage={onChangePage}
        />
      </RequirementList>

      {viewResourceLinkModel?.status == true && (
        <CommonPopup
          setShowInfo={() => setViewResourceLinkModel({ status: false })}
          title="Resource"
          submitBtn={true}
        >
          <>
            {viewResourceLinkModel?.data?.resource.length > 0 ? (
              viewResourceLinkModel?.data?.resource?.map((data, index) => {
                return (
                  <div className="flex py-2p" key={index}>
                    <span className=" shrink-0 w-[20px] mr-8p">
                      {index + 1}.{" "}
                    </span>
                    <a
                      href={data?.resources?.full_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className=" hover:text-colorDarkBlue"
                    >
                      {data?.resources?.label}
                    </a>
                  </div>
                );
              })
            ) : (
              <p className="text-center">No Resource Available</p>
            )}
          </>
        </CommonPopup>
      )}
    </>
  );
};

export default RequirementTable;
