import React, { Component, useState } from "react";
import styled from "styled-components";

import "./index.css";
import { Select } from "antd";
const { Option } = Select;
const SanText = styled.div`
  font-size: 14px;
  line-height: 17px;
  letter-spacing: 0;
`;

export default ({
  textvalue,
  class_selectbox,
  requirefield = false,
  defaultValue,
  onChange = () => {},
  onBlur = () => {},
  onFocus = () => {},
  onSearch = () => {},
  placeholder = "",
  data = [],
  name,
  errors,
  ...props
}) => {
  let [selectValue, setSelectValue] = useState(defaultValue);

  return (
    <div className={`select-box-wrap ${class_selectbox}`}>
      <SanText className="title">
        {textvalue} <b hidden={!requirefield}>*</b>
      </SanText>
      <Select
        // suffixIcon={<img src="/Images/Component 62 – 68.svg" />}
        className="select-box-field"
        showSearch
        style={{ width: '100%' }}
        placeholder={placeholder}
        optionFilterProp="children"
        defaultValue={defaultValue}
        onChange={(value, key) => {
          setSelectValue(value);
          onChange(value, key);
        }}
        // onFocus={() => {}}
        onFocus={onFocus}
        onBlur={onBlur}
        onSearch={onSearch}
        filterOption={(input, option) => {
          if (selectValue != '') {
            setSelectValue('');
          }
          return option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0;
        }}
        name={name}
        {...props}
        value = {selectValue}
      >
        {data.map(item => {
          return (
            <Option value={item.id} key={item.key}>
              {item.value}
            </Option>
          );
        })}
      </Select>
      {errors ? <div className="error">{errors}</div> : null}
    </div>
  );
};
