import React, { Component, forwardRef } from 'react';
import styles from './index.css';
import styled from 'styled-components';

const SanHead = styled.div`
  font-size: 16px;
  line-height: 16px;
  letter-spacing: -0.64px;
`;
const SanText = styled.div`
  color: #333;
  font-weight: 500;
  font-size: 14px;
  white-space: nowrap;
`;

const Input = forwardRef(({
  inputTitle,
  hidden,
  type,
  text,
  Width,
  maxLength,
  Margin,
  classname_input,
  disable = false,
  // register,
  defaultValue,
  name,
  min,
  max,
  value,
  onChange = () => {},
  errors,
  ...props
}, ref ) => {
  const titleDisable = disable ? styles.titleDisable : '';
  return (
    <div
      style={{ width: Width, margin: Margin }}
      className={`${styles.inputText} input_Text ${classname_input}`}
    >
      <SanText className={`${styles.inputTitle} ${titleDisable}`}>
        {inputTitle}
        <b hidden={hidden}>*</b>
      </SanText>
      <input
        disabled={disable}
        className='inputfield'
        type={type}
        value={value}
        defaultValue={defaultValue}
        pattern="\d*"
        onKeyPress={e => {
          if ((e.target.value + '').length > maxLength) {
            e.preventDefault();
          }
        }}
        ref={ref}
        maxLength={maxLength}
        onChange={e => {
          const newVal = e.target.value.replace(/^\s+/g, '');
          e.target.value = newVal;
          onChange(e);
        }}
        name={name}
        {...props}
      />
      {errors ? <div className="error">{errors}</div> : null}

      <SanHead className={styles.text} hidden={!disable}>
        {text}
      </SanHead>
    </div>
  );
});

export default Input;
