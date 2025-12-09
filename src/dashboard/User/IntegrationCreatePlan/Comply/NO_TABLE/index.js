import { tailwindClass } from "./tailwindClasses";
import NOListing from "../../../../../common/ViewPopupNO/NOListing";
import { globalClasses } from "../../../../../styles/statusStyled";
import moment from "moment";
import { ViewDropDown } from "../../../../CommonDashboard/Issues/styled";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import { useEffect, useState } from "react";

const {
  box_text_1,
  box_text_2,
  grey_box,
  grey_box_inner,
  box_text_3,
  grey_box_status,
  grey_box_status_1,
  grey_box_date,
} = tailwindClass;

const NO_TABLE = ({ noListingData }) => {
  const [selectedSubId, setSelectedSubId] = useState("");
  const [subOptions, setSubOptions] = useState([]);

  useEffect(() => {
    if (noListingData?.subscriber_id) {
      let subArr = noListingData?.subscriber_id?.split(",");
      setSelectedSubId(subArr?.[0]?.trim());
      setSubOptions(
        subArr.map((d) => {
          return { label: d.trim(), value: d.trim() };
        })
      );
    }
  }, [noListingData]);

  return (
    <>
      <div className={grey_box}>
        <div className={grey_box_inner}>
          <div className={box_text_1}>
            <span className={box_text_2}>Subscriber Id:</span>
            <div className={box_text_3}>
              {
                <ViewDropDown className="w-full">
                  <div className={`relative`}>
                    <DropdownInput
                      value={
                        selectedSubId
                          ? { label: selectedSubId, value: selectedSubId }
                          : {}
                      }
                      onChange={(e) => setSelectedSubId(e.value)}
                      options={subOptions || []}
                      placeholder={" "}
                      validateSelf={false}
                      required={false}
                      isMulti={false}
                      chips={false}
                      className="!mb-[0px]"
                    />
                  </div>
                </ViewDropDown>
              }
            </div>
          </div>
          <div className={box_text_1}>
            <span className={box_text_2}>Domain with Name:</span>
            <div className={box_text_3}>
              {noListingData?.domain_name?.map((data, i) => {
                return `${data?.categoryName}${
                  i === noListingData?.domain_name?.length - 1 ? "" : ", "
                }`;
              })}
            </div>
          </div>
        </div>
        <div className={grey_box_status}>
          <div className="mt-[8px] lg:mt-0">
            <span className={grey_box_status_1}>Submission Status:</span>
            <span
              className={
                noListingData?.[selectedSubId]?.submission_Status ===
                "Compliant"
                  ? globalClasses.statusGreen
                  : globalClasses.statusRed
              }
            >
              {noListingData?.[selectedSubId]?.submission_Status}
            </span>
          </div>
          <div className={grey_box_date}>
            {noListingData?.[selectedSubId]?.last_updated_timestamp
              ? moment(
                  noListingData?.[selectedSubId]?.last_updated_timestamp
                ).format("DD/MM/YYYY")
              : ""}
          </div>
        </div>
      </div>
      <NOListing
        noListingData={noListingData?.[selectedSubId]}
        isAdvanceTable={true}
      />
    </>
  );
};

export default NO_TABLE;
