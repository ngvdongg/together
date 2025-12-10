// import vn from 'date-fns/locale/vn'; // the locale you want
// import moment from 'moment';
import React, {useRef, forwardRef} from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import { CalendarOutlined } from '@ant-design/icons';
import 'react-datepicker/dist/react-datepicker.css';
import styled from 'styled-components';
import './style.css';

// registerLocale('vn', vn);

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

const dateKo = ['yyyy-MM-dd', 'yyyyMMdd', 'dd-MM-yyyy', 'ddMMyyyy'];
const dateEn = ['dd-MM-yyyy', 'ddMMyyyy', 'yyyy-MM-dd', 'yyyyMMdd'];

const DatePickerInput = forwardRef(({
  idDatePicker,
  inputTitle,
  required,
  classname_input,
  disable = false,
  // register,
  name,
  value,
  defaultValue,
  dateFormat = dateKo,
  onChange = () => { },
  onBlur = () => { },
  errors,
  style,
  placeholder = 'YYYY-MM-DD',
  // locale,
  dropdownClassName,
  inputReadOnly,
  todayButton = 'Today',
  // locale = 'ko',
  // code = 'ko',
  isClearable = true,
  ...props
}, ref ) => {
  return (
    <div
      style={{ ...style }}
      className={`date-pk-container ${classname_input}`}
    >
      <SanText className={'inputTitle'}>
        {inputTitle}
        {required && <p style={{ color: 'red', height: '0px' }}>*</p>}
      </SanText>
      <DatePicker
        showYearDropdown={false}
        todayButton={todayButton}
        dropdownMode="select"
        dateFormat={dateEn}
        // locale={locale}
        selected={value ? new Date(value) : null}
        inputReadOnly={inputReadOnly}
        dropdownClassName={dropdownClassName}
        disabled={disable}
        isClearable={isClearable}
        size="100px"
        className={'inputfield'}
        defaultValue={defaultValue}
        ref={ref}
        onChange={e => {
          onChange(e);
        }}
        onBlur={() => onBlur()}
        name={name}
        {...props}
        format={dateFormat}
        placeholderText={placeholder}
        id={idDatePicker}
      />
      
      {errors ? <div className="error">{errors}</div> : null}
      {/* <SanHead className={'text'} hidden={!disable}>
        {value && moment(value).format(dateFormat[0])}
      </SanHead> */}
    </div>
  );
});

export default DatePickerInput;
