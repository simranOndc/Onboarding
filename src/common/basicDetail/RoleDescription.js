import React from "react";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

// RoleDescription Component
const RoleDescription = (props) => {
  // Function to handle closing the role description
  const changeRoleDesc = () => {
    props.setOpenRoleDesc(false);
  };

  return (
    <div
      className={`${tailwindClass.signup_rightInner} mx-auto w-full max-w-[740px] fourthScreenWrap `}
    >
      <div className="text-left mb-20p md:mb-40p">
        <img
          src="/img/ondc-logo-blue.svg"
          className="block mb-1 md:mb-0 md:hidden m-auto"
          alt=""
        />
        <div className={`${tailwindClass.signup_heading} text-center`}>
          Role Descriptions
        </div>
        <ul className="pl-1 mb-2 text-base list-decimal">
          <li className="mb-1">
            {`Buyer Network Participant (NP): Connects buyers to the ONDC network
            via a buyer application and shoulders buyer-facing responsibilities
            such as customer support, ensuring a seamless shopping experience,
            and providing a single checkout experience across categories.`}
          </li>

          <li className="mb-1">
            {`Seller Network Participant - ISN: A Seller Network Participant is
            responsible for connecting sellers to the ONDC network through a
            seller application. They are also responsible for digitizing the
            seller's catalogue and dispersing payments. Additionally, they must
            train sellers on best practices in e-commerce to ensure quality
            fulfilment and provide a positive buying experience for customers.
            Inventory Seller Node (ISN) is any application operated by a seller
            who produces or manufactures and sells its own inventory. It doesn't
            include products/services by other sellers.`}
            <span className="font-bold underline">
              Logistics players may select this option
            </span>
          </li>

          <li className="mb-1">
            {`Seller Network Participant - MSN: A Seller Network Participant is responsible for connecting sellers to the ONDC network through a seller application. They are also responsible for digitizing the seller's catalogue and dispersing payments. Additionally, they must train sellers on best practices in e-commerce to ensure quality fulfilment and provide a positive buying experience for customers. A Marketplace Seller Node (MSN) does not produce or manufacture any inventory of its own. It acts as a marketplace to offer goods and services that are provided by sellers`}
          </li>

          <li className="mb-1">
            {`Technology Service Provider (TSP): Technology Service Providers (TSPs) are crucial in offering a range of software applications either as standalone solutions or via cloud-based services. As an outsourced software provider, TSPs enable seamless business operations on the network, empowering players to participate in e-commerce without requiring in-house technology capabilities. TSPs also serve as drivers for achieving ONDC goals and attracting businesses of various sizes to join the network.`}
          </li>

          <li className="mb-1">
            {`Reconciliation Service Provider (RSP): Reconciliation Service Providers provide technology services to participants to settle funds against transactions to respective parties and create an audit trail of transactions.`}
          </li>
          <li className="mb-1">
            {`Gateway: Gateways are essential components in an open-network ecosystem, serving as technology providers to ensure that all sellers in the ONDC Network can be discovered. They facilitate multicasting by forwarding search requests from buyer applications to all seller applications and vice versa, as specified in the ONDC Network Policies. The Gateway service enables manual searches by end consumers by providing relevant product/service information from ONDC's seller universe`}
          </li>
        </ul>
      </div>

      <SubmitBtn
        type="button"
        className={`${tailwindClass.signup_submit_btn} max-w-[320px] m-auto`}
        name="Back"
        onClickFunc={() => changeRoleDesc()}
      />
    </div>
  );
};

export default RoleDescription;
