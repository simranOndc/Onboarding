import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiCallPost } from "../../utils/api";
import { URLS } from "../../utils/endpoints";
import SlickSlider from "../login/slider";
import MailTo from "../mailTo";
import DomainDetails from "./DomainDetails";
import FirstScreen from "./FirstScreen";
import RoleDescription from "./RoleDescription";
import RoleWizard from "./RoleWizard";
import SecondScreen from "./SecondScreen";
import ThirdScreen from "./ThirdScreen";
import { BasicInfoBox } from "./styled";
import { tailwindClass } from "./tailwindClasses";

// Component for gathering basic details during signup process
const BasicDetail = () => {
  const navigate = useNavigate();
  const formDisplay = ["step-1", "step-2", "step-3", "step-4", "step-5"];

  // State variables for managing form steps and user info
  const [formStep, setFormStep] = useState(1);
  const [infoDetals, setInfoDetals] = useState();
  const [storeId, setStoreId] = useState([]); // State for storing selected role IDs
  const [domainDropDown, setDomainDropDown] = useState({});
  const [openRoleDesc, setOpenRoleDesc] = useState(false);

  // Fetch basic user information on component mount
  useEffect(() => {
    getBasicInfo();
  }, []);

  const getBasicInfo = async () => {
    const res = await apiCallPost(URLS.GET_BASIC_INFO_DETAILS, {}, true); // API call to fetch basic info
    if (res?.status === 200 && res?.data?.data) {
      const currentStep = res?.data?.data?.current_step;
      if (currentStep >= 4) return navigate("/home"); // Redirect if already completed signup
      setInfoDetals(res?.data?.data); // Update user info
      setFormStep(currentStep || 1); // Update form step
    }
  };

  const getRoles = (id) => {
    const tempData = { ...infoDetals };
    tempData?.info_3?.role_ids?.push(id);
    setStoreId(tempData?.info_3?.role_ids);
    setInfoDetals(tempData);
  };

  const Rolewizard_main = tailwindClass.rolewizard_main;
  const Signup_wrapper = tailwindClass.signup_wrapper;

  const Rolewizard_left = tailwindClass.rolewizard_left;
  const Signup_left = tailwindClass.signup_left;

  const Rolewizard_right = tailwindClass.rolewizard_right;
  const Signup_right = tailwindClass.signup_right;

  return (
    <BasicInfoBox className="container-fluid BasicInfoWrapper">
      <div className={`${formStep == 4 ? Rolewizard_main : Signup_wrapper}`}>
        <div className={`${formStep == 4 ? Rolewizard_left : Signup_left}`}>
          {formStep == 4 ? (
            <RoleWizard
              getRoles={getRoles}
              storeId={storeId}
              setStoreId={setStoreId}
            />
          ) : (
            <>
              <SlickSlider />
              <div className={`${tailwindClass.signup_footer} md:hidden`}>
                If you have any query contact us at{" "}
                <MailTo mail="team@ondc.org" label="team@ondc.org" />
              </div>
            </>
          )}
        </div>
        <div className={`${formStep == 4 ? Rolewizard_right : Signup_right}`}>
          <div className="mx-auto mb-10p w-full xl:max-w-[85%] lg:max-w-full px-20p md:pl-0 md:pr-24p">
            {!openRoleDesc ? (
              <div
                className={`mx-auto flex w-full max-w-[470px] duration-150  flex-col ${
                  formDisplay[formStep - 1]
                }`}
              >
                <FirstScreen
                  setFormStep={setFormStep}
                  info_1={infoDetals?.info_1}
                  setInfoDetals={setInfoDetals}
                  setDomainDropDown={setDomainDropDown}
                />
                <SecondScreen
                  setFormStep={setFormStep}
                  info_2={infoDetals?.info_2}
                  formStep={formStep}
                  setInfoDetals={setInfoDetals}
                />
                <ThirdScreen
                  setFormStep={setFormStep}
                  info_4={infoDetals?.info_4}
                  setOpenRoleDesc={setOpenRoleDesc}
                  storeId={storeId}
                  setStoreId={setStoreId}
                />
                <DomainDetails
                  domainDropDown={domainDropDown}
                  info_3={infoDetals?.info_3}
                  setFormStep={setFormStep}
                  setInfoDetals={setInfoDetals}
                />
              </div>
            ) : (
              <RoleDescription setOpenRoleDesc={setOpenRoleDesc} />
            )}
          </div>
          <div className={`${tailwindClass.signup_footer}`}>
            For problems related to login, please{" "}
            <a
              className="font-bold text-[#00aeef]"
              target="_blank"
              rel="noreferrer"
              href=" http://portal-tickets.ondc.org/en/formbuilder/preview/2"
            >
              click here
            </a>{" "}
            to request support.
          </div>
        </div>
      </div>
    </BasicInfoBox>
  );
};

export default BasicDetail;
