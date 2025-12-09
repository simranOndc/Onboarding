import { useEffect, useState } from "react";
import { apiCallPost } from "../../utils/api";
import { isEmpty } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import DropdownInput from "../FormsFields/DropdownInput";
import NestedDropdownInput from "../FormsFields/NestedDropdownInput";
import TextInput from "../FormsFields/TextInput/TextInput";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

// FourthScreen Component
const DomainDetails = ({
  setFormStep,
  domainDropDown,
  info_3,
  setInfoDetals,
  formStep,
}) => {
  let initialState = {
    product_category_ids: [],
    top_product_category_ids: [],
    how_you_find_us: {},
    other: "",
  };

  const [domainDetails, setDomainDetails] = useState(initialState);
  const [childOption, setChildOption] = useState([]);

  useEffect(() => {
    if (info_3) {
      let _top_product_category_ids = [];

      let findUs = domainDropDown?.how_you_find_us?.find(
        (item) => item?.value == info_3?.how_you_find_us
      );

      if (!isEmpty(info_3?.product_category_ids)) {
        const labelValArr = [];
        let _nestedValues = Object.fromEntries(
          info_3?.product_category_ids?.map((num) => [num, true])
        );
        // {1:true, 2:true}
        domainDropDown?.category_of_products?.forEach((data) => {
          if (_nestedValues[data.value]) {
            labelValArr.push({ label: data.label, value: data.value });
          }
          data?.options?.forEach((item) => {
            if (_nestedValues[item.value]) {
              labelValArr.push({ label: item.label, value: item.value });
            }
          });
        });

        if (!isEmpty(info_3?.top_product_category_ids)) {
          info_3?.top_product_category_ids?.forEach((item) =>
            _top_product_category_ids.push(
              labelValArr?.find((xItem) => xItem.value == item)
            )
          );
        }

        setChildOption(labelValArr);
      }

      setDomainDetails({
        ...domainDetails,
        ["product_category_ids"]: info_3?.product_category_ids,
        ["how_you_find_us"]: findUs
          ? findUs
          : {
              value: "Other",
              label: "Other",
            },
        ["other"]: findUs ? "" : info_3?.how_you_find_us,
        ["top_product_category_ids"]: _top_product_category_ids,
      });
    }
  }, [info_3, formStep]);

  const handleChange = (value, name) => {
    let _domain_details = { ...domainDetails, [name]: value };
    if ("product_category_ids" == name) {
      _domain_details["top_product_category_ids"] = [];
    }
    if ("how_you_find_us" == name) {
      _domain_details["other"] = "";
    }
    setDomainDetails(_domain_details);
  };

  // Function to check form errors
  const checkErrors = () => {
    let localErr;
    if (
      isEmpty(domainDetails?.product_category_ids) ||
      isEmpty(domainDetails?.top_product_category_ids)
    ) {
      localErr = true;
    } else {
      localErr = false;
    }
    return localErr;
  };

  // Function to handle form submission
  const onSubmit = async () => {
    const Err = checkErrors();
    if (!Err) {
      let _topDomCat = [];
      domainDetails?.top_product_category_ids?.forEach((item) =>
        _topDomCat.push(item.value)
      );
      let payload = {
        step: 3,
        product_category_id: domainDetails?.product_category_ids,
        top_product_category_id: _topDomCat,
        how_you_find_us:
          domainDetails?.other?.length > 0
            ? domainDetails?.other
            : domainDetails?.how_you_find_us?.value,
      };
      const data = await apiCallPost(URLS.POST_BASIC_INFO, payload, true);
      if (data?.data?.status === "success") {
        let info3Update = {
          product_category_ids: payload?.product_category_id,
          top_product_category_ids: payload?.top_product_category_id,
          how_you_find_us: payload?.how_you_find_us,
        };
        setInfoDetals((prv) => {
          return {
            ...prv,
            info_3: info3Update,
          };
        });
        setFormStep(4);
      }
    }
  };

  // Function to go back to the previous form step
  const backToPage = () => {
    setFormStep(2);
  };

  return (
    <div className={`${tailwindClass.signup_rightInner} thirdScreenWrap`}>
      <div className="text-center mb-20p md:mb-40p">
        <img
          src="/img/ondc-logo-blue.svg"
          className="block mb-1 md:mb-0 md:hidden m-auto"
          alt=""
        />
        <div className={`${tailwindClass.signup_heading}`}>Domain Details</div>
        <p className="text-base">Please fill the below details</p>
      </div>
      <div className="form_row relative">
        <NestedDropdownInput
          value={domainDetails?.product_category_ids || []}
          onChange={(e) => handleChange(e, "product_category_ids")}
          options={domainDropDown?.category_of_products || []}
          disable={false}
          placeholder={" "}
          label="Domains/ Category that you intend to enable on ONDC"
          validateSelf={true}
          required={true}
          errorMessage={
            "Please select Domains/ Category that you intend to enable on ONDC"
          }
          passLabelValueOptions={(e) => {
            setChildOption(e);
          }}
        />
      </div>
      {!isEmpty(domainDetails?.product_category_ids) && (
        <div className="form_row relative">
          <DropdownInput
            title="Top Domain/ Category from above"
            name="top_domain"
            placeholder="Top Domain/ Category from above"
            value={domainDetails?.top_product_category_ids || ""}
            options={childOption || []}
            className=""
            onChange={(selectedOption) =>
              handleChange(selectedOption, "top_product_category_ids")
            }
            isMulti={true}
            chips={true}
            required={true}
            validateSelf={true}
            errorMessage="Please select Top Domain/ Category"
          />
        </div>
      )}
      <div className="form_row relative">
        <DropdownInput
          title="How did you find us"
          name="find_us"
          placeholder="How did you find us"
          value={domainDetails?.how_you_find_us || ""}
          options={domainDropDown?.how_you_find_us || []}
          className=""
          onChange={(selectedOption) =>
            handleChange(selectedOption, "how_you_find_us")
          }
        />
      </div>
      {domainDetails?.how_you_find_us?.label?.toLowerCase() == "other" && (
        <div className="form_row relative">
          <TextInput
            className=""
            label="Other"
            name="other"
            validationType=""
            value={domainDetails?.other || ""}
            onChange={(e) => handleChange(e.target.value, "other")}
          />
        </div>
      )}
      <SubmitBtn
        type="submit"
        className={`${tailwindClass.signup_submit_btn} ${
          checkErrors() && "disable"
        }`}
        name="Continue"
        onClickFunc={() => onSubmit()}
      />
      <SubmitBtn
        type="submit"
        className={"mt-[10px] button-outline"}
        name="Back"
        onClickFunc={() => backToPage()}
      />
    </div>
  );
};

export default DomainDetails;
