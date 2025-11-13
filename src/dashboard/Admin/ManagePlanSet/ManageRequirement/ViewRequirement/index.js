import React from "react";
import moment from "moment";
import CloseIcon from "../../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../../common/submitBtn";
import InputType from "./InputType";

const ViewRequirement = ({ formData, handelViewRequirement }) => {
  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-10p border-b border-solid border-colorGrey/[0.12] mx-24p mb-12p">
            <div className="font-bold text-base lg:text-xl text-colorLightBlack">
              View Requirement
            </div>
            <div
              className="ml-3 cursor-pointer"
              onClick={() => handelViewRequirement()}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-12p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="border border-colorGreyLight rounded-lg">
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Req.ID
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.obligation_id}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Req.Title
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.title}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Tooltip
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.tooltip !== null && formData?.tooltip !== "" ? (
                    <div
                      className="list-style"
                      dangerouslySetInnerHTML={{
                        __html: formData?.tooltip,
                      }}
                    />
                  ) : (
                    "--"
                  )}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Type
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.moduleText}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Resource Link
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.resource?.length >= 1
                    ? formData?.resource?.map((item) => {
                        return (
                          <a
                            key={item?.resource_id}
                            href={item?.resources?.full_url}
                            target="blank"
                          >
                            <p>{item?.resources?.label}</p>
                          </a>
                        );
                      })
                    : "--"}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Remarks
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.remarks || "--"}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Demo Type
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.is_demo_type == 1 ? "Yes" : "No"}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Vertical Type
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.vertical_type_text}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Stage
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.stage_text}
                </div>
              </div>

              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Do you want this requirement to be Auto-verified?
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.isAutoVerifiedText || "--"}
                </div>
              </div>

              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Add to info Hub
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.addToInfohubText || "--"}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Seq.No
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.list_sequence_number || "--"}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Tags
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.tags?.toString() || "--"}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Dependency On
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  <ul>
                    {formData?.dependentObligation.length > 0
                      ? formData?.dependentObligation.map((obligation) => (
                          <li key={obligation.obligation_id}>
                            {obligation?.obligation_id} - {obligation?.title}
                          </li>
                        ))
                      : "--"}
                  </ul>
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Status
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.status == 1 ? "Active" : "InActive"}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Updated On
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData?.updated_at === null
                    ? "--"
                    : moment(formData?.updated_at).format("DD/MM/YYYY")}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Updated By
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {formData["updatedBy.first_name"]}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Created On
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {moment(formData?.created_at).format("DD/MM/YYYY")}
                </div>
              </div>
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className=" font-bold text-colorGrey radio-title-req mb-4p">
                  Input Type
                </div>
              </div>

              <InputType lists={formData?.response_list} />
            </div>
          </div>

          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full md:w-1/2">
              <SubmitBtn
                type="button"
                name="Close"
                className="button-outline"
                onClickFunc={() => {
                  handelViewRequirement();
                  document.body.classList.remove("overflow-hidden");
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewRequirement;
