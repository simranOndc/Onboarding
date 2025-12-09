import { Link, matchPath, useLocation } from "react-router-dom";
import { hideNavigation } from "../../../utils/common";
import FacebookIcon from "../../icons/FacebookIcon";
import InstagramIcon from "../../icons/InstagramIcon";
// import KooIcon from "../../icons/KooIcon";
import LinkedinIcon from "../../icons/LinkedinIcon";
import TwitterIcon from "../../icons/TwitterIcon";
import YoutubeIcon from "../../icons/YoutubeIcon";
import { FooterBox } from "./styled";
import moment from "moment";

const Footer = () => {
  // Function to hide navigation based on path pattern
  const usePathPattern = () => {
    const { pathname } = useLocation();
    return hideNavigation.find((route) => matchPath(route, pathname)); // Hide navigation based on path pattern
  };
  if (usePathPattern()) {
    // Hide footer based on path pattern
    return <></>;
  }

  return (
    <FooterBox className="ondc-footer bg-white py-24p ">
      <div className="container flex flex-wrap items-center justify-between gap-1">
        <div className="text-sm text-colorLightBlack">
          <Link
            to="/terms-and-condition"
            // target="_top"
          >
            Terms and Conditions
          </Link>{" "}
          |{" "}
          <Link
            to="/privacy-policy"
            // target="_top"
          >
            Privacy Policy
          </Link>
        </div>
        <div className="text-sm text-colorDarkGrey">
          ONDC | Open Network for Digital Commerce © {moment().format("YYYY")}
        </div>
        <div className="social-icons flex gap-10p">
          <Link
            to="https://www.facebook.com/pages/category/Nonprofit-organization/ONDC-Ltd-103148322189702/"
            target="_blank"
          >
            <FacebookIcon />
          </Link>
          <Link to="https://twitter.com/ONDC_Official" target="_blank">
            <TwitterIcon />
          </Link>
          <Link
            to="https://www.linkedin.com/company/open-network-for-digital-commerce"
            target="_blank"
          >
            <LinkedinIcon />
          </Link>
          <Link to="https://www.youtube.com/@ondc1300" target="_blank">
            <YoutubeIcon />
          </Link>
          {/* <Link
            to="https://www.kooapp.com/profile/OpenNetworkForDigitalCommerce"
            target="_blank"
          >
            <KooIcon />
          </Link> */}
          <Link to="https://www.instagram.com/ondc_official/" target="_blank">
            <InstagramIcon />
          </Link>
        </div>
      </div>
    </FooterBox>
  );
};

export default Footer;
