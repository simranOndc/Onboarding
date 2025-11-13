import moment from "moment";
import React, { useEffect } from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn";

const RemarkPopup = ({ setChildToParentValue, selectedData, innerIndex }) => {
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  useEffect(() => {}, [selectedData]);

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              View Remarks History
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative overflow-y-auto flex-auto">
            {selectedData?.obligations[innerIndex]?.remarks
              ? selectedData?.obligations[innerIndex]?.remarks.map(
                  (item, key) =>
                    item.remark ? (
                      <div
                        className="p-10p bg-colorGreyLight/[.4] py-12p px-1 rounded-[8px] my-6p"
                        key={key}
                      >
                        <div className="flex justify-between gap-1 mb-4p text-sm text-colorLightBlack">
                          <div className="font-bold">{item.created_by}</div>
                          {/* 24 hr. time format */}
                          <div className="font-normal">
                            {moment(item?.created_at).format(
                              "DD/MM/YYYY HH:mm"
                            )}
                          </div>
                        </div>
                        <div className="text-sm font-normal text-colorDarkGrey">
                          {item.remark}
                        </div>
                      </div>
                    ) : null
                )
              : null}
          </div>
          <div className="p-24p pt-20p">
            <div className="w-full max-[50%] max-auto">
              <SubmitBtn
                type="button"
                name="Close"
                className="button-outline "
                onClickFunc={handleClosePopup}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RemarkPopup;
