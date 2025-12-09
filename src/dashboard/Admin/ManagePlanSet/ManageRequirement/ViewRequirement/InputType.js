import {
  BETA_PROD_NO_DATA_STATUS,
  CATALOGUE_REJECT,
  CATALOGUE_SCORE,
  CORE_LOG_VERIFICATION,
  IGM_LOG_VERIFICATION,
  PRAMAAN,
  PRE_PROD_NO_DATA,
  PRE_PROD_NO_DATA_STATUS,
  PRE_PROD_REGISTRY,
  PRE_PROD_SUBS_ID,
  PROD_NO_DATA,
  PROD_REGISTRY,
  PROD_SUBS_ID,
  RSF_LOG_VERIFICATION,
  STAG_REGISTRY,
  STAG_SUBS_ID,
} from "../constant";

const InputType = ({ lists }) => {
  return (
    <>
      {lists.map((list) => {
        let type = "";
        switch (list.response_type) {
          case 0:
            type = "Text";
            break;
          case 1:
            type = "Dropdown";
            break;
          case 2:
            type = "Checkbox";
            break;
          case 3:
            type = "Radio";
            break;
          case 4:
            type = "Textarea";
            break;
          case 5:
            type = "Upload";
            break;
          case 6:
            type = "Date";
            break;
          case 7:
            type = "DateTime";
            break;
          case 8:
            type = STAG_SUBS_ID;
            break;
          case 9:
            type = PRE_PROD_SUBS_ID;
            break;
          case 10:
            type = PROD_SUBS_ID;
            break;
          case 11:
            type = STAG_REGISTRY;
            break;
          case 12:
            type = PRE_PROD_REGISTRY;
            break;
          case 13:
            type = PROD_REGISTRY;
            break;
          case 14:
            type = PRE_PROD_NO_DATA;
            break;
          case 15:
            type = PROD_NO_DATA;
            break;
          case 16:
            type = PRE_PROD_NO_DATA_STATUS;
            break;
          case 17:
            type = BETA_PROD_NO_DATA_STATUS;
            break;
          case 18:
            type = PRAMAAN;
            break;
          case 19:
            type = CORE_LOG_VERIFICATION;
            break;
          case 20:
            type = IGM_LOG_VERIFICATION;
            break;
          case 21:
            type = RSF_LOG_VERIFICATION;
            break;
          case 22:
            type = CATALOGUE_REJECT;
            break;
          case 23:
            type = CATALOGUE_SCORE;
            break;
        }
        return (
          <div key={list?.obligation_response_id}>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                {type}
              </div>
              <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {list?.possible_options?.options?.toString() || "--"}
              </div>
            </div>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                Add to Profile
              </div>
              <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {list?.is_add_to_profile == 1 ? "Yes" : "No"}
              </div>
            </div>
            <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
              <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                Editable in Profile
              </div>
              <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                {list?.is_editable == 1 ? "Yes" : "No"}
              </div>
            </div>
            {type === "Upload" && (
              <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                <div className="text-colorDarkGrey text-sm font-normal basis-[130px] lg:basis-[310px] min-w-[130px] lg:min-w-[310px] leading-[27px]">
                  Is Declaration
                </div>
                <div className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                  {list?.is_declare == 1 ? "Yes" : "No"}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
};

export default InputType;
