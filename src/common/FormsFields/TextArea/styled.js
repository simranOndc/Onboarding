import styled from "styled-components";

export const TextAreaBox = styled.div`
  width: 100%;
  margin-bottom: 24px;
  background-color: #ffffff;

  &.mb-0 {
    margin-bottom: 0;
  }
    
    .lable-text{
      text-overflow: ellipsis;
      overflow:hidden;
      white-space:nowrap;
      display: block;
      max-width: 446px;
    }

  textarea {
    height: 120px;
    border: 1px solid rgba(97, 96, 96, 0.2);
    border-radius: 4px;
    width: 100%;
    font-size: 0.875rem;
    line-height: 1.5rem;
    color: #606161;
    padding: 11px 12px;
    background-color: #ffffff;
    resize: none;
    display: block;


    ~ label {
      font-size: 14px;
      line-height: 20px;
      left: 12px;
      top: 10px;
      position: absolute;
      transition: all 0.2s;
      cursor: text;
      color: rgba(96, 97, 97, 0.5);
      background-color: #ffffff;
      pointer-events: none;
      max-width: calc(100% - 50px);
     white-space: nowrap;
      align-items: center;
    }
    &:focus,
    &:focus-visible {
      border-color: #00aeef;
      outline: none;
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
  &.textarea-h-150 {
    textarea {
      height: 150px;
    }
  }
  &.disabled {
    textarea {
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
    textarea {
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
`;
