import React, { useEffect, useState } from "react";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";

const RequestExtensionPopup = ({
  setChildToParentValue,
  selectedData = {},
  submitHandler,
  actionMode = false,
  innerIndex = null,
}) => {
  const [formValues, setFormValues] = useState({
    requestedDate: "",
    remarks: "",
  });

  useEffect(() => {
    if (selectedData?.obligations[innerIndex]?.extension_date) {
      setFormValues({
        requestedDate: new Date(
          selectedData?.obligations[innerIndex]?.extension_date
        ),
        remarks: "",
      });
    }
  }, [selectedData]);

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {actionMode ? "Reject" : "Manage Extension"}
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative">
            <div className="mb-20p text-center">
              {actionMode
                ? "Are you sure you want to Reject this requirement?"
                : " Are you certain about extending the deadline for this requirement to the specified date, or would you prefer to adjust the date?"}
            </div>
            {actionMode ? (
              <>
                <div className="w-full mb-24p">
                  <TextInput
                    className="mb-0"
                    label="Remarks"
                    name="remarks"
                    maxLength={500}
                    value={formValues.remarks}
                    onChange={(e) =>
                      setFormValues({
                        ...formValues,
                        remarks: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="w-full mb-24p">
                  <DateInput
                    name="Requested Date"
                    passDateToComponent={(date) => {
                      setFormValues({
                        ...formValues,
                        requestedDate: date,
                      });
                    }}
                    selectedDate={formValues.requestedDate}
                    classParent=""
                    dateFormat="dd/MM/yyyy"
                    minDate={new Date(selectedData?.end_date)}
                    disabled={false}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="w-full mb-24p">
                  <DateInput
                    name="Previous Date"
                    selectedDate={
                      selectedData?.end_date
                        ? new Date(selectedData?.end_date)
                        : ""
                    }
                    classParent=""
                    dateFormat="dd/MM/yyyy"
                    disabled={true}
                  />
                </div>
                <div className="w-full mb-24p">
                  <DateInput
                    name="Requested Date"
                    passDateToComponent={(date) => {
                      setFormValues({
                        ...formValues,
                        requestedDate: date,
                      });
                    }}
                    selectedDate={formValues.requestedDate}
                    classParent=""
                    dateFormat="dd/MM/yyyy"
                    minDate={new Date()}
                    disabled={false}
                    required={true}
                  />
                </div>
                <TextInput
                  className="mb-0"
                  label="Remarks"
                  name="remarks"
                  maxLength={500}
                  value={formValues.remarks}
                  onChange={(e) =>
                    setFormValues({
                      ...formValues,
                      remarks: e.target.value,
                    })
                  }
                  required={true}
                />
              </>
            )}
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
              onClickFunc={() => submitHandler(formValues)}
              className={
                actionMode
                  ? ""
                  : !(
                      formValues.requestedDate !== "" &&
                      formValues.remarks !== ""
                    ) && `${"disable"}`
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestExtensionPopup;
