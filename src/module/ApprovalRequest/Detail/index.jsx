import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import Input from '../../../components/Input';
import ButtonComponent from '../../../components/Button';
import ButtonAddComponent from '../../../components/Button/AddButton';
import DeleteButton from '../../../components/Button/DeleteButton';
import styled from "styled-components";
import '../Detail/style.css';
const Flex = styled.div`
    display: flex;
`;
function ApprovalRequestDetail(props, ref) {

  const { errors, register, handleSubmit, control, getValues, setValue } = useForm({
        validateCriteriaMode: 'all',
        mode: 'onChange',
        // validationSchema: schemaList(translate)
    });

    const handleAddMeal = () => {
        // setIsAddMealModalOpen(true);
    };
    return (
        <Flex className = "detail-data-wrap">
         <Flex className = "detail-table-data">
            {/* <form onSubmit={handleSubmit(onSubmit)}> */}
            <form >
                <div className="form-detail">
                    <div className="input-line-1">
                        <Input
                        id="param-name"
                        classname_input="input-user-name"
                        name="paramName"
                        inputTitle='Param Name'
                        hidden={true}
                        autoFocus={true}
                        autoComplete="off"
                        // onKeyDown={(e) => onPressEnterSearch(e)}
                        register={register()}
                        // errors={errors.paramName && errors.paramName.message}
                         />
                        <Input
                            classname_input="param-info"
                            name="paramInfo"
                            inputTitle='Param Info'
                            hidden={true}
                            autoComplete="off"
                            // onKeyDown={(e) => onPressEnterSearch(e)}
                            register={register()}
                            // errors={errors.paramInfo && errors.paramInfo.message}
                        />
                    </div>
                    
                    <div className="input-line-2">
                        <Input
                        id="param-name"
                        classname_input="input-user-name"
                        name="paramName"
                        inputTitle='Param Name'
                        hidden={true}
                        autoFocus={true}
                        autoComplete="off"
                        // onKeyDown={(e) => onPressEnterSearch(e)}
                        register={register()}
                        // errors={errors.paramName && errors.paramName.message}
                        />
                        <Input
                            classname_input="param-info"
                            name="paramInfo"
                            inputTitle='Param Info'
                            hidden={true}
                            autoComplete="off"
                            // onKeyDown={(e) => onPressEnterSearch(e)}
                            register={register()}
                            // errors={errors.paramInfo && errors.paramInfo.message}
                        />
                    </div>
                </div>
                <Flex className="button-flex">
                    <ButtonAddComponent
                    ClassName="button-add"
                    text='Approval'
                    onClick={handleAddMeal}
                    />
                    <DeleteButton
                    ClassName="button-add"
                    text='Reject'
                    onClick={handleAddMeal}
                    />
                </Flex>
                
            </form>
        </Flex>

     </Flex>
    );
}

export default ApprovalRequestDetail