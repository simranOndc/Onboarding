import React, { useEffect } from "react";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";
import moment from "moment";

const Remarks = ({ closePopup, innerSelectedItem = {} }) => {
  const remarkData = innerSelectedItem?.remarks;
  useEffect(() => {
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Remarks
            </div>
            <div
              className="ml-1 cursor-pointer shrink-0"
              onClick={() => closePopup()}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}

          {remarkData?.map((data, index) => {
            return (
              <div className="px-24p my-24p text-center" key={index}>
                <div className="font-bold text-colorGrey mb-4p flex justify-between gap-8p">
                  {data?.title}{" "}
                  <span className="font-normal">{moment(data?.date).format("DD/MM/YYYY")}</span>
                </div>
                <p className="text-colorGrey text-left">{data?.description}</p>
              </div>
            );
          })}
          <div className="p-24p pt-0 text-center m-auto">
            <SubmitBtn
              type="submit"
              name="Close"
              onClickFunc={() => closePopup()}
              className="button-outline min-w-[220px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Remarks;
