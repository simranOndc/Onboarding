import styled from "styled-components";

export const RadioBox = styled.div`
  &.authorisedRadios {
    padding: 16px;
    border: 1px solid #00AEEF;
    min-width: 200px;
    border-radius: 8px;
    margin-right: 15px;
    label {
      display: block;
      padding-left: 31px;
    }
    label svg {
      left: 1rem;
      top: 1rem;
    }
    input { 
      &:checked { 
        color: red;
      }
    }
  }

  position: relative;
  label {
    padding-left: 28px;
    display: inline-flex;
    cursor: pointer;
    font-size: inherit;
    line-height: 24px;
    font-weight: inherit;
    svg {
      position: absolute;
      left: 0;
      top: 0;
    }
    .radioboxOutline {
      display: block;
    }
    .radioboxFill {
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
      .radioboxOutline {
        display: none;
      }
      .radioboxFill {
        display: block;
      }
    }
  }
`;
