import React from 'react';
import { Button } from 'antd';
import styled from 'styled-components';
import './index.css';

const Wrap = styled.div`
  height: fit-content;
  button {
    height: 100%;
    padding: 8px 20px !important;
    background: linear-gradient(135deg, #e7e9f1ff 0%, #7b837aff 100%) !important;
    color: white !important;
    border: none !important;
    border-radius: 6px !important;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    white-space: nowrap;
  }
`;
export default (
  {
    id,
    type = 'default',
    text,
    Background,
    Color,
    Padding,
    disabled,
    Border,
    ClassName,
    Width,
    autoFocus,
    onClick = () => {},
    ...props
  }  
) => {  
  return (
    <Wrap className={`button-component ${ClassName}`}>
      <Button
        id = {id}
        autoFocus = {autoFocus}
        style={{
          borderRadius: 0,
          padding: Padding,
          background: Background,
          color: Color,
          border: Border,
          width:Width,
        }}
        type={type}
        disabled={disabled}
        onClick={onClick}
        {...props}
      >
        {text}
      </Button>
    </Wrap>
  );
};
