import React, { useState } from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";

const SuspendPopup = ({ handleClosePopup, saveHandler, type = "" }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <div className="fixed top-0 left-0 w-full h-full outline-0 z-[13] bg-black/60 flex items-center flex-wrap overflow-y-auto">
      <div className="max-w-[90%] sm:max-w-[514px] my-1 mx-auto flex items-center w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {type ? "Suspend" : "Suspend NP"}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative text-center">
            <p className="mb-24p">
              {type
                ? "Are you sure you want to suspend this config?"
                : "Are you sure you want to suspend this?"}
            </p>

            <DateInput
              name="Suspended Till"
              passDateToComponent={(date) => setSelectedDate(date)}
              selectedDate={selectedDate}
              classParent="max-w-[240px] m-auto"
              dateFormat="dd/MM/yyyy"
              minDate={new Date()}
              disabled={false}
              required={true}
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
              type="button"
              name="Yes"
              onClickFunc={() => saveHandler(selectedDate)}
              className=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuspendPopup;
