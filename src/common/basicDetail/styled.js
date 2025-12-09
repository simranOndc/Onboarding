import styled from "styled-components";

export const BasicInfoBox = styled.div`
  .firstScreenWrap,
  .secondScreenWrap,
  .thirdScreenWrap,
  .fourthScreenWrap {
    display: none;
  }
  .role-info-2 {
    a {
      color: #2165cc;
      text-decoration: underline;
    }
  }
  .step-1 {
    .firstScreenWrap {
      display: block;
    }
  }
  .step-2 {
    .secondScreenWrap {
      display: block;
    }
  }
  .step-3 {
    .thirdScreenWrap {
      display: block;
    }
  }
  .step-4 {
    .fourthScreenWrap {
      display: block;
    }
  }
`;
