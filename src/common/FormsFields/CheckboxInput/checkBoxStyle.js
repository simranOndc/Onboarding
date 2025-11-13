import styled from "styled-components";

export const CheckBox = styled.div`
  position: relative;
  label {
    padding-left: 28px;
    display: inline-flex;
    cursor: pointer;
    font-size: inherit;
    line-height: 24px;
    font-weight: inherit;
    color: #606161;
    svg {
      position: absolute;
      left: 0;
      top: 0;
    }
    .checkboxOutline {
      display: block;
    }
    .checkboxFill {
      display: none;
    }
  }
  input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 0;
    width: 0;
    &:checked + label { 
      .checkboxOutline {
        display: none;
      }
      .checkboxFill {
        display: block;
      }
    }
  }
  &.text-blue {
    input:checked + label { 
      color: #00AEEF;
    }
  }
  &.cursor-default {
    label {
      cursor: default;
    }
  }
  
`;
