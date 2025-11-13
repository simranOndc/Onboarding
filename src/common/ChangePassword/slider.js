import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { tailwindClass } from "./tailwindClasses";

const SlickSlider = () => {
  // Settings for the slider
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
  };
  return (
    <div className="slickWrapper flex h-full flex-col relative z-10 bg-logo-img">
      <div className="text-center">
        <img
          src="/img/ondc-logo-blue.svg"
          className="hidden md:inline-block w-[106px] 2xl:w-[140px]"
          alt=""
        />
      </div>
      <Slider {...settings}>
        <div>
          <div className="lg:mt-3 xl:mt-3 md:m-2 md:mb-20p lg:mb-30p mb-2">
            <img
              src="../img/sign-In-image.svg"
              className="m-auto sm:max-h-[125px] md:max-h-[170px] xl:max-h-[190px] 2xl:max-h-[335px]"
              alt=""
            />
          </div>
          <h1 className={`${tailwindClass.signin_joinNetwork}`}>
            Join the ONDC Network
          </h1>
          <p className="max-w-[420px] m-auto md:text-xs lg:text-sm xl:text-base">
            The open interoperable ecosystem of ONDC reimagines digital commerce
            and enables platform - agnostic transaction between sellers and
            buyers.
          </p>
        </div>

        <div>
          <div className="lg:mt-3 xl:mt-3 md:m-2 md:mb-20p lg:mb-30p mb-2">
            <img
              src="../img/sign-In-image.svg"
              className="m-auto sm:max-h-[125px] md:max-h-[170px] xl:max-h-[190px] 2xl:max-h-[335px]"
              alt=""
            />
          </div>
          <h1 className={`${tailwindClass.signin_joinNetwork}`}>
            Join the ONDC Network
          </h1>
          <p className="max-w-[420px] m-auto md:text-xs lg:text-sm xl:text-base">
            The open interoperable ecosystem of ONDC reimagines digital commerce
            and enables platform - agnostic transaction between sellers and
            buyers.
          </p>
        </div>

        <div>
          <div className="lg:mt-3 xl:mt-3 md:m-2 md:mb-20p lg:mb-30p mb-2">
            <img
              src="../img/sign-In-image.svg"
              className="m-auto sm:max-h-[125px] md:max-h-[170px] xl:max-h-[190px] 2xl:max-h-[335px]"
              alt=""
            />
          </div>
          <h1 className={`${tailwindClass.signin_joinNetwork}`}>
            Join the ONDC Network
          </h1>
          <p className="max-w-[420px] m-auto md:text-xs lg:text-sm xl:text-base">
            The open interoperable ecosystem of ONDC reimagines digital commerce
            and enables platform - agnostic transaction between sellers and
            buyers.
          </p>
        </div>
      </Slider>
    </div>
  );
};

export default SlickSlider;
