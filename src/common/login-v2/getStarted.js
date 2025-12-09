import { Link } from "react-router-dom";
import SubmitBtn from "../submitBtn";
import { tailwindClasses } from "./tailwindClasses";

const GetStarted = ({ className, increaseStep = () => {} }) => {
  const { loginContainer, textWrap, getStartedBtn } = tailwindClasses;
  return (
    <div
      className={`${className} ${loginContainer} flex min-h-[65vh] items-center`}
    >
      <div>
        <div className={textWrap}>
          Ready to join the ONDC Network? Let&#39;s get your organization set
          up. To begin, we&#39;ll ask you to select your business domain and
          role.
        </div>
        <SubmitBtn
          name="Get Started"
          type="button"
          className={`mb-[16px] ${getStartedBtn}`}
          onClickFunc={() => increaseStep()}
          submitOnEnter={false}
        />
        <div className="text-[16px] text-[#111827] m-auto text-center pb-[30px]">
          Already have an account?{" "}
          <Link className="text-[#00AEEF]" to="/login">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
