import { styled } from "styled-components";

export const NestedDropdown = styled.div`
  &.focus {
    z-index: 11;
  }
  .drop-arrow {
    position: absolute;
    top: 11px;
    z-index: 1;
    right: 10px;
    pointer-events: none;
  }
  .nested-val-box {
    margin-top: 3px;
    position: absolute;
    top: 44px;
    left: 0;
    right: 0;
    background: #fff;
    z-index: 11;
    max-height: 220px;
    border: 1px solid rgba(96, 97, 97, 0.2);
    border-radius: 0;
    overflow: hidden;
    overflow-y: auto;
    label {
      padding-left: 0;
      padding-right: 28px;
      width: 100%;
      svg {
        right: 0;
        left: auto;
      }
    }
  }

  .plus {
    position: absolute;
    width: 24px;
    height: 24px;
    z-index: 1;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    &.open {
      .line-2 {
        display: none;
      }
    }
  }
  .line-1,
  .line-2 {
    position: absolute;
    z-index: 1;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    background-color: #838383;
  }
  .line-1 {
    width: 14px;
    height: 2px;
  }
  .line-2 {
    width: 2px;
    height: 14px;
  }
  .parent-item {
    border-top: 1px solid rgba(96, 97, 97, 0.2);
    &:first-child {
      border-top: none;
    }
  }
  .child-item {
    padding-left: 2.25rem;
    padding-bottom: 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    &.hidden {
      display: none;
    }
    label {
      color: #838383;
    }
  }
`;
