import moment from "moment";
import React from "react";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn";

const ViewList = (props) => {
  const {
    isViewOpen,
    setClose,
    selectedData,
    title,
    isRejected,
    isApprove,
    onSubmit,
    remark,
    setRemark,
  } = props;
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-[#000000] bg-opacity-60">
      <div
        className={`max-w-[90%] ${
          isViewOpen ? "lg:max-w-[730px]" : "lg:max-w-[514px]"
        } my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full`}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[12px] mx-24p mb-12p">
            <div className="font-bold text-xl text-colorLightBlack">
              {title}
            </div>
            <div className="cursor-pointer" onClick={() => setClose()}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          {isViewOpen && (
            <div className="px-24p pt-12p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
              <div className="overflow-y-hidden overflow-x-auto hide-scrollbar">
                <div className="border border-colorGreyLight">
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Entity Name
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.organisation_name}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Role
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.role_name}
                    </span>
                  </div>

                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Domain
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.category_name}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Transaction Type
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.transaction_type}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      API
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.api_version}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Environment
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.environment}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Registry Domain
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.domain_names}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Subscriber ID
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.subscriber_id}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Subscriber URL
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.subscriber_url}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      TSP
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.tsp_organisation_name}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Status
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.status_text}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Raised On
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {moment(selectedData?.created_at).format("DD/MM/YYYY")}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Remark
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.remarks || "--"}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Updated On
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {moment(selectedData?.updated_at).format("DD/MM/YYYY")}
                    </span>
                  </div>
                  <div className="border border-colorGreyLight border-x-0 border-t-0">
                    <label className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                      Updated By
                    </label>
                    <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                      {selectedData?.updated_by}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
          {(isRejected || isApprove) && (
            <div className="px-24p pt-12p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
              <div className="mb-[20px] flex justify-center">
                {`Are you sure you want to ${isRejected ? "Reject" : "Approve"}
                  this request?`}
              </div>
              <div className="relative">
                <TextInput
                  className={"mb-0"}
                  label="Remark"
                  name="remark"
                  validationType={isRejected ? "text" : ""}
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  errorMessage={isRejected ? "Please enter Remark" : ""}
                  required={isRejected}
                />
              </div>
            </div>
          )}
          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full md:w-1/2">
              <SubmitBtn
                type="button"
                name={`${isViewOpen ? "Close" : ""} ${
                  isRejected ? "Reject" : ""
                }
                  ${isApprove ? "Approve" : ""}`}
                className={
                  (isViewOpen && "button-outline") ||
                  (isRejected && !remark.trim() && "disable")
                }
                onClickFunc={isViewOpen ? () => setClose() : onSubmit}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewList;
