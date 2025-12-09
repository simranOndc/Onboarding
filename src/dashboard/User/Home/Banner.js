import { Link } from "react-router-dom";
import HumbergerIcon from "../../../common/icons/HumbergerIcon";
import { tailwindClass } from "./tailwindClasses";

const { list_wrp, list_text, launch_Btn, Heading_text, launch_wrp } =
  tailwindClass;

const Banner = () => {
  return (
    <div className={launch_wrp}>
      <div className="w-full text-[#606161] text-sm">
        <div className={Heading_text}>
          <HumbergerIcon className="flex-shrink-0 mr-10p" /> Pramaan: ONDC
          Integration Test Bench
        </div>
        <p className="mb-[24px]">
          Test, Fix and Go Live on ONDC network with confidence.
        </p>
        <p className="mb-[24px] font-bold">
          Pramaan validates your applications through automated checks and
          simulated scenarios.
        </p>

        <ul className={list_wrp}>
          <li className={list_text}>
            <span className="text-[#606161] mr-1">✔</span> Verify your
            API implementations against ONDC specifications before going live.
          </li>
          <li className={list_text}>
            <span className="text-[#606161] mr-1">✔</span> Simulate
            real-world transactions across buyer, seller workflows.
          </li>
          <li className={list_text}>
            <span className="text-[#606161] mr-1">✔</span> Instant
            feedback on adherence to ONDC specifications.
          </li>
          <li className={list_text}>
            <span className="text-[#606161] mr-1">✔</span> Now submit
            reports directly to ONDC from Pramaan.
          </li>
        </ul>

        <Link
          to="https://ondc.org/pramaan/"
          target="_blank"
          rel="noopener noreferrer"
          className={launch_Btn}
        >
          Click here to launch Pramaan
        </Link>
      </div>
    </div>
  );
};
export default Banner;
