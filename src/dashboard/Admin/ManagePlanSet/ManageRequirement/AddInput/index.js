import { useEffect, useState } from "react";
import CheckboxInput from "../../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput/index";
import RadioboxInput from "../../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import { ToastMessages } from "../../../../../common/ToastMessages";
import DeleteIcon from "../../../../../common/icons/DeleteIcon";
import { SUBSCRIBER_ID } from "../../../../../utils/common";
const AddInput = ({
  responseType,
  inputType,
  deleteInputField,
  selectTypeChangeHandler,
  getInputType,
  selectInputType,
  inputTypeHasError,
  setControlType,
  controlType,
}) => {
  const [error, setError] = useState([]);

  const openUnMapPopup = (index, item) => {
    ToastMessages(
      `Are you sure you want to delete  this InputType?`,
      "",
      "Unmap"
    ).then((status) => {
      if (status === true) {
        inputType?.forEach((element) => {
          if (SUBSCRIBER_ID.includes(element.input))
            setControlType(element.input);
        });
        deleteInputField(index, item);
      }
    });
  };
  useEffect(() => {
    if (inputTypeHasError && inputTypeHasError.length != 0) {
      setError(inputTypeHasError);
    }
  }, [inputTypeHasError]);
  return (
    <>
      {inputType &&
        inputType.map((item, index) => {
          return (
            <div
              className="p-1 md:pr-24p pt-24p bg-[#FAFAFA] mb-12p relative"
              key={"inputType" + index}
            >
              <div className="lg:flex lg:items-start md:gap-x-1">
                <div className="w-full lg:w-1/3">
                  <DropdownInput
                    title="Select Type"
                    name="Select_Type"
                    placeholder="Select Type"
                    required
                    validateSelf
                    errorMessage="Please select valid type"
                    value={
                      item?.input
                        ? responseType?.find((el) => el.label == item.input)
                        : {}
                    }
                    options={responseType}
                    className=""
                    onChange={(selectedOption) => {
                      ToastMessages(
                        "This will impact the existing responses already captured for the previous input type. Do you want to proceed?",
                        "",
                        "Confirm"
                      ).then((status) => {
                        if (status === true) {
                          setControlType(selectedOption?.label);
                          selectTypeChangeHandler(
                            selectedOption?.label,
                            index,
                            "input"
                          );
                        }
                      });
                    }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-1 w-full lg:w-2/3 mb-24p lg:my-10p">
                  <CheckboxInput
                    className="flex text-base text-colorDarkGrey font-bold"
                    name={`AddToProfile${index}`}
                    label="Add to Profile"
                    checked={item?.AddToProfile == 1 ? true : false}
                    value={item?.AddToProfile}
                    onChange={(e) =>
                      selectTypeChangeHandler(
                        e.target.checked === true ? 1 : 0,
                        index,
                        "AddToProfile"
                      )
                    }
                  />
                  {item?.input === "Upload" && (
                    <CheckboxInput
                      className="flex text-base text-colorDarkGrey font-bold"
                      name={`isDeclare${index}`}
                      label="Is Declaration"
                      checked={item?.isDeclare == 1 ? true : false}
                      value={item?.isDeclare}
                      onChange={(e) =>
                        selectTypeChangeHandler(
                          e.target.checked === true ? 1 : 0,
                          index,
                          "isDeclare"
                        )
                      }
                    />
                  )}

                  <div
                    className={`flex items-center gap-x-1 ${
                      item?.AddToProfile == 1 ? "" : "disable"
                    }`}
                  >
                    <div className="font-bold text-colorDarkGrey">
                      Editable in Profile:
                    </div>
                    <div className="flex gap-12p">
                      <RadioboxInput
                        name={`Editable${index}`}
                        value="1"
                        label="Yes"
                        id={`EditableYes${index}`}
                        checked={item?.isEditable == "1" ? true : false}
                        onChange={(e) =>
                          item?.AddToProfile == 1 &&
                          selectTypeChangeHandler(
                            e.target.value,
                            index,
                            "isEditable"
                          )
                        }
                      />
                      <RadioboxInput
                        name={`Editable${index}`}
                        value="0"
                        label="No"
                        id={`EditableNo${index}`}
                        checked={item?.isEditable == "0" ? true : false}
                        onChange={(e) =>
                          selectTypeChangeHandler(
                            e.target.value,
                            index,
                            "isEditable"
                          )
                        }
                      />
                    </div>
                  </div>
                </div>
                <div
                  className={`cursor-pointer absolute top-0 right-0 z-[1] flex items-center justify-center w-24p h-24p ${
                    inputType?.length <= 1 && "disable"
                  }`}
                  onClick={() => {
                    openUnMapPopup(index, item);
                  }}
                >
                  <DeleteIcon color="#E12E2E" width="16" height="16" />
                </div>
              </div>
              <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p items-start">
                {item?.input != "" &&
                  selectInputType &&
                  getInputType(item, index)}
              </div>
              {error &&
                error.length != 0 &&
                error[index] == true &&
                !SUBSCRIBER_ID.includes(controlType) && (
                  <p className="text-errorColor ondc-error-msg">
                    Please select valid input Type
                  </p>
                )}
            </div>
          );
        })}
    </>
  );
};

export default AddInput;
