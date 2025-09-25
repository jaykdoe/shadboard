import React from 'react';
import styled from 'styled-components';

const SlowSwitch = ({checked, onChange, id}: any) => {
  return (
    <StyledWrapper>
      <div className="checkbox">
        <input type="checkbox"
            checked={checked}
            onChange={onChange}
            id={id}
        />
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .checkbox input[type="checkbox"] {
    background-image:
      -webkit-linear-gradient(hsla(0, 0%, 0%, 0.1), hsla(0, 0%, 100%, 0.1)),
      -webkit-linear-gradient(left, #f66 50%, #6f6 50%);
    background-size:
      200% 100%,
      200% 100%;
    background-position:
      0 0,
      25px 0;
    border-radius: 25px;
    box-shadow:
      inset 0 1px 5px hsla(0, 0%, 0%, 0.5),
      inset 0 0 10px hsla(0, 0%, 0%, 0.5),
      0 0 0 1px hsla(0, 0%, 0%, 0.1),
      0 -1px 2px 2px hsla(0, 0%, 0%, 0.25),
      0 2px 2px 5px hsla(0, 0%, 100%, 0.75);
    cursor: pointer;
    height: 50px;
    padding-right: 25px;
    width: 100px;
    -webkit-appearance: none;
    -webkit-transition: 1s;
  }

  .checkbox input[type="checkbox"]:after {
    background-color: #eee;
    background-image: -webkit-linear-gradient(
      hsla(0, 0%, 100%, 0.1),
      hsla(0, 0%, 0%, 0.1)
    );
    border-radius: 25px;
    box-shadow:
      inset 0 1px 1px 1px hsla(0, 0%, 100%, 1),
      inset 0 -1px 1px 1px hsla(0, 0%, 0%, 0.25),
      0 0 0 1px hsla(0, 0%, 0%, 0.2),
      2px 0px 10px 0px hsla(0, 0%, 0%, 0.5),
      -2px 0px 10px 0px hsla(0, 0%, 0%, 0.5);
    content: "";
    display: block;
    height: 50px;
    width: 50px;
  }

  .checkbox input[type="checkbox"]:checked {
    background-position:
      0 0,
      75px 0;
    padding-left: 50px;
    padding-right: 0;
  }`;

export default SlowSwitch;
