import moment from "moment";
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import { ToastSucessMsg } from "../../../common/ToastMessages/index";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const IntegrationPolicyPlan = ({ verticalType, callBannerAPI }) => {
  const navigate = useNavigate();
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [searchParams] = useSearchParams();
  const selectedInterestID = searchParams.get("interest");
  const [showMsg, setShowMsg] = useState("");
  const [responseHeader, setResponseHeader] = useState();
  const [buttonStatus, setButtonStatus] = useState({
    can_comply: false,
    can_submit: true,
  });

  // useEffect hook to fetch data when component mounts
  useEffect(() => {
    getData();
  }, []);

  // Function to convert index to alphabet
  const getAlphabet = (id) => {
    return (id + 9).toString(36).toUpperCase();
  };

  // Handle date change in the table
  const handleDateChange = (
    date,
    selectedData,
    name,
    tableHeadsParam,
    tableData
  ) => {
    const body = [...tableData];
    if (!body?.length) return;
    const tableList = body.map((data) => {
      if (
        data.org_interest_config_planitem_id ===
        selectedData.org_interest_config_planitem_id
      ) {
        const newdate = date;
        return { ...data, [name]: newdate };
      }
      return data;
    });

    //Resetting data table
    resetTable(tableList, tableHeadsParam);
  };

  // Function to reset the table with new data
  const resetTable = (
    tableList,
    tableHeadsParam = responseHeader,
    error = false
  ) => {
    setTableBody(tableList);
    const column = [];
    const tableHeads = tableHeadsParam;
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "#", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) =>
          contentRender(item, data, index, tableList, tableHeadsParam, error),
        sortable: false,
      };
      column.push(obj);
    });
    setTableHead(column);
  };

  // Function to fetch data from the server
  const getData = async () => {
    const payload = {
      organisation_interest_id: +selectedInterestID,
      vertical_type: verticalType,
    };
    const response = await apiCallPost(URLS.GET_CREATE_PLAN_SET, payload, true);
    if (response?.data?.status === "success" && response?.data?.data?.header) {
      const listing = response.data.data;
      setResponseHeader(listing.header);
      setButtonStatus({
        can_submit: listing.can_submit,
        can_comply: listing.can_comply,
      });
      const column = [];
      let tableHeads = listing.header;
      let tableList = listing.list?.map((data, index) => {
        const output = data;
        const selectedStartDate = data.start_date
          ? new Date(data.start_date)
          : "";
        const selectedEndDate = data.end_date ? new Date(data.end_date) : "";
        output.start_date = selectedStartDate;
        output.end_date = selectedEndDate;

        return { ...output, index: index };
      });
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
            contentRender(item, data, index, tableList, listing.header),
          sortable: false,
        };
        column.push(obj);
      });
      setTableHead(column);
    }
  };

  // Function to render content based on column type
  const contentRender = (
    item,
    data,
    index,
    tableList,
    tableHeads,
    error = false
  ) => {
    const tableData = tableList;
    if (item.key == "#") {
      return getAlphabet(index + 1);
    } else if (item.key === "start_date") {
      return (
        <div className="w-full">
          <DateInput
            name="Enter Start Date"
            passDateToComponent={(date) => {
              handleDateChange(date, data, "start_date", tableHeads, tableData);
            }}
            selectedDate={tableData?.[index]?.start_date || ""}
            classParent=""
            dateFormat="dd/MM/yyyy"
            minDate={new Date()}
            disabled={!data.isEditable}
            required={true}
            onCalendarClose={() => {
              document.body.classList.remove("overflow-hidden");
            }}
            onCalendarOpen={() => {
              document.body.classList.add("overflow-hidden");
            }}
          />
          {error && !tableData?.[index]?.start_date && (
            <span className="text-sm text-errorColor mt-[3px] block">
              Please enter valid Date
            </span>
          )}
        </div>
      );
    } else if (item.key === "end_date") {
      return (
        <div className="w-full">
          <DateInput
            name="Enter End Date"
            passDateToComponent={(date) =>
              handleDateChange(date, data, "end_date", tableHeads, tableData)
            }
            selectedDate={tableData?.[index]?.end_date || ""}
            classParent=""
            dateFormat="dd/MM/yyyy"
            minDate={tableData?.[index]?.start_date || new Date()}
            disabled={!data.isEditable}
            required={true}
            onCalendarClose={() => {
              document.body.classList.remove("overflow-hidden");
            }}
            onCalendarOpen={() => {
              document.body.classList.add("overflow-hidden");
            }}
          />
          {error && !tableData?.[index]?.end_date && (
            <span className="text-sm text-errorColor mt-[3px] block">
              Please enter valid Date
            </span>
          )}
        </div>
      );
    } else {
      return data[item.key];
    }
  };

  // Function to render additional details for each row
  const ExpandedComponent = (selected) => {
    const obligations = selected.data.obligations;
    const selectedIndex = selected.data.index;
    return (
      <div className="flex flex-col w-full pb-1">
        {obligations.map((data, index) => {
          return (
            <div key={index} className="flex font-normal text-sm py-2p">
              <div className="text-colorDarkGrey mx-10p shrink-0 w-[40px]">
                {getAlphabet(selectedIndex + 1)}.{index + 1}
              </div>
              <div className="text-colorDarkGrey flex-auto mx-10p">
                {data?.title?.split(":")?.map((innerItem, index) => {
                  return (
                    <p className=" text-colorGrey" key={index}>
                      {innerItem}
                    </p>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // Function to handle form submission
  const submitForm = async () => {
    const _tableBody = JSON.parse(JSON.stringify(tableBody));
    const modifiedData = _tableBody.map((data) => {
      return {
        org_interest_config_planitem_id: data.org_interest_config_planitem_id,
        start_date: data.start_date
          ? moment(data.start_date).format("YYYY-MM-DD")
          : "",
        end_date: data.end_date
          ? moment(data.end_date).format("YYYY-MM-DD")
          : "",
      };
    });
    const payload = { data: modifiedData };
    const response = await apiCallPost(
      URLS.POST_CREATE_PLAN_SUBMIT_SET,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      setButtonStatus({
        ...buttonStatus,
        can_comply: response?.data?.data?.can_comply,
      });
      callBannerAPI();
      const msg = response?.data?.data?.message || "Success";
      setShowMsg(msg);
    }
  };

  // Function to check if the form can be submitted
  const checkSubmit = () => {
    const _tableBody = JSON.parse(JSON.stringify(tableBody));
    let emptyFieldPresent = false;
    _tableBody.forEach((data) => {
      if (!data.start_date || !data.end_date) {
        emptyFieldPresent = true;
      }
    });
    return !emptyFieldPresent;
  };

  return (
    <>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={true}
          setState={setShowMsg}
        />
      )}
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full mb-24p ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <TableCrud
            className="tbListWInput datePopFixed"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
            expandableRows
            expandableRowsComponent={ExpandedComponent}
          />
        ) : (
          <div className="text-center py-[100px] text-colorDarkGrey text-sm">
            <div className="text-colorLightBlack text-md font-bold">
              No requirements available for this vertical.
            </div>
            Please submit requirements.
          </div>
        )}
      </div>

      <div className="grid gap-1 max-w-[336px] f-full grid-cols-1 sm:grid-cols-2">
        <SubmitBtn
          type="button"
          name={checkSubmit() ? "Submit" : "Save"}
          className={!buttonStatus.can_submit && "disable"}
          onClickFunc={() => submitForm()}
        />
        <SubmitBtn
          type="button"
          name="Comply"
          className={`button-outline ${!buttonStatus.can_comply && "disable"}`}
          onClickFunc={() =>
            navigate(
              `/integration-journey-comply?interest=${selectedInterestID}`
            )
          }
        />
      </div>
    </>
  );
};

export default IntegrationPolicyPlan;
