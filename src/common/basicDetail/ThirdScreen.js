import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert";
import { apiCallPost } from "../../utils/api";
import { URLS } from "../../utils/endpoints";
import CheckboxInput from "../FormsFields/CheckboxInput/CheckboxInput";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

// ThirdScreen Component
const ThirdScreen = (props) => {
  const { setFormStep, info_3, storeId, setStoreId } = props;
  const [roleStore, setRoleStore] = useState([]); // State for storing roles fetched from API
  const navigate = useNavigate(); // Hook for navigation

  // Effect to set storeId from info_3 on component mount
  useEffect(() => {
    setStoreId(info_3?.role_ids || []);
  }, [info_3?.role_ids]);

  // Effect to fetch role information from API on component mount
  useEffect(() => {
    const getRole = async () => {
      const data = await apiCallPost(URLS.GET_ROLE_INFO, {}, true);
      if (data?.data?.status == "success") {
        setRoleStore(data?.data?.data?.list);
      }
    };
    getRole();
  }, []);

  // Function to handle checkbox changes for role selection
  const handleChange = (e, id) => {
    if (e.target.checked) {
      setStoreId([...storeId, id]);
    } else {
      setStoreId(storeId?.filter((x) => x != id));
    }
  };

  // Function to handle form submission
  const onSubmit = async () => {
    let payload = {
      step: 3,
      role_ids: storeId,
    };
    const data = await apiCallPost(URLS.POST_BASIC_INFO, payload, true);
    if (data?.data?.status) {
      navigate(data?.data?.data?.redirect_to);
      setStoreId([]);
    } else {
      swal({
        text: data?.response?.data?.error?.message?.err_msg,
        buttons: {
          yes: {
            text: "Ok",
            value: true,
          },
          closeModal: true,
        },
      });
    }
  };
  // Function to navigate back to previous page
  const backToPage = () => {
    setFormStep(2);
  };
  return (
    <div className={`${tailwindClass.signup_rightInner} thirdScreenWrap`}>
      <div className="text-left mb-20p md:mb-40p">
        <img
          src="/img/ondc-logo-blue.svg"
          className="block mb-1 md:mb-0 md:hidden m-auto"
          alt=""
        />
        <div className={`${tailwindClass.signup_heading} text-center`}>
          Select your preferred role(s)
        </div>
        <p className="text-base mb-3 text-center">
          Please select at least one role to proceed. You can add or modify your
          preferred role(s) within profile section later.
        </p>
        {roleStore?.length > 0 &&
          roleStore?.map((item) => {
            return (
              <>
                {item.status === 1 && (
                  <div className="flex relative">
                    <CheckboxInput
                      name={item?.role_name}
                      label={item?.role_name}
                      checked={storeId?.includes(item?.role_id)}
                      onChange={(e) => handleChange(e, item?.role_id)}
                      className="mb-1 text-blue"
                      infoIcon={true}
                      infoDescription={item?.description}
                      title={item?.role_name}
                      submitBtn={true}
                    />
                  </div>
                )}
              </>
            );
          })}
      </div>

      <SubmitBtn
        type="submit"
        className={`${tailwindClass.signup_submit_btn} ${
          storeId?.length < 1 ? "disable" : ""
        }`}
        name="Submit Role"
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

export default ThirdScreen;
