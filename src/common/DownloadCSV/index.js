import moment from "moment/moment";
import { useState } from "react";
import DateInput from "../FormsFields/DateInput/DateInput";
import CommonPopup from "../popup";

const DownloadCSV = ({
  issueTab,
  issueType,
  is_closed,
  className,
  setShowPopup,
  url,
}) => {
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());

  const handleDateChange = (date, name) => {
    if (name === "fromDate") {
      setFromDate(date);
    } else {
      setToDate(date);
    }
  };

  return (
    <CommonPopup
      setShowInfo={setShowPopup}
      title="Download Issues Data"
      description=""
      descriptionClass={className}
      submitBtn={true}
      btnOne="Cancel"
      btnTwo="Submit"
      url={url}
      className="md:max-w-[663px]"
     
      payload={{
        fromDate: moment(fromDate).format("YYYY-MM-DD"),
        toDate: moment(toDate).format("YYYY-MM-DD"),
        slug: "issues",
        checksum: "nIaCzANqfwNv69HYuEfdzq5rX",
        tab_type: issueTab,
        issue_type_listing: issueType,
        is_closed: is_closed,
      }}
      downloadCSV={true}
     
      
    >
      <div className="pb-[18px]">
        Select a date range for issue creation to download the issues data as a
        .csv file.
      </div>
      <div className="flex flex-wrap md:flex-nowrap gap-[12px] ">
        <div className="w-full mx-[10px] md:w-1/2 ">
          <DateInput
            name="From Date"
            selectedDate={fromDate}
            dateFormat="dd/MM/yyyy"
            maxDate={toDate}
            minDate={moment(new Date()).subtract(365, "day").toDate()}
            errorMessage="This field is required."
            passDateToComponent={(date) => {
              handleDateChange(date, "fromDate");
            }}
            withPortal
          />
        </div>
        <div className="w-full mx-[10px] md:w-1/2 ">
          <DateInput
            name="To Date"
            selectedDate={toDate}
            dateFormat="dd/MM/yyyy"
            maxDate={new Date()}
            minDate={fromDate}
            errorMessage="This field is required."
            passDateToComponent={(date) => {
              handleDateChange(date, "toDate");
            }}
            withPortal
          />
        </div>
      </div>
    </CommonPopup>
  );
};

export default DownloadCSV;
