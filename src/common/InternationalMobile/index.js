import { useEffect, useState } from "react";
import { apiCallPost } from "../../utils/api";
import { INDIAN_MOBILE_CODE } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import DropdownInput from "../FormsFields/DropdownInput";
import TextInput from "../FormsFields/TextInput/TextInput";

const InternationalMobile = ({
  loginData,
  handleLogin,
  countryCode,
  setCountryCode,
  disabled = false,
  required = true,
}) => {
  const [countryDropDown, setCountryDropDown] = useState([]);
  const getCountryCode = async () => {
    const data = await apiCallPost(URLS.COUNTRY_CODE_META, {}, true);
    if (data.status === 200 && data?.data?.data) {
      const _temp = data?.data?.data?.countries;
      let metaData = [];
      _temp.map((item) => {
        metaData.push({
          label: `${item.country_code} ` + ` ${item.mobile_country_code}`,
          value: item.mobile_country_code,
        });
      });
      setCountryDropDown(metaData);
    }
  };

  const handleCodeChange = (val) => {
    setCountryCode(val);
  };

  useEffect(() => {
    getCountryCode();
  }, []);

  return (
    <div className="flex">
      <div className="relative w-[190px]">
        <DropdownInput
          title={"Code"}
          value={countryCode}
          name="countryCode"
          onChange={(val) => handleCodeChange(val)}
          options={countryDropDown}
          className="dropdown-h-36  w-full"
          placeholder={" "}
          validateSelf={false}
          required={false}
          label="Code"
          isDisabled={disabled}
        />
        <div className="absolute top-[10px] left-[8px] bg-[#fff] z-[99]">
          <span className="md:text-base text-colorDarkBlue font-bold text-xs">
            {countryCode?.label?.split(" ")[0]}
          </span>
          &nbsp;&nbsp;
          <span>
            {countryCode?.label?.split(" ")[1] ||
              countryCode?.label?.split(" ")[2]}
          </span>
        </div>
      </div>
      <TextInput
        type={"text"}
        label="Mobile Number "
        name="mobile"
        validationType={
          required
            ? countryCode?.value == INDIAN_MOBILE_CODE
              ? "mobile"
              : "internationMobile"
            : ""
        }
        value={loginData?.mobile}
        onChange={(e) => {
          if (
            e.target.value.length <= 10 &&
            (/^\d+$/.test(e.target.value) || !e.target.value)
          ) {
            handleLogin(e);
          } else if (
            // e.target.value.length <= 20 && countryCode?.value != INDIAN_MOBILE_CODE &&
            // (/^[0-9()\-\s]+$/.test(e.target.value))
            e.target.value.length <= 20 &&
            countryCode?.value !== INDIAN_MOBILE_CODE &&
            /^[0-9()\-\s]+$/.test(e.target.value) &&
            /^[()\-\d]/.test(e.target.value) // Ensures the first character is (, ), -, or a digit
          ) {
            handleLogin(e);
          }
        }}
        errorMessage="Please enter valid mobile"
        className="padding-right-9 mobileNoInput pl-[12px]"
        required={required}
        disable={disabled}
      />
    </div>
  );
};

export default InternationalMobile;
