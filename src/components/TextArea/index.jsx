import { forwardRef } from 'react';
import './style.css';

const TextArea = forwardRef(({
  textTitle,
  ClassNameTextarea,
  name,
  id,
  row,
  value,
  // register,
  width = '100%',
  height = '',
  minHeight,
  maxLength,
  maxWidth,
  errors,
  onBlur = () => { },
  onChange = () => { },
  hidden = true,
  disabled = false,
  defaultValue,
}, ref ) => {
  const style = { width: width, height: height, minHeight: minHeight ? minHeight : '', fontSize: '16px'
    ,maxWidth:maxWidth
   };
  return (
    <div className={`textarea ${ClassNameTextarea}`}>
      <span>
        {textTitle}
        <b className="error" hidden={hidden}>*</b>
      </span>
      <textarea
        className='textareafield'
        onBlur={(e) => onBlur(e)}
        rows={row ? row : ''}
        disabled={disabled}
        style={style}
        ref={ref}
        name={name}
        id={id}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        onChange={e => {
          onChange(e.currentTarget.value, e);
        }}
      ></textarea>
      {errors ? <div className="error" style={{ bottom: '-20px' }}>{errors}</div> : null}
    </div>
  );
});

export default TextArea;
