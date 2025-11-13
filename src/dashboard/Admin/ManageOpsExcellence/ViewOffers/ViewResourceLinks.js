import React from "react";
import { Link } from "react-router-dom";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn";

const ViewResourceLinks = ({
  setChildToParentValue,
  selectedUser,
  resetAnnouncement,
}) => {
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    resetAnnouncement();
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Resource Link
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative">
            <ul>
              {selectedUser?.resource_links?.map((items, index) => {
                return (
                  <li
                    className="border-b-[1px] border-solid border-colorGreyLight py-1"
                    key={index}
                  >
                    <div>
                      <label className="font-bold">Resource Name: </label>
                      <span>{items?.resources?.label}</span>
                    </div>
                    <div className="flex flex-wrap">
                      <label className="font-bold">
                        Resource Url:{" "}
                      </label>
                      <Link
                        className="cursor-pointer break-all basis-3/4"
                        target="_blank"
                        to={items?.resources?.full_url}
                      >
                        {items?.resources?.full_url}
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full md:w-1/2">
              <SubmitBtn
                type="button"
                name="Close"
                onClickFunc={() => handleClosePopup()}
                className="button-outline"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewResourceLinks;
