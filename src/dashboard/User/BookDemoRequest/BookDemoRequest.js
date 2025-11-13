import moment from "moment";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MultipleResourceLink from "../../../common/MultipleResourceLink";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import BackIcon from "../../../common/icons/BackIcon";
import CloseIcon from "../../../common/icons/CloseIcon";
import ExternalLinkIcon from "../../../common/icons/ExternalLinkIcon";
import RemarkIcon from "../../../common/icons/RemarkIcon";
import CommonPopup from "../../../common/popup";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import BookDemoPopup from "./BookDemoPopup";
import JoinLink from "./JoinLink";
import Remarks from "./Remarks";
import { BookDemoExpendableBox, BookDemoSlotBox } from "./styled";

// Constants for different popup types
const JOIN_LINK = "join-link";
const REMAKRS = "remarks";
const BOOK_DEMO = "book-demo";
const RESOUCE = "resouce";

const BookDemoRequest = () => {
  const navigate = useNavigate();
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [perPage, setPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState("");
  const [tableHead2, setTableHead2] = useState([]);
  const [tableBody2, setTableBody2] = useState([]);
  const [activePopup, setActivePopup] = useState("");
  const [innerSelectedItem, setInnerSelectedItem] = useState({});
  const [currentRow, setCurrentRow] = useState("");
  const [expandedSelectedIndex, setExpandedSelectedIndex] = useState("");
  const [expandedSelectedData, setExpandedSelectedData] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [viewWorkflow, setViewWorkflow] = useState(false);

  // Fetch data on component mount
  useEffect(() => {
    getData();
  }, []);

  // Fetch expanded list when organisation_interest_id changes
  useEffect(() => {
    if (expandedSelectedData?.organisation_interest_id) {
      getExpandedList(expandedSelectedData?.organisation_interest_id);
    }
  }, [expandedSelectedData?.organisation_interest_id, expandedSelectedIndex]);

  // Function to open a popup with specific tab and data
  const openPopup = (selectedTab, data) => {
    setInnerSelectedItem(data);
    setActivePopup(selectedTab);
    document.body.classList.add("overflow-hidden");
  };

  // Function to handle expanded row data
  const openExpandData = async (item, index = expandedSelectedIndex) => {
    const updatedExpandedData =
      !item ||
      item?.organisation_interest_id ===
        expandedSelectedData?.organisation_interest_id
        ? {}
        : item;
    setExpandedSelectedData(updatedExpandedData);
    setExpandedSelectedIndex(index);
    let getTab = document.getElementById(`row-${index}`);
    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");
  };

  const getData = async (page = 1, perPage = 20) => {
    let payload = { page_number: page, page_size: perPage };
    const response = await apiCallPost(
      URLS.DEMO_REQUEST_INTEREST_LIST,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      setTotalPages(response?.data?.data?.totalRecords);
      const column = [];
      let tableHeads = response?.data?.data?.header;
      let tableList = response?.data?.data?.list;
      if (tableList) {
        setTableBody(tableList);
      }
      if (tableHeads[0]?.key !== "#") {
        tableHeads.unshift({ title: "#", key: "#" });
      }
      tableHeads?.map((item) => {
        let obj = {
          name: item.title,
          selector: (data, index) =>
            item.title == "#" ? index + 1 : data[item.key],
        };
        column.push(obj);
      });
      column.push({
        name: "Action",
        selector: (item, index) => (
          <Link
            onClick={() => openExpandData(item, index)}
            className="relative border-2 border-colorDarkBlue text-center rounded block w-[138px] h-32p text-colorDarkBlue text-sm font-bold p-4p"
          >
            {item?.has_demo ? "View Request" : "Book Slot"}
          </Link>
        ),
      });
      setTableHead(column);
    }
  };

  // Function to fetch expanded list based on organisation_interest_id
  const getExpandedList = async (
    id = expandedSelectedData?.organisation_interest_id
  ) => {
    const payload = {
      organisation_interest_id: id,
    };
    const response = await apiCallPost(
      URLS.DEMO_REQUEST_REQUIREMENT_LIST,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      const column = [];
      let tableHeads = response?.data?.data?.header;
      let tableList = response?.data?.data?.list;
      if (tableList) {
        setTableBody2(tableList);
      }
      if (tableHeads[0]?.key !== "#") {
        tableHeads.unshift({ title: "#", key: "#" });
      }
      tableHeads?.map((item) => {
        let obj = {
          name: item.title,
          selector: (data, index) => contentRenderer(item, data, index),
        };
        column.push(obj);
      });
      column.push({
        name: "Action",
        selector: (item) => {
          const action = item?.actions;
          return (
            <>
              {action?.can_join_link ? (
                <Link
                  onClick={() => openPopup(JOIN_LINK, item)}
                  className="relative border-2 border-colorDarkBlue text-center rounded block w-[138px] h-32p text-colorDarkBlue text-sm font-bold p-4p"
                >
                  Join Link
                </Link>
              ) : action?.can_book_slot ? (
                <Link
                  onClick={() => openPopup(BOOK_DEMO, item)}
                  className="relative border-2 border-colorDarkBlue text-center rounded block w-[138px] h-32p text-colorDarkBlue text-sm font-bold p-4p"
                >
                  Book Slot
                </Link>
              ) : action?.can_re_book ? (
                <Link
                  onClick={() => openPopup(BOOK_DEMO, item)}
                  className="relative border-2 border-colorDarkBlue text-center rounded block w-[138px] h-32p text-colorDarkBlue text-sm font-bold p-4p"
                >
                  Re-Book Slot
                </Link>
              ) : item?.status == 1 ? (
                <Link className="relative border-2  disable border-colorDarkBlue text-center rounded block w-[138px] h-32p text-colorDarkBlue text-sm font-bold p-4p">
                  Book Slot
                </Link>
              ) : (
                ""
              )}
            </>
          );
        },
      });
      setTableHead2(column);
    }
  };

  // Function to render content based on column type
  const contentRenderer = (item, data, index) => {
    if (item.key == "#") {
      return index + 1;
    } else if (item?.key === "slot_date") {
      const date = data?.date ? moment(data?.date).format("DD/MM/YYYY") : "";
      const time = data?.time || "";
      let temp = time?.split("-");
      let _time =
        temp?.[0] && temp?.[1]
          ? moment(temp[0], ["HH:mm"]).format("hh:mm A") +
            " - " +
            moment(temp[1], ["HH:mm"]).format("hh:mm A")
          : "";

      return date && time && `${date}, ${_time}`;
    } else if (item?.key == "status") {
      const status = data?.status_text;
      return status && <div className={getStagingColor(status)}>{status}</div>;
    } else if (item?.key === "title") {
      return <div dangerouslySetInnerHTML={{ __html: data[item.key] }}></div>;
    } else if (item?.key === "resource") {
      return (
        <span
          onClick={() => openPopup(RESOUCE, data)}
          className={`cursor-pointer ${!data?.resource?.length && "disable"}`}
        >
          <ExternalLinkIcon />
        </span>
      );
    } else if (item?.key === "remark") {
      return (
        <span
          className={`cursor-pointer ${!data?.remarks?.length && "disable"}`}
          onClick={() => openPopup(REMAKRS, data)}
        >
          <RemarkIcon />
        </span>
      );
    } else {
      return data[item.key];
    }
  };

  // Expanded component for showing additional details
  const ExpandedComponent = () => {
    return (
      <div className="flex flex-col">
        <div className="text-sm px-1 py-14p font-bold flex justify-between items-center">
          List of Demo Requirements
          <span onClick={() => openExpandData()} className="cursor-pointer">
            <CloseIcon />
          </span>
        </div>
        <BookDemoExpendableBox>
          {tableBody2?.length > 0 ? (
            <TableCrud
              tHead={tableHead2}
              tBody={tableBody2}
              className="BookDemoSlotInner crud_tbale"
              pagination={false}
            />
          ) : (
            <div className="text-center py-[100px] text-colorDarkGrey text-sm">
              Please ensure to create plan before booking demo. Create plan via
              Manage Integration Journey or paste this link (
              <a
                href="https://portal.ondc.org/integration-create-plan"
                className=" text-colorDarkBlue underline"
              >
                ONDC
              </a>
              ), select appropriate configuration and proceed.
            </div>
          )}
        </BookDemoExpendableBox>
      </div>
    );
  };

  const closePopup = () => {
    setActivePopup("");
  };

  const handelWorkflow = () => {
    setViewWorkflow(!viewWorkflow);
  };

  // Function to handle per page change
  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getData(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getData(pageNum, perPage);
  };

  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <div className="container">
        <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
          <div className="font-bold text-xl text-colorLightBlack">
            <span
              onClick={() => navigate(-1)}
              className="cursor-pointer mr-8p inline-block h-24p"
            >
              <BackIcon />
            </span>{" "}
            Book Demo Slot
          </div>
          <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
            <div className="flex flex-wrap justify-between items-center gap-8p mb-1">
              <div className="text-md font-bold text-colorLightBlack">
                Configuration Level Request
              </div>
              <div
                className="text-sm font-bold text-colorDarkBlue cursor-pointer"
                onClick={handelWorkflow}
              >
                View Workflow
              </div>
            </div>

            <div
              className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full mb-24p ${
                tableBody?.length > 0 ? "border" : ""
              } `}
            >
              {tableBody?.length > 0 ? (
                <BookDemoSlotBox>
                  <TableCrud
                    className="BookDemoSlot crud_tbale"
                    tHead={tableHead}
                    tBody={tableBody}
                    pagination={true}
                    paginationServer={true}
                    paginationPerPage={perPage}
                    totalPages={totalPages}
                    onChangeRowsPerPage={handlePerRowsChange}
                    onChangePage={handlePageChange}
                    expandableRows
                    expandableRowsComponent={ExpandedComponent}
                    onRowExpandToggled={(bool, row) => {
                      setCurrentRow(row);
                    }}
                    expandableRowExpanded={(row) => row === currentRow}
                  />
                </BookDemoSlotBox>
              ) : (
                <div className="text-center py-[100px] text-colorDarkGrey text-sm">
                  <div className="text-colorLightBlack text-md font-bold">
                    No Configuration added!
                  </div>
                  Please add Configuration.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {activePopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}

      {activePopup === JOIN_LINK ? (
        <JoinLink
          closePopup={() => closePopup()}
          innerSelectedItem={innerSelectedItem}
        />
      ) : activePopup === REMAKRS ? (
        <Remarks
          closePopup={() => closePopup()}
          innerSelectedItem={innerSelectedItem}
        />
      ) : activePopup === BOOK_DEMO ? (
        <BookDemoPopup
          title="Book Slot"
          submitButtonName="Book Now"
          closePopup={() => closePopup()}
          innerSelectedItem={innerSelectedItem}
          expandedSelectedData={expandedSelectedData}
          getExpandedList={getExpandedList}
          setShowMsg={setShowMsg}
        />
      ) : activePopup === RESOUCE ? (
        <MultipleResourceLink
          setShowInfo={setActivePopup}
          viewResourceLinkModel={innerSelectedItem?.resource}
          showRatings={true}
          URL={URLS.GET_RATING_INTEGRATION_COMPLY_NP}
          payload={{
            org_interest_config_obligation_id:
              innerSelectedItem?.org_interest_config_obligation_id,
          }}
        />
      ) : (
        ""
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={true}
          setState={setShowMsg}
        />
      )}

      {viewWorkflow && (
        <CommonPopup
          setShowInfo={setViewWorkflow}
          className="md:max-w-[600px]"
          title={"Workflow"}
          submitBtn={true}
          btnOne="Close"
          handleClosePopup={() => setViewWorkflow(false)}
        >
          <div className="w-full text-center">
            <img
              src="/img/view-workflow.png"
              alt="workflow"
              className="mx-auto"
            />
          </div>
        </CommonPopup>
      )}
    </div>
  );
};

export default BookDemoRequest;
