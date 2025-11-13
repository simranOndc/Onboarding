import React from "react";
import ExternalLinkIcon from "../../../../common/icons/ExternalLinkIcon";

const OffersViewModal = ({
  viewData,
  setShowViewPopup,
  setViewDocList,
  setResourceData,
}) => {
  const ViewDocHandel = (docData) => {
    setShowViewPopup(false);
    setViewDocList(true);
    setResourceData(docData);
  };

  return (
    <div className="border border-colorGreyLight rounded-lg">
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Offer ID
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.offerId}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Role
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.role}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Domain
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.category}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Transaction Type
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.transactionTypes}
        </span>
      </div>

      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Offer Name
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.offerName}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Status
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.status_text}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Applicable To
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.applicableto}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Offer Type
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.offerType}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Name
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.name}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Email ID
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.email}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Eligibility Terms & Conditions
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.eligibilityCondition?.length ? (
            <span
              className=" cursor-pointer"
              onClick={() => {
                ViewDocHandel(viewData?.eligibilityCondition);
              }}
            >
              <ExternalLinkIcon />
            </span>
          ) : (
            "-"
          )}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Offer Details
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.otherCondition?.length ? (
            <span
              className=" cursor-pointer"
              onClick={() => {
                ViewDocHandel(viewData?.otherCondition);
              }}
            >
              <ExternalLinkIcon />
            </span>
          ) : (
            "-"
          )}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          Start Date
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.startDate}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[215px] lg:min-w-[215px] leading-[27px] pr-10p">
          End Date
        </label>
        <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
          {viewData?.endDate}
        </span>
      </div>
    </div>
  );
};

export default OffersViewModal;
