import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import InfoIcon from "../../icons/InfoIcon";
import SlickSlider from "../../login/slider";
import { tailwindClass } from "./tailwindClasses";

const SuccessfulMerchantRegistration = () => {
  // Get current location
  const location = useLocation();
  const navigate = useNavigate();
  const referenceId = location?.state;

  //   // Fetch basic user information on component mount
  useEffect(() => {
    if (!referenceId) {
      navigate("/merchant-registration");
    }
  }, [referenceId]);

  return (
    <div className="container-fluid">
      <div className={`${tailwindClass.signup_wrapper}`}>
        <div className={`${tailwindClass.signup_left}`}>
          <SlickSlider />
        </div>
        <div className={`${tailwindClass.signup_right}`}>
          <div className={`${tailwindClass.signup_rightInner}`}>
            <div className={`${tailwindClass.top_box}`}>
              <img
                src="img/check-mark-verified.gif"
                className="block mb-20p md:mb-0 m-auto"
                alt=""
              />
              <div className={`${tailwindClass.signup_heading}`}>
                Your interest to join ONDC Network has been registered
                successfully!
              </div>
              <p className={`${tailwindClass.text_reference}`}>
                Reference Id: {referenceId}
              </p>
              <p className={`${tailwindClass.text_1}`}>
                Your details will be made visible to Seller Network Participants
                on ONDC network. Someone should contact you soon.
              </p>
              <p className={`${tailwindClass.info_text}`}>
                <InfoIcon className="mr-4p" />
                If you wish to unsubscribe and remove your interest.{" "}
                <Link
                  to="/unsubscribe"
                  className={`${tailwindClass.click_link}`}
                >
                  click here
                </Link>
              </p>
            </div>
          </div>
          <div className={`${tailwindClass.signup_footer}`}>
            If you have any query, please{" "}
            <a
              target="_blank"
              className="font-bold text-[#00aeef]"
              rel="noreferrer"
              href=" http://portal-tickets.ondc.org/en/formbuilder/preview/2"
            >
              click here
            </a>
            &nbsp;to request support.
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessfulMerchantRegistration;
