import styled from "styled-components";

export const StepperStyles = styled.div`
  .completed {
    position: relative;
    background: #00aeef;
    color: #d1d5db;
    border-color: #58aeef;
    .count {
      display: none;
    }
    + .text {
      color: #111827;
    }
    &:before {
      content: "";
      color: #fff;
      font-size: 16px;
      position: absolute;
      z-index: 1;
      width: 7px;
      height: 13px;
      border-bottom: 2px solid #fff;
      border-right: 2px solid #fff;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(45deg);
    }
  }
  .active {
    color: #00aeef;
    border-color: #00aeef;
    + .text {
      color: #00aeef;
    }
    .count {
      color: #00aeef;
    }
  }
  @media (max-width: 1120px) {
    max-width: 100%;
    overflow-x: auto;
    .text {
      font-size: 11px;
    }
  }
`;
