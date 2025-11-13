import moment from "moment/moment";
import React from "react";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";

const ViewWebinarPopup = ({
  selectedRow,
  setSelectedRow = () => {},
  setViewMore = () => {},
}) => {
  const handleClosePopup = () => {
    setSelectedRow({});
    document.body.classList.remove("overflow-hidden");
    setViewMore(false);
  };
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-[20px]">
            <div className="font-bold text-xl text-colorLightBlack">
              View Webinar
            </div>
            <div
              className="ml-1 md:ml-3 cursor-pointer shrink-0"
              onClick={handleClosePopup}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative overflow-y-auto flex-auto ">
            <div className="border border-colorGreyLight border-x-0 border-t-0">
              <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                Title
              </span>
              <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                {selectedRow?.title}
              </span>
            </div>
            <div className="flex flex-start border border-colorGreyLight border-x-0 border-t-0">
              <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                Description
              </span>
              <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                {selectedRow?.description}
              </span>
            </div>

            <div className="border border-colorGreyLight border-x-0 border-t-0">
              <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                Type
              </span>
              <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                {selectedRow.type}
              </span>
            </div>
            <div className="border border-colorGreyLight border-x-0 border-t-0">
              <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                Mode of Webinaar
              </span>
              <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                {selectedRow?.modeOfWebinar}
              </span>
            </div>
            <div className="border border-colorGreyLight border-x-0 border-t-0">
              <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                Date
              </span>
              <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                {moment(selectedRow.type?.date).format("DD/MM/YYYY")}
              </span>
            </div>
            <div className="border border-colorGreyLight border-x-0 border-t-0">
              <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                Start time
              </span>
              <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                {selectedRow?.start_time}
              </span>
            </div>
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

export default ViewWebinarPopup;
