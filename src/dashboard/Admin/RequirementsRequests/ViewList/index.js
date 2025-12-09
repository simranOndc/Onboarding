import moment from "moment";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn";
import { tailwindClasses } from "./tailwindClasses";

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
  const {
    wrapper,
    titleClass,
    titleWrap,
    viewWrap,
    viewSubWrap,
    rowWrap,
    labelWrap,
    valueWrap,
  } = tailwindClasses;
  return (
    <div className={wrapper}>
      <div
        className={`max-w-[90%] ${
          isViewOpen ? "lg:max-w-[730px]" : "lg:max-w-[514px]"
        } my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full`}
      >
        <div className={titleClass}>
          <div className={titleWrap}>
            <div className="font-bold text-xl text-colorLightBlack">
              {title}
            </div>
            <div className="cursor-pointer" onClick={() => setClose()}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          {isViewOpen && (
            <div className={viewWrap}>
              <div className={viewSubWrap}>
                <div className="border border-colorGreyLight">
                  <div className={rowWrap}>
                    <span className={labelWrap}>Entity Name</span>
                    <span className={valueWrap}>
                      {selectedData?.organisation_name}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Role</span>
                    <span className={valueWrap}>{selectedData?.role_name}</span>
                  </div>

                  <div className={rowWrap}>
                    <span className={labelWrap}>Domain</span>
                    <span className={valueWrap}>
                      {selectedData?.category_name}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Transaction Type</span>
                    <span className={valueWrap}>
                      {selectedData?.transaction_type}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>API</span>
                    <span className={valueWrap}>
                      {selectedData?.api_version}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Environment</span>
                    <span className={valueWrap}>
                      {selectedData?.environment}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Request Type</span>
                    <span className={valueWrap}>
                      {selectedData?.env_request_type_text}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Registry Domain</span>
                    <span className={valueWrap}>
                      {selectedData?.domain_names}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Subscriber ID</span>
                    <span className={valueWrap}>
                      {selectedData?.subscriber_id}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Subscriber URL</span>
                    <span className={valueWrap}>
                      {selectedData?.subscriber_url}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>TSP</span>
                    <span className={valueWrap}>
                      {selectedData?.tsp_organisation_name}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Status</span>
                    <span className={valueWrap}>
                      {selectedData?.status_text}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Raised On</span>
                    <span className={valueWrap}>
                      {moment(selectedData?.created_at).format("DD/MM/YYYY")}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Remark</span>
                    <span className={valueWrap}>
                      {selectedData?.remarks || "--"}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Updated On</span>
                    <span className={valueWrap}>
                      {moment(selectedData?.updated_at).format("DD/MM/YYYY")}
                    </span>
                  </div>
                  <div className={rowWrap}>
                    <span className={labelWrap}>Updated By</span>
                    <span className={valueWrap}>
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
