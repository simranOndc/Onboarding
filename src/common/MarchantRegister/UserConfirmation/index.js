import { Link } from "react-router-dom";
import SlickSlider from "../../login/slider";
import { tailwindClass } from "./tailwindClasses";

const UserConfirmation = () => {
  return (
    <div className="container-fluid">
      <div className={`${tailwindClass.signup_wrapper}`}>
        <div className={`${tailwindClass.signup_left}`}>
          <SlickSlider />
        </div>
        <div className={`${tailwindClass.signup_right}`}>
          <div className={`${tailwindClass.signup_rightInner}`}>
            <div className="mb-20p md:mb-40p">
              <img
                src="/img/ondc-logo-blue.svg"
                className="block mb-20p md:mb-0 md:hidden m-auto"
                alt=""
              />
              <div className={`${tailwindClass.top_box}`}>
                <div className={`${tailwindClass.signup_heading}`}>
                  Start selling on the ONDC Network
                </div>
                <p className="text-base">
                  For restaurants, grocery, pharmacy, general-purpose single or
                  multi-chain stores, brands, etc. who want to start selling on
                  the ONDC Network
                </p>
                <div className="flex flex-col gap-1 mt-2">
                  <Link
                    to="https://ondc.org/network-participants"
                    className={`${tailwindClass.outline_link}`}
                    target="_blank"
                  >
                    Search for ONDC participants yourself
                  </Link>
                  <Link
                    to="/merchant-registration"
                    className={`${tailwindClass.fill_link}`}
                  >
                    Register your details
                  </Link>
                  <Link
                    to="/unsubscribe"
                    className={`${tailwindClass.outline_link}`}
                  >
                    Unsubscribe my registration
                  </Link>
                </div>
              </div>

              <div className={`${tailwindClass.bottom_box}`}>
                <div className={`${tailwindClass.signup_heading}`}>
                  Begin journey as ONDC Participant
                </div>
                <p className="text-base mb-1">
                  Become an ONDC Participant if you want to:
                </p>
                <ul className="ml-1 flex flex-col w-full list-disc gap-12p">
                  <li>
                    Build a buyer-side experience and or want to integrate your
                    existing buyer application on the ONDC network
                  </li>
                  <li>
                    Build a seller-side experience or want to integrate your
                    seller-side application on the ONDC network
                  </li>
                  <li>
                    Own and operate technology platform to interact with other
                    network participants on the network
                  </li>
                  <li>
                    Offer solutions or services to enable other network
                    participants
                  </li>
                </ul>
                <div className="flex flex-col gap-1 mt-1">
                  <Link to="/sign-up" className={`${tailwindClass.fill_link}`}>
                    Proceed as ONDC Participant
                  </Link>
                </div>
              </div>
            </div>

            <p className="text-center mt-20p">
              <span>Already have an account -</span>
              <span className={`${tailwindClass.signup_signIn_link}`}>
                <Link to="/home"> Sign-In</Link>
              </span>
            </p>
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

export default UserConfirmation;
