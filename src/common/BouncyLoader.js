import React from "react";
import styled from "styled-components";
const Container = styled.div`
  text-align: center;
  background: #fff;
  & > div {
    width: 30px;
    height: 30px;
    background-color: ${(p) => p.dotColor || "#24B4B3"};
    margin-right: 5px;
    border-radius: 100%;
    display: inline-block;
    -webkit-animation: sk-bouncedelay 1.4s infinite ease-in-out both;
    animation: sk-bouncedelay 1.4s infinite ease-in-out both;
  }
  .bounce1 {
    -webkit-animation-delay: -0.32s;
    animation-delay: -0.32s;
  }

  .bounce2 {
    -webkit-animation-delay: -0.16s;
    animation-delay: -0.16s;
  }

  @-webkit-keyframes sk-bouncedelay {
    0%,
    80%,
    100% {
      -webkit-transform: scale(0);
    }
    40% {
      -webkit-transform: scale(1);
    }
  }

  @keyframes sk-bouncedelay {
    0%,
    80%,
    100% {
      -webkit-transform: scale(0);
      transform: scale(0);
    }
    40% {
      -webkit-transform: scale(1);
      transform: scale(1);
    }
  }
  &.fullpage {
    position: fixed;
    width: 100vw;
    height: 100vh;
    z-index: 999999;
    background: ${(_) => _?.bg || "#fff"};
    left: 0;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

function BouncyLoader({ dotColor, fullpage, bg, className }) {
  return (
    <Container
      bg={bg}
      dotColor={dotColor}
      className={`${className} ${fullpage ? "fullpage" : ""}`}
    >
      <div className="bounce1"></div>
      <div className="bounce2"></div>
      <div className="bounce3"></div>
    </Container>
  );
}

export default BouncyLoader;
