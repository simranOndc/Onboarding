import { StepperStyles } from "./styled";
import { tailwindClasses } from "./tailwindClasses";

const Stepper = ({
  stepperText,
  currentStep = 1,
  className = "",
  containerClassName,
}) => {
  const { circle } = tailwindClasses;

  const getClassName = (index) => {
    const _index = index + 1;
    if (currentStep === _index) {
      return "active";
    } else if (currentStep > _index) {
      return "completed";
    } else {
      return "inactive";
    }
  };

  return (
    <StepperStyles
      className={`text-[14px] flex items-center justify-center w-full font-semibold ${containerClassName}`}
    >
      {stepperText?.length > 0 &&
        stepperText.map((text, index) => (
          <div
            key={index}
            className={`flex items-center mx-[12px] mt-[12px] md:mr-[0px] md:mt-[0px] ${
              index === stepperText.length - 1 ? "!mr-0" : ""
            }`}
          >
            <div
              className={`step ${getClassName(
                index
              )} ${className} ${circle} mr-[12px]`}
            >
              <span className="count text-[#6b7280]">{index + 1}</span>
            </div>
            <span className="text">{text}</span>
          </div>
        ))}
    </StepperStyles>
  );
};

export default Stepper;
