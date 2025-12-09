import { useEffect } from "react";
import { addClassInBody } from "../../../utils/common";
import RadioboxInput from "../../FormsFields/RadioboxInput/RadioboxInput";
import DocIcon from "../../icons/DocIcon";

const Domain = ({
  handleVoiceOverModal,
  domain,
  i,
  selectedDomainModal,
  setModalData,
  selectedCategory,
  modalData,
}) => {
  const onChangeHandler = (e) => {
    setModalData(e);
  };

  const val = domain.name + domain.grandparent_category_master_id;

  useEffect(() => {
    addClassInBody(modalData, "voice-modal", "no-modal");
  }, [modalData]);

  return (
    <div
      className={`border border-1 border-[#E5E7EB] rounded-[6px] ${
        i % 2 === 0 ? "md:mr-[12px]" : "mr-[0]"
      } md:flex-[0_0_calc(50%-12px)] md:max-w-[calc(50%-12px)]  p-[17px] mb-[12px] ${
        selectedDomainModal?.grandparent_category_master_id ===
        domain.grandparent_category_master_id
          ? "seletected bg-[#F3F4F6]"
          : "bg-white"
      }`}
    >
      <div className="flex justify-between mb-[4px]">
        <RadioboxInput
          name={domain.name + i}
          value={val}
          label={domain.name}
          id={val}
          checked={
            selectedDomainModal?.grandparent_category_master_id ===
            domain.grandparent_category_master_id
          }
          onChange={() => {
            onChangeHandler(domain);
          }}
        />
        <div
          onClick={() => handleVoiceOverModal(domain)}
          className={`${
            !domain.learn_more_content && "disable"
          } text-[#00AEEF] text-[14px] font-bold cursor-pointer`}
        >
          <DocIcon /> Learn more
        </div>
      </div>
      <p className="text-[#6B7280] text-[12px] pl-[28px]">
        {domain?.description}
      </p>
      {selectedDomainModal?.grandparent_category_master_id ===
        domain.grandparent_category_master_id &&
      selectedCategory?.category_id ? (
        <div className="flex items-center flex-wrap">
          <div className="rounded-[4px] inline-flex text-[#082338] text-[14px] px-[8px] py-[4px] border border-1 border-[#00AEEF] bg-[#d9eff7] mt-[8px] px-[8px] py-[4px] ml-[28px] font-semibold gap-4">
            {selectedCategory?.name}
          </div>
          {selectedDomainModal?.categories?.length > 0 ? (
            <div
              onClick={() => {
                onChangeHandler(domain);
              }}
              className="mt-[8px] text-[#00AEEF] underline  ml-[8px] cursor-pointer font-semibold"
            >
              Change
            </div>
          ) : (
            ""
          )}
        </div>
      ) : (
        ""
      )}
    </div>
  );
};
export default Domain;
