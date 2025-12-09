import styled from "styled-components";

export const InputBox = styled.div`
  width: 100%;
  margin-bottom: 24px;
  background-color: #ffffff;
  .lable-text {
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    display: block;
    max-width: 446px;
  }

  .lable-text {
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    display: block;
    max-width: 446px;
  }
  &.usrList {
    margin-bottom: 0;
    input[name="search-input"] {
      padding-right: 40px;
    }
  }

  &.padding-right-9 {
    input {
      padding-right: 130px;
    }
  }
  &.mb-0 {
    margin-bottom: 0;
  }

  input {
    height: 44px;
    border: 1px solid rgba(97, 96, 96, 0.2);
    border-radius: 4px;
    width: 100%;
    font-size: 0.875rem;
    line-height: 1.5rem;
    color: #606161;
    padding: 11px 12px;
    background-color: #ffffff;

    &[type="file"] {
      height: 64px;
      &:focus {
        border-color: #1c75bc;
      }
      &:focus,
      &:not(:placeholder-shown) {
        ~ label {
          top: 46%;
        }
      }
      &::after {
        content: "File Name. Format";
        position: absolute;
        width: 98%;
        height: 58px;
        background: #fff;
        left: 2px;
        top: 3px;
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }

    ~ label {
      font-size: 14px;
      line-height: 20px;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      position: absolute;
      transition: all 0.2s;
      cursor: text;
      color: rgba(96, 97, 97, 0.5);
      background-color: #ffffff;
      pointer-events: none;
      align-items: center;
      max-width: calc(100% - 50px);
    }
    &:focus {
      border-color: #00aeef;
    }
    &:focus,
    &:not(:placeholder-shown) {
      ~ label {
        transform: translateY(-11px);
        z-index: 1;
        padding: 0 2px;
        top: 0;
      }
    }
  }
  &.input-h-52 {
    input {
      height: 52px;
    }
  }
  &.input-h-36 {
    input {
      height: 36px;
    }
  }
  &.input-h-36 + span.absolute:not(.input-search-icon) {
    top: 5px;
  }
  &.disabled {
    input {
      background-color: rgba(240, 240, 240, 0.2);
      color: rgba(96, 97, 97, 0.5);
      &:focus,
      &:not(:placeholder-shown) {
        border-color: rgba(97, 96, 96, 0.2);
      }
      ~ label {
        background-color: transparent;
      }
      &:focus,
      &:not(:placeholder-shown) {
        ~ label {
          background-color: #ffffff;
        }
      }
    }
  }
  &.ondc-error {
    input {
      border-color: #e12e2e;
    }
  }
  .ondc-error-msg {
    padding-top: 4px;
    font-size: 14px;
    line-height: 20px;
  }
  .ondc-required {
    color: #e12e2e;
    top: -0.3em;
  }

  &.certificateUpload {
    input {
      &[type="file"] {
        height: 52px;
        &:focus {
          border-color: rgba(0, 174, 239, 1);
        }
        &:focus,
        &:not(:placeholder-shown) {
          ~ label {
            top: 50%;
          }
        }
        &::after {
          content: "";
          position: absolute;
          width: 98%;
          height: 42px;
          background: #fff;
          left: 2px;
          top: 3px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }
    }
  }

  @media (max-width: 767px) {
    &.padding-right-9 {
      input {
        padding-right: 125px;
      }
    }
  }

  @media (max-width: 480px) {
    &.padding-right-9 {
      input {
        padding-right: 112px;
      }
    }
  }
  input[type="password"]::-ms-reveal,
  input[type="password"]::-ms-clear {
    display: none;
  }
`;
