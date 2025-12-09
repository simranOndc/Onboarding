import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { currentStep } from "../../redux/signUpDetails/signUpDetailsSlice";
import Stepper from "../stepper";
import DomainSelection from "./Domain";
import GetStarted from "./getStarted";
import OrganisationDetails from "./OrganisationDetails";
import RoleSection from "./RoleSection";
import { LoginContainer } from "./styled";
import UserDetails from "./userDetails";

const LoginV2 = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((state) => state?.userDetails?.user) || {};
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  const signUpDetails = useSelector((state) => state.signUpDetailsSlice);
  const currentReduxStep = signUpDetails?.step || 0;
  const [step, setStep] = useState(currentReduxStep);
  const [isRoleScreen, setIsRoleScreen] = useState(false);

  // Disable body scroll when login modal is open

  useEffect(() => {
    window.scrollTo(0, 0);
    // document.body.style.overflow = "hidden";
    //   return () => {
    //     document.body.style.overflow = "";
    //   };
  }, []);

  // redirect user to dashboard if already logged in
  useEffect(() => {
    if (isLogin && !userData.is_admin) {
      navigate("/home");
    }
    if (isLogin && userData.is_admin) {
      navigate("/admin");
    }

    // remove googlesignin user if exist
    localStorage.removeItem("googleUserInfo");
  }, []);

  useEffect(() => {
    setStep(currentReduxStep);
  }, [currentReduxStep]);

  const increaseStep = useCallback(() => {
    setStep((prev) => {
      const newStep = prev + 1;
      dispatch(currentStep(newStep));
      return newStep;
    });
  }, [dispatch]);

  const decreaseStep = useCallback(() => {
    setStep((prev) => {
      const newStep = prev > 0 ? prev - 1 : prev;
      dispatch(currentStep(newStep));
      return newStep;
    });
  }, [dispatch]);

  return (
    <LoginContainer className="bg-[#F9FAFB] h-[calc(100vh-62px)]">
      <div
        className={`login-head bg-white fixed w-full shadow-grey md:z-0 !z-[9999]`}
      >
        <div className="min-h-[52px] md:flex md:justify-center  items-center gap-[8px] pt-[10px] pb-[10px] flex-wrap">
          <div className="md:absolute left-[4vw] ml-[24px] md:ml-0 w-[106px]">
            <img src="/img/ondc-logo-blue.svg" alt="logo" />
          </div>
          {/* <button onClick={() => dispatch(currentStep(0))}>Reset Redux</button> */}
          {signUpDetails?.step !== 0 && (
            <Stepper
              stepperText={[
                "Business Profile",
                "Organisation Details",
                "User Details",
              ]}
              currentStep={step}
              containerClassName="!w-auto"
            />
          )}
        </div>
      </div>
      <div className="admin-h ondc-header-height"></div>

      <GetStarted
        className={step === 0 ? `get-started visible-view` : "hide-view"}
        increaseStep={increaseStep}
      />

      <DomainSelection
        className={
          !isRoleScreen && step === 1
            ? `domain-selection visible-view`
            : "hide-view"
        }
        decreaseStep={decreaseStep}
        increaseStep={increaseStep}
        setIsRoleScreen={setIsRoleScreen}
        isRoleScreen={isRoleScreen}
      />
      <RoleSection
        className={
          isRoleScreen && step === 1 ? `role-section visible-view` : "hide-view"
        }
        decreaseStep={decreaseStep}
        increaseStep={increaseStep}
        setIsRoleScreen={setIsRoleScreen}
        setStep={setStep}
        step={step}
        isRoleScreen={isRoleScreen}
        signUpDetails={signUpDetails}
      />
      <OrganisationDetails
        className={
          step === 2 ? `organisation-details visible-view` : "hide-view"
        }
        decreaseStep={decreaseStep}
        increaseStep={increaseStep}
        setIsRoleScreen={setIsRoleScreen}
        signUpDetails={signUpDetails}
      />
      <UserDetails
        className={
          step === 3 ? `user-details !max-w-[900px] visible-view` : "hide-view"
        }
        decreaseStep={decreaseStep}
        increaseStep={increaseStep}
        setIsRoleScreen={setIsRoleScreen}
        signUpDetails={signUpDetails}
      />
    </LoginContainer>
  );
};

export default LoginV2;
