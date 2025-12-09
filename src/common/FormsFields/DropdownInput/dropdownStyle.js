import { styled } from "styled-components";

export const DropdownOption = styled.div`
  &.ondcDropdown {
    margin-bottom: 24px;
    &.ondc-error {
      label.selectOptionLabel + div[class*="container"] div[class*="control"] {
        border: 1px solid rgba(225, 46, 46, 1);
        border-radius: 8px;
      }
    }
    .custom-right-padding {
      .checkbox-custom-option {
        white-space: normal;
      }
    }
  }
  &.ondcDropdown.mb-0 {
    margin-bottom: 0;
  }
  .highlight-dropdown__control {
    border: 2px solid #00aeff !important;
    background-color: rgb(0 174 239 / 0.1);
  }

  .lable-text {
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    display: block;
    max-width: 446px;
  }
  label {
    font-size: 14px;
    line-height: 20px;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    position: absolute;
    transition: all 0.1s;
    cursor: text;
    color: rgba(96, 97, 97, 0.5);
    background-color: #ffffff;
    pointer-events: none;
    z-index: 10;
    align-items: center;
    max-width: calc(100% - 50px);
  }

  .ondc-required {
    color: #e12e2e;
    top: -0.3em;
  }
  &.focus,
  &.value-present {
    label {
      transform: translateY(-11px);
      z-index: 10;
      padding: 0 2px;
      top: 0;
    }
  }
  .selectOption {
    > div {
      min-height: 44px;
      border: 1px solid rgba(96, 97, 97, 0.2);
      border-radius: 4px;
      width: 100%;
      font-size: 14px;
      line-height: 24px;
      color: #606161;
      box-shadow: none;
    }
  }
  .selectOption.disabled {
    > div {
      border: 1px solid rgba(96, 97, 97, 0.5);
    }
  }
  span[class*="indicatorSeparator"] {
    background: none;
    margin: 0;
    + div {
      color: #222;
      padding-right: 15px;
      svg {
        fill: #606161;
      }
    }
  }
  div[class*="placeholder"] {
    color: rgba(96, 97, 97, 0.5);
    font-size: 14px;
    line-height: 20px;
    padding: 9px 2px;
  }
  &.ondcDropdown {
    position: relative;
    font-size: 14px;
    line-height: 24px;
    &.focus {
      z-index: 11;
      div[class*="control"] {
        border-color: #00aeef;
      }
    }
    div[class*="control"] {
      box-shadow: none;
      border: 1px solid rgba(97, 96, 96, 0.2);
      height: 44px;
      z-index: 9;
    }
    div[class*="-singleValue"] {
      color: #606161;
    }
    div[id*="-listbox"] {
      z-index: 9;
    }
    #react-select-2-listbox {
      z-index: 9;
      overflow: auto;
    }
    .dropdown-h-52 {
      div[class*="control"] {
        height: 52px;
      }
    }
    div[class*="-menu"] {
      margin-top: 4px;
    }
    div[class*="-MenuList"] {
      max-height: 200px;
    }
    &.ondcPopUpDropdown div[class*="-MenuList"] {
      max-height: 120px;
    }
  }
  &.disabled {
    div[class*="-control"] {
      background-color: rgba(240, 240, 240, 0.2);
    }
    label {
      background-color: transparent;
    }
    &.value-present label {
      background-color: #fff;
    }
    div[class*="-singleValue"] {
      color: rgba(96, 97, 97, 0.5);
    }
  }
  &.ondc-multiselect {
    span[class*="indicatorSeparator"] {
      align-items: flex-start;
    }
    div[class*="indicatorContainer"] {
      padding: 2px 15px 2px 2px;
    }
    div[class*="-multiValue"] {
      background-color: rgba(0, 174, 239, 0.1);
      border-radius: 4px;
      padding-left: 5px;
      padding-right: 2px;
      flex-shrink: 0;
      display: none; // this is written for mac safari issue.
    }
    div[class*="-ValueContainer"] {
      padding-top: 6px;
      overflow: hidden;
      overflow-x: auto;
      flex-wrap: initial;
      -ms-overflow-style: none; /* IE and Edge */
      scrollbar-width: none; /* Firefox */

      &::-webkit-scrollbar {
        display: none;
      }
    }
    div[class*="-Input"] {
      margin: 0;
      padding: 0;
    }
    div[class*="MultiValueGeneric"] {
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      color: #00aeef;
      padding: 0;
    }
    div[class*="MultiValueRemove"] {
      padding: 2px 0 0;
      margin-left: 3px;
      width: 14px;
      flex-shrink: 0;
      color: #231f20;
      &:hover {
        background-color: transparent;
      }
    }
  }
  &.hide-values {
    div[class*="-ValueContainer"] {
      div[class*="-multiValue"] {
        display: none;
      }
    }
    div[class*="-IndicatorsContainer"] {
      div[class*="-indicatorContainer"]:first-child {
        display: none;
      }
    }
    &.value-present label {
      top: 50%;
      transform: translateY(-50%);
    }
    &.focus label {
      transform: translateY(-11px);
      top: 0;
    }
  }

  /* Start Multi select with checkbox */
  .checkbox-custom-option {
    padding-right: 34px;
    position: relative;
    border-bottom: 1px solid rgba(97, 96, 96, 0.2);
    &:before {
      content: "";
      position: absolute;
      left: auto;
      top: 11px;
      border: 1px solid #ccc;
      width: 18px;
      height: 18px;
      right: 10px;
    }
    &.active-selected {
      background-color: transparent;
      color: #606161;
      &:before {
        background-color: #00aeef;
        border-color: #00aeef;
      }
      &:after {
        content: "";
        position: absolute;
        width: 5px;
        height: 10px;
        left: auto;
        right: 16px;
        border-bottom: 1.5px solid #fff;
        border-right: 1.5px solid #fff;
        transform: rotate(45deg);
        top: 13px;
      }
    }
  }
  /* End Multi select with checkbox */
`;
