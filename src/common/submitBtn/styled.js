import styled from "styled-components";

export const ButtonBox = styled.div`
  button.text-sm {
    font-size: 14px;
  }
  button.mapUserBtn {
    background: transparent;
    font-size: 14px;
    font-weight: bold;
    color: #00aeef;
    text-transform: capitalize;
    height: 32px;
    margin-top: 6px;
    width: 127px;
    padding: 2px 6px;
  }
  button {
    padding: 7px 10px 9px;
    position: relative;
    width: 100%;
    background-color: #00aeef;
    border: 2px solid #00aeef;
    border-radius: 4px;
    color: #ffffff;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    line-height: 24px;
    font-weight: 700;

    &.button-outline {
      background-color: #fff;
      color: #00aeef;
    }
    &.button-small {
      font-size: 14px;
      line-height: 20px;
      padding: 4px 10px;
    }
    &.button-large {
      padding: 9px 10px 11px;
      font-size: 18px;
    }
    &.w-auto {
      padding-left: 16px;
      padding-right: 16px;
      width: auto;
    }
    &.button-border-hide {
      border: none;
    }
    &.button-transparent {
      background: transparent;
    }
    .right-angle {
      position: absolute;
      right: 10px;
      top: 12px;
      width: 8px;
      height: 8px;
      border-top: 2px solid #fff;
      border-right: 2px solid #fff;
      transform: rotate(45deg);
    }
    .btn-icon{
      position: absolute;
      right: 10px;
      top: 3px;
      left: 8px;
      width: 16px;
      height: 16px;
    }
  }
`;
