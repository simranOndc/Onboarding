import { useEffect, useState } from "react";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import DeleteIconOutline from "../../../common/icons/DeleteIconOutline";
import PlusIcon from "../../../common/icons/PlusIcon";
import { apiCallPost } from "../../../utils/api";
import { INDIAN_COUNTRY_CODE } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { tailwindClass } from "./tailwindClasses";

const AreaOfOperation = ({
  enableButtons,
  submitStatus,
  editForm,
  countriesOptions = [],
  InitialOperationObj,
  operationData,
  setOperationData,
  getCities,
  setDisableButton,
}) => {
  const disable = submitStatus ? (editForm ? false : true) : false;
  const [stateOptions, setStateOptions] = useState([]);

  useEffect(() => {
    getStateList(INDIAN_COUNTRY_CODE);
  }, []);

  const addRow = () => {
    const _operationData = [...operationData];
    _operationData.push({ ...InitialOperationObj });
    setOperationData(_operationData);
  };
  const removeRow = (index) => {
    const _operationData = [...operationData];
    _operationData.splice(index, 1);
    setOperationData(_operationData);
    setDisableButton(false);
  };

  const handleChange = async (e, index, name) => {
    const value = e.target
      ? name == "all_states_cities"
        ? e.target.checked
          ? 1
          : 0
        : e.target.value
      : e;
    const _operationData = [...operationData];
    if (name === "all_states_cities") {
      _operationData[index].operation_states = "";
      _operationData[index].operation_cities = "";
    }
    if (name === "operation_country") {
      _operationData[index].operation_states = "";
      _operationData[index].operation_cities = "";
    }
    if (name === "operation_states") {
      _operationData[index].cityOptions = [];
      if (typeof value === "object") {
        const cityList = await getCities((value || []).map((a) => a.value));
        _operationData[index].cityOptions = cityList;
        _operationData[index].operation_cities = "";
      }
    }
    _operationData[index][name] = value;
    setOperationData(_operationData);
    setDisableButton(false);
  };

  const getStateList = async (id) => {
    const operationState = await apiCallPost(
      URLS.POST_STATE_LISTING,
      { countryId: id },
      true
    );
    const operationStateData = operationState.data.data || [];
    setStateOptions(operationStateData);
  };
  return (
    <>
      {operationData?.map((data, index) => {
        return (
          <div key={index}>
            <div
              className={`flex justify-between text-sm text-colorGrey ${tailwindClass.basicInfoForm_heading}`}
            >
              <span>Area of Operation {index !== 0 ? index + 1 : ""}</span>
              {index === 0 && operationData.length < 10 ? (
                <span
                  onClick={() => addRow()}
                  className={`cursor-pointer flex items-center text-xs font-bold text-colorDarkBlue ${
                    !enableButtons && "disable"
                  }`}
                >
                  <PlusIcon color="#00AEEF" className="shrink-0 mr-4p" />
                  Add Another Area
                </span>
              ) : (
                ""
              )}

              {index !== 0 && (
                <span
                  onClick={() => removeRow(index)}
                  className={`cursor-pointer ml-8p ${
                    !enableButtons && "disable"
                  }`}
                >
                  <DeleteIconOutline color="#E12E2E" width="20" height="20" />
                </span>
              )}
            </div>
            <div
              key={index}
              className={` grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
            >
              <div className="flex flex-col">
                <div className="relative">
                  <DropdownInput
                    title={"Country"}
                    value={data.operation_country}
                    onChange={(e) =>
                      handleChange(e, index, "operation_country")
                    }
                    options={countriesOptions}
                    className={`${disable && "disable"} !mb-5p`}
                    placeholder={" "}
                    validateSelf={false}
                    required={false}
                    label={"Country"}
                    isMulti={false}
                    chips={false}
                  />
                </div>
                <div className="mb-20p">
                  <CheckboxInput
                    className={`flex  ${
                      (disable || !data.operation_country?.value) && "disable"
                    }`}
                    name={"all_states_cities" + index}
                    value={"all-state-" + index}
                    label={"All States/Cities"}
                    onChange={(e) => {
                      console.log("Click", index);
                      handleChange(e, index, "all_states_cities");
                    }}
                    checked={data?.all_states_cities}
                  />
                </div>
              </div>
              {data.operation_country?.value === INDIAN_COUNTRY_CODE ||
              !data.operation_country?.value ? (
                <div className="relative">
                  <DropdownInput
                    title={"Area of Operations (State)"}
                    value={data.operation_states}
                    onChange={(e) => handleChange(e, index, "operation_states")}
                    options={
                      data.operation_country?.value === INDIAN_COUNTRY_CODE
                        ? stateOptions
                        : []
                    }
                    className={`${
                      disable || (data.all_states_cities && "disable")
                    }`}
                    placeholder={" "}
                    validateSelf={false}
                    required={false}
                    label={"Area of Operations (State)"}
                    isMulti={true}
                    chips={true}
                  />
                </div>
              ) : (
                <TextInput
                  label={"Area of Operations (State)"}
                  name={"operation_states"}
                  validationType={""}
                  value={data.operation_states}
                  onChange={(e) => {
                    handleChange(e, index, "operation_states");
                  }}
                  required={false}
                  disable={disable || data.all_states_cities}
                  maxLength={100}
                />
              )}
              {data.operation_country?.value === INDIAN_COUNTRY_CODE ||
              !data.operation_country?.value ? (
                <div className="relative">
                  <DropdownInput
                    title={"Area of Operations (City)"}
                    value={data.operation_cities}
                    onChange={(e) => handleChange(e, index, "operation_cities")}
                    options={data.cityOptions}
                    className={`${
                      disable || (data.all_states_cities && "disable")
                    }`}
                    placeholder={" "}
                    validateSelf={false}
                    required={false}
                    label={"Area of Operations (City)"}
                    isMulti={true}
                    chips={true}
                  />
                </div>
              ) : (
                <TextInput
                  label={"Area of Operations (City)"}
                  name={"operation_cities"}
                  validationType={""}
                  value={data.operation_cities}
                  onChange={(e) => {
                    handleChange(e, index, "operation_cities");
                  }}
                  required={false}
                  disable={disable || data.all_states_cities}
                  maxLength={100}
                />
              )}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default AreaOfOperation;
