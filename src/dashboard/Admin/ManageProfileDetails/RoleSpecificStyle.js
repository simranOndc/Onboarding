import styled from "styled-components";

export const RoleSpecifiction = styled.div`
  .accordianTitle {
    h2 {
      width: 100%;
    }
    &.text-gray-500 {
      background-color: rgba(240, 240, 240, 0.2);
    }
  }
  .roleSpecific {
    button {
      h2 + svg {
        color: #00aeef;
        width: 24px;
        height: 24px;
        &.rotate-180 {
          transform: rotate(-180deg);
        }
      }
    }
  }
  .upload-cin-section {
    .ondc-file-infotext {
      @media (min-width: 768px) {
        white-space: nowrap;
      }
    }
    .cinNo {
      margin-bottom: 0;
      min-height: 54px;
      @media (min-width: 768px) {
        min-height: 82px;
      }
    }
  }

  .radio-w-title {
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
  }
`;
