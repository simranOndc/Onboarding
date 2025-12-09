import styled from "styled-components";

export const LoginContainer = styled.div`
  .visible-view {
    position: relative;
    tansform: translateX(0);
    transition: all 0.3s ease-in-out;
    opacity: 1;
    z-index: 1;
  }
  .hide-view {
    position: absolute;
    top: 0;
    transform: translateX(-100%);
    transition: all 0.3s ease-in-out;
    opacity: 0;
    z-index: -1;
  }
  .media-options__menu {
    z-index: 9999;
    margin-top: 0 !important;
  }
`;
export const TTSBOX = styled.div`
  z-index: 99;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  position: fixed;
`;

export const Group = styled.div`
  padding: 19px 17px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  margin-bottom: 12px;
  &.active {
    background-color: #f1f6f8;
    border-color: #b1e0f2;
  }
`;
