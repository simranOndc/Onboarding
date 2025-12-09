import { useState } from "react";
import RadioboxInput from "../FormsFields/RadioboxInput/RadioboxInput";
import SubmitBtn from "../submitBtn";
import { tailwindClasses } from "./tailwindClasses";

const ContryListingModal = ({
  data = [],
  selectedValue = null,
  className = "",
  setOrgDetails = () => {},
  closeModal = () => {},
}) => {
  const { getStartedBtn } = tailwindClasses;
  const [selectedItem, setSelectedItem] = useState(selectedValue);

  const handleSelectionChange = (item) => {
    setSelectedItem(item);
  };

  return (
    <div
      className={`absolute z-[99] bg-[#fff] rounded-[6px] -translate-x-1/2 md:translate-x-0 w-[320px]  border border-gray-300 p-[12px] pb-[0] ${className}`}
    >
      <div className="listing-container max-h-[242px] overflow-y-auto">
        {data.length > 0 ? (
          <div className="">
            {data.map((item, index) => (
              <div key={index} className="flex items-center py-[4px]">
                <RadioboxInput
                  name={item?.shortname + item?.value}
                  id={item?.shortname + item?.value}
                  value={item?.value || ""}
                  label={item?.label}
                  className=""
                  checked={selectedItem?.value === item?.value}
                  onChange={() => handleSelectionChange(item)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>No items available to display</p>
          </div>
        )}
      </div>

      {/* Add Select button at the bottom */}
      <div className="bg-white flex justify-center items-center gap-2 sticky bottom-0 left-0 right-0 p-[12px] border-t border-[#0000000f] z-10 mt-[8px] mx-[-12px]">
        <SubmitBtn
          name="Select"
          className={`${getStartedBtn} !w-[109px] !max-w-[100%] ${
            !selectedItem && "disable"
          }`}
          onClickFunc={() => {
            setOrgDetails((prevDetails) => ({
              ...prevDetails,
              country_id: selectedItem,
              state_id: null,
            }));
            closeModal();
          }}
          type="button"
          disabled={!selectedItem}
        />
      </div>
    </div>
  );
};

export default ContryListingModal;
