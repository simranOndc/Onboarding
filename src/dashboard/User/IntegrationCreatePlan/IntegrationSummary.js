import moment from "moment";
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import InfoIcon from "../../../common/icons/InfoIcon";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const IntegrationSummary = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [response, setResponse] = useState({});
  const [searchParams] = useSearchParams();
  const selectedInterestID = searchParams.get("interest");
  const [showMsg, setShowMsg] = useState("");
  const navigate = useNavigate();

  // Function to render table content based on the item title and data
  const contentRender = (item, data, index) => {
    return item.title == "#" ? index + 1 : data[item.key];
  };

  // Function to fetch data and set table content
  const getData = async () => {
    const payload = {
      organisation_interest_id: +selectedInterestID,
    };
    const response = await apiCallPost(
      URLS.GET_CREATE_PLAN_SUMMARY,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      const listing = response.data.data;
      setResponse(listing);
      // Process and format table data
      const column = [];
      let tableHeads = listing.header;
      let tableList = listing.list?.map((data) => {
        const endD1 = new Date(data.end_date);
        const currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);
        const endDateExpired = data.end_date
          ? currentDate.getTime() > endD1.getTime()
          : false;
        const output = data;
        output.start_date = data.start_date
          ? moment(data.start_date).format("DD/MM/YYYY")
          : "---";
        output.end_date = data.end_date ? (
          endDateExpired ? (
            <div className="text-errorColor">
              {moment(data.end_date).format("DD/MM/YYYY")}
            </div>
          ) : (
            moment(data.end_date).format("DD/MM/YYYY")
          )
        ) : (
          "---"
        );
        output.last_modified_by = data.last_modified_by || "---";
        output.last_modified_on = data.last_modified_on
          ? moment(data.last_modified_on).format("DD/MM/YYYY, H:mm")
          : "---";

        return output;
      });
      if (tableList) {
        setTableBody(tableList);
      }

      // Add a column for index if not present
      if (tableHeads[0]?.key !== "#") {
        tableHeads.unshift({ title: "#", key: "#" });
      }

      // Set up table headers
      tableHeads?.map((item) => {
        let obj = {
          name: item.title,
          selector: (data, index) => contentRender(item, data, index),
          sortable: false,
        };
        column.push(obj);
      });

      setTableHead(column);
    } else if (
      response?.response?.status === 400 &&
      response?.response?.data?.error?.message?.err_msg
        ?.trim()
        ?.toLowerCase() === "interest is suspended"
    ) {
      navigate("/404");
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    if (selectedInterestID) {
      getData();
    }
  }, []);

  return (
    <>
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full mb-24p ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <TableCrud
            className="IJList"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
          />
        ) : (
          <div className="text-center py-[100px] text-colorDarkGrey text-sm">
            <div className="text-colorLightBlack text-md font-bold">
              No Configuration added!
            </div>
            Please add Configuration.
          </div>
        )}
      </div>
      <div className="flex items-center text-sm font-normal text-colorDarkGrey mb-1">
        <InfoIcon className="block" /> Default plan dates are assigned to all
        the above verticals to estimate the expected live date for this
        interest. You can edit these dates, if required.
      </div>

      <div className="grid gap-1 max-w-[336px] f-full grid-cols-1 sm:grid-cols-2">
        <SubmitBtn
          type="button"
          name="Confirm & Proceed"
          className={`min-w-[200px] ${!response?.can_comply && "disable"}`}
          onClickFunc={() =>
            navigate(
              `/integration-journey-comply?interest=${selectedInterestID}`
            )
          }
        />
      </div>
      {showMsg && <ToastSucessMsg msgData={showMsg} setState={setShowMsg} />}
    </>
  );
};

export default IntegrationSummary;
