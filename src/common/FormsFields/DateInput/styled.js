import styled from "styled-components";

export const DatePickerStyle = styled.div`
  margin-bottom: 24px;
  &.ondc-error {
    input {
      border: 1px solid rgba(225, 46, 46, 1);
    }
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
    &:focus {
      border-color: #00aeef;
    }
  }

  .react-datepicker-wrapper {
    width: 100%;
  }
  .react-datepicker-popper {
    z-index: 11;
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
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }

  .ondc-required {
    color: #e12e2e;
    top: -0.3em;
  }
  &.active {
    label {
      transform: translateY(-11px);
      z-index: 1;
      padding: 0 2px;
      top: 0;
    }
  }
  &.date-h-52 {
    input {
      height: 52px;
    }
  }
  &.date-h-36 {
    input {
      height: 36px;
    }
    span.absolute {
      top: 5px;
    }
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
`;
