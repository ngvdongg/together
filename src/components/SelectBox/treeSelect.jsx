import React, { Component } from 'react';
import styled from 'styled-components';

import './style.scss';
import { TreeSelect } from 'antd';
const SanText = styled.div`
font-family: HyundaiSansTextKR;
font-size: 14px;
line-height: 17px;
letter-spacing: 0;
`;


function onBlur() {
	// console.log('blur');
}

function onFocus() {
	// console.log('focus');
}

function onSearch(val) {
	// console.log('search:', val);
}

// export default ({
//
//                 }) => {
//   let [ value, setData ] = useState(3);
//   useEffect(() => {
//
//   }, [])
//
//   setData(4)
// }

export default ({
	textvalue,
	class_selectbox,
	requirefield = false,
	defaultValue,
	onChange = () => { },
	placeholder = '',
	data = [],
	name,
	errors,
	...props
}) => {
	return (
		<div className={`select-box-wrap ${class_selectbox}`}>
			<SanText className="title">
				{textvalue} <b hidden={!requirefield}>*</b>
			</SanText>
			<TreeSelect
				suffixIcon={<img src="/Images/Component 62 – 68.svg" />}
				style={{ width: '100%' }}
				dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
				treeData={data}
				placeholder={placeholder}
				treeDefaultExpandAll
				onChange={onChange}
				defaultValue={defaultValue}
				name={name}
				{...props}
			/>
			{errors ? <div className="error">{errors}</div> : null}
		</div>
	);
};
