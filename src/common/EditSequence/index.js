/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { validSeqNum } from "../../utils/common";
import TextInput from "../FormsFields/TextInput/TextInput";
import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";

const EditSequence = ({
  heading = "",
  closeHandler = () => {},
  submitHandler = () => {},
  dataSet = [],
  extraDataSet = [],
  keyName,
}) => {
  const [indexValues, setIndexValues] = useState([]); // State variables for managing form data and error handling

  // Function to handle closing of popup
  const handleClosePopup = () => {
    closeHandler();
  };

  // Function to handle form submission
  useEffect(() => {
    if (dataSet.length) {
      let tempData = [];
      dataSet.forEach((item) => {
        tempData.push({ value: "", error: null });
      });
      setIndexValues(tempData);
    }
  }, []);

  // Function to handle user input for sequence number
  const changeHandler = (value, index) => {
    const tempData = [...indexValues];
    if (value <= tempData.length || value == "") {
      tempData[index].value = value;
      tempData[index].error = "";
    }
    setIndexValues(tempData);
  };

  // Function to handle blur event for sequence number
  const blurHandler = (index) => {
    const tempData = [...indexValues];
    const finalArray = [];
    tempData.forEach((mainItem, mainIndex) => {
      let checkCopy = tempData.filter((item) => {
        if (item.value == mainItem.value) {
          return item;
        }
      });
      if (checkCopy.length >= 2) {
        tempData[mainIndex].error =
          tempData[mainIndex].value == ""
            ? null
            : "Please Enter a Valid Number";
        setIndexValues(tempData);
      } else {
        finalArray.push({
          value: mainItem.value,
          error: mainItem.value == "" ? null : "",
        });
      }
    });
    if (finalArray.length == tempData.length) {
      setIndexValues(finalArray);
    }
  };

  // Function to handle form submission
  const submitBtn = () => {
    const blankArr = [];
    const blankArrTwo = [];
    indexValues.forEach((index, key) => {
      blankArr[index?.value - 1] = dataSet[key];
      blankArrTwo[index?.value - 1] = extraDataSet[key];
    });
    submitHandler(blankArr, blankArrTwo);
  };

  useEffect(() => {
    // Add class to body to prevent scrolling
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  const checkDisable = () => {
    // Function to check if submit button should be disabled
    let showError = true;
    const errorData = [];
    indexValues.forEach((data) => {
      errorData.push(data?.error);
    });
    if (
      errorData.includes(null) ||
      errorData.includes("Please Enter a Valid Number")
    ) {
      showError = true;
    } else {
      showError = false;
    }
    return showError;
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {heading}
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-12p pb-4p relative overflow-y-auto flex-auto">
            {dataSet?.map((item, key) => (
              <div key={key} className="sm:grid sm:grid-cols-2 gap-x-12p">
                <TextInput
                  className=""
                  label="ID"
                  name="id"
                  disable={true}
                  value={item[keyName]}
                />
                <TextInput
                  className=""
                  label="Sequence Number"
                  name="number"
                  validationType="number"
                  value={indexValues[key]?.value}
                  onKeyDown={(evt) => validSeqNum(evt)}
                  onChange={(e) => changeHandler(e.target.value, key)}
                  errorMessage={indexValues[key]?.error}
                  required={true}
                  onBlur={() => blurHandler(key)}
                  showError={indexValues[key]?.error}
                />
              </div>
            ))}
          </div>

          <div className="p-24p pt-20p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              className={checkDisable() && "disable"}
              type="submit"
              name="Save"
              onClickFunc={submitBtn}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditSequence;
