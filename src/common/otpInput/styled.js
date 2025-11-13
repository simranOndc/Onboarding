import styled from "styled-components";

export const OtpInputBox = styled.div`
  > div {
    margin-bottom: 12px;
    input {
      max-width: 60px !important;
      width: 100%;
      height: 44px;
      border-radius: 4px;
      border: 1px solid rgba(97, 96, 96, 0.2);
      color: #00aeef;
      &:not(:placeholder-shown) {
        border: 1px solid #00aeef;
      }
      &:focus,
      &:active,
      &:hover {
        // &:not(:placeholder-shown) {
        border-color: #00aeef;
        ~ label {
          transform: translateY(-38px);
          font-size: 14px;
          z-index: 3;
          background: #fff;
          padding: 0 2px;
          top: 56%;
        }
      }
      &.disable,
      &[disabled] {
        opacity: 0.5;
        pointer-event: none;
        ~ label {
          color: #606160;
          opacity: 0.5;
        }
      }
      &.error {
        border-color: #ff454e;
        ~ label {
          color: #ff454e;
        }
      }
      &.ondc-error {
        border-color: #e12e2e;
      }
    }
  }
  .timerOtp {
    margin-bottom: 24px;
    > span {
      color: #00aeef;
    }
  }

  @media only screen and (max-width: 767px) {
    div {
      input {
        max-width: 44px !important;
        width: 100%;
        height: 40px;
      }
    }
  }
`;
