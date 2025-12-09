import { Silder } from "../../dashboard/CommonDashboard/Issues/styled";
import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
import DropdownInput from "../FormsFields/DropdownInput";

const TSPDetails = ({
  isEdit,
  nbblData,
  tspBuyers,
  setNBBLData = () => {},
}) => {
  const { form_heading, form_wrp, form_col } = tailwindClass;

  const handleChange = (name, value) => {
    const _value = name === "tsp_np_id" ? value?.value : value;
    setNBBLData((prevState) => ({
      ...prevState,
      [name]: _value,
      ...(name === "is_tsp" ? { tsp_np_id: "" } : {}),
    }));
  };

  return (
    <section>
      <div className={form_heading}>
        <div className="flex tiem-center gap-x-[24px]">
          <div>
            <span className="pr-[8px]">5.</span>Are you using a TSP{" "}
          </div>
          <Silder className={`${isEdit ? "" : "disable pointer-events-none"}`}>
            <span className="inline-flex rounded-[50%]"></span>
            <label className="switch">
              <input
                name="is_tsp"
                type="checkbox"
                checked={nbblData?.is_tsp}
                disabled={!isEdit}
                onChange={() => {
                  handleChange("is_tsp", !nbblData?.is_tsp);
                }}
              />
              <span className="slider round"></span>
            </label>
          </Silder>
        </div>
      </div>
      <div className={form_wrp}>
        <div className={form_col}>
          <DropdownInput
            title="TSP Name"
            name="tsp_np_id"
            placeholder="TSP Name"
            options={tspBuyers}
            isDisabled={!nbblData?.is_tsp || !isEdit}
            value={
              tspBuyers.find(
                (option) => option?.value == nbblData?.tsp_np_id
              ) || null
            }
            onChange={(selectedOption) =>
              handleChange("tsp_np_id", selectedOption)
            }
            required={nbblData?.is_tsp}
            validateSelf={nbblData?.is_tsp}
            errorMessage="Please add the Technology Service Provider (TSP) from the 'Integration' menu and then proceed with selection "
          />
        </div>
      </div>
    </section>
  );
};
export default TSPDetails;
