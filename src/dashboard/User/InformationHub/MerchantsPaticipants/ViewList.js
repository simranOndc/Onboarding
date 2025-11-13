import React from "react";
import SubmitBtn from "../../../../common/submitBtn";
import CloseIcon from "../../../../common/icons/CloseIcon";

const ViewList = ({
  title = "",
  setShowInfo,
  viewListData,
  descriptionClass = "",
}) => {
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setShowInfo(false);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-[#000000] bg-opacity-60">
      <div className="max-w-[90%] lg:max-w-[514px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">
              {title}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div
            className={`${descriptionClass} px-24p pt-4p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto`}
          >
            {viewListData?.map((data) => {
              return (
                <ul key={data.id} className="w-full list-disc ml-1">
                  <li className="py-2p">
                    {data?.parentName}
                    <ul className="mb-8p list-none">
                      {data?.childData?.map((item) => {
                        return (
                          <li
                            key={item.id}
                            className={`py-2p ${
                              data?.parentName ? "ml-[8px]" : "list-disc mb-8p"
                            }`}
                          >
                            {(data?.parentName ? "- " : "") + item.childName}
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                </ul>
              );
            })}
          </div>
          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full mx-[10px] md:w-1/2">
              <SubmitBtn
                type="button"
                name="Close"
                className="button-outline w-full"
                onClickFunc={handleClosePopup}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewList;
