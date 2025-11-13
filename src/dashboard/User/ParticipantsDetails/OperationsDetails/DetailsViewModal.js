import React from "react";
import GetStreakColor from "../../../../common/StreakColor";

const DetailsViewModal = ({ viewData }) => {
  const attempt_to_confirm_no = viewData?.attempt_to_confirm?.split("-");
  const attempt_to_confirm_color = attempt_to_confirm_no?.[1]?.trim();
  const fill_rate_no = viewData?.fill_rate?.split("-");
  const fill_rate_color = fill_rate_no?.[1]?.trim();
  const tat_no = viewData?.tat?.split("-");
  const tat_color = tat_no?.[1]?.trim();

  return (
    <div className="border border-colorGreyLight rounded-[8px]">
      <div className="bg-colorGreyLight flex border border-colorGreyLight border-t-0 border-x-0 p-12p rounded-tl-[8px] rounded-tr-[8px]">
        <label className="text-colorLightBlack text-xs font-bold basis-1/2 lg:basis-2/3 leading-[24px] pr-10p">
          Date Range
        </label>
        <span className="text-colorLightBlack text-xs font-bold leading-[24px] basis-1/2 lg:basis-1/3 text-right md:text-left">
          {viewData?.date_range}
        </span>
      </div>
      <div className="bg-bgDarkBlue/10 flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-xs font-bold basis-1/2 lg:basis-2/3 leading-[24px] pr-10p">
          Labels
        </label>
        <span className="text-colorDarkGrey text-xs font-bold leading-[24px] basis-1/2 lg:basis-1/3 text-right md:text-left">
          Details
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-2/3 leading-[24px] pr-10p">
          Attempt to Confirm
        </label>
        <span className="text-colorLightBlack text-xs font-bold leading-[24px] basis-1/2 lg:basis-1/3 flex flex-wrap justify-end md:justify-start">
          {GetStreakColor(
            attempt_to_confirm_color,
            true,
            attempt_to_confirm_no?.[0]
          )}
        </span>
      </div>
      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-2/3 leading-[24px] pr-10p">
          Fill Rate
        </label>
        <span className="text-colorLightBlack text-xs font-bold leading-[24px] basis-1/2 lg:basis-1/3 flex flex-wrap justify-end md:justify-start">
          {GetStreakColor(fill_rate_color, true, fill_rate_no?.[0])}
        </span>
      </div>

      <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p last:border-b-0">
        <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-2/3 leading-[24px] pr-10p">
          TAT
        </label>
        <span className="text-colorLightBlack text-xs font-bold leading-[24px] basis-1/2 lg:basis-1/3 flex flex-wrap justify-end md:justify-start">
          {GetStreakColor(tat_color, true, tat_no?.[0])}
        </span>
      </div>
    </div>
  );
};

export default DetailsViewModal;
