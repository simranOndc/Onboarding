import moment from "moment";
import { useEffect } from "react";
import CloseIcon from "../../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../../common/submitBtn";
import { getStagingColor } from "../../../../../utils/common";

const ViewEnvAccessRequest = ({
  selectedTabId,
  viewSandboxRequest,
  selectEnvAccessData,
}) => {
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-black/60"
      onClick={() => viewSandboxRequest()}
    >
      <div
        className="max-w-[90%] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full md:max-w-[514px] lg:max-w-[980px]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack flex justify-between items-center w-full">
              View Whitelisting of Subscriber ID -{" "}
              {selectedTabId === 0 && " Sandbox"}
              {selectedTabId === 1 && "Staging"}
              {selectedTabId === 2 && "Interest Level"}
              <div
                className={getStagingColor(
                  `${selectEnvAccessData.status_text}`
                )}
              >
                {selectEnvAccessData.status_text}
              </div>
            </div>
            <div
              className="cursor-pointer ml-2 shrink-0"
              onClick={() => viewSandboxRequest()}
            >
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-4p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="border border-colorGreyLight">
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Name of Entity
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.organisation_name}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Role
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.role_name}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Domain
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.category_name}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Transaction Type
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.transaction_type}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Api
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.api_version}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Environment
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.stage_text}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Request Type
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.env_request_type_text}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Registery Domain
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.domain_types?.map((item, index) => {
                    return (
                      <span key={index}>
                        <br />
                        {item.label}
                      </span>
                    );
                  })}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Subscriber Id
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.subscriber_id}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Subscriber Url
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.subscriber_url}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  TSP
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.tsp_organisation_name}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Status
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.status_text}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Raised On
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.created_at}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Remark
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.remarks}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Updated On
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {moment(selectEnvAccessData?.updated_at).format("DD/MM/YYYY")}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Updated By
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData?.updated_by}
                </span>
              </div>
              <div className="border border-colorGreyLight border-x-0 border-t-0">
                <span className="text-colorDarkGrey text-sm w-2/6 py-1 px-12p inline-block align-middle">
                  Entity SPOC email Address
                </span>
                <span className="text-colorLightBlack text-sm w-4/6 py-1 px-12p inline-block align-middle break-all">
                  {selectEnvAccessData.organisation_spoc_email}
                </span>
              </div>
            </div>
          </div>
          <div className="p-24p pt-20p">
            <SubmitBtn
              name="Close"
              className="button-outline max-w-[466px] m-auto"
              onClickFunc={() => viewSandboxRequest()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewEnvAccessRequest;
