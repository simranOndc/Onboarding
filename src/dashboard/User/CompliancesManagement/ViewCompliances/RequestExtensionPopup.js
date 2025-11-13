import moment from "moment";
import React, { useEffect, useState } from "react";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";

const RequestExtensionPopup = ({
  setIsRequestExtensionPopup,
  setIsSuccess,
  setShowMsg,
  expandedComponentData,
  compId,
  getSummery = () => {},
}) => {
  // State to manage request extension details and error state
  const [requestExtension, setRequestExtension] = useState({
    date: null,
    remarks: "",
  });
  const [error, setError] = useState(false);

  // Clean up body overflow class on unmount
  useEffect(() => {
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  // Handler to close the popup
  const handleClosePopup = () => {
    setIsRequestExtensionPopup(false);
  };

  // Update state based on input changes
  const changeHandler = (name, value) => {
    setRequestExtension((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
    if (name === "date") {
      setError(!value);
    }
  };

  // Submit the request extension
  const submitHandler = async () => {
    const body = {
      request_extension_date: moment(requestExtension?.date).format(
        "YYYY/MM/DD"
      ),
      remarks: requestExtension.remarks,
      compliance_org_interest_config_planitem_id:
        expandedComponentData?.compliance_org_interest_config_planitem_id,
      compliance_org_interest_config_obligation_id: compId,
    };

    // Make API call to submit request extension
    const res = await apiCallPost(
      URLS.COMPLIANCE_REQUEST_EXTENSION_NP,
      body,
      true
    );

    if (res.status === 200) {
      setIsSuccess(true);
      setShowMsg("Request Submitted");
      setIsRequestExtensionPopup(false);
      getSummery();
    }
  };

  return (
    <div
      onClick={handleClosePopup}
      className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]"
    >
      <div
        className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center w-full"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Request Extension
            </div>
            <div
              className="ml-1 cursor-pointer shrink-0"
              onClick={handleClosePopup}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative">
            <div className="mb-20p text-center">
              Are you sure you want to request extension this?
            </div>
            <div className="w-full mb-24p">
              <DateInput
                name="Request Extension Date"
                passDateToComponent={(date) => {
                  changeHandler("date", date);
                }}
                selectedDate={requestExtension.date}
                classParent=""
                dateFormat="dd/MM/yyyy"
                minDate={new Date()}
                validationType="date"
                disabled={false}
                required={true}
              />
              {error && (
                <span className="text-sm text-errorColor mt-[3px] block">
                  Please enter valid Date
                </span>
              )}
            </div>
            <TextInput
              className="mb-0"
              label="Remarks"
              name="remarks"
              maxLength={500}
              value={requestExtension.remarks}
              onChange={(e) => changeHandler("remarks", e.target.value)}
              required={false}
            />
          </div>

          <div className="p-24p pt-20p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="No"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name="Yes"
              onClickFunc={submitHandler}
              className={!requestExtension?.date && "disable"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestExtensionPopup;
