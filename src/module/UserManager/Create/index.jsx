import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import dayjs from "dayjs";
import Input from '../../../components/Input';
import ButtonComponent from '../../../components/Button';
import ButtonAddComponent from '../../../components/Button/AddButton';
import DeleteButton from '../../../components/Button/DeleteButton';
import DatePickerInput from '../../../components/DatePickerInput'
import TextArea from '../../../components/TextArea'
import styled from "styled-components";
import '../Create/style.css';
const Flex = styled.div`
    display: flex;
`;
function CreateUserManager(props, ref) {

  const { errors, register, handleSubmit, control, getValues, setValue } = useForm({
        validateCriteriaMode: 'all',
        mode: 'onChange',
        // validationSchema: schemaList(translate)
    });
  const [startDate, setStartDate] = useState(null);
  const navigate = useNavigate();

    const handleAddMeal = () => {
        // setIsAddMealModalOpen(true);
    };
    /**
   * Handle data date before display and validate.
   */
  const onChangeDate = (value) => {
    if (value) {
    //   if (dayjs(value).diff(dayjs(), 'days') >= 0) {
    //     clearError('startDate');
    //   } else {
    //     setError('startDate', 'string', 'error');
    //   }
        const dateObj = new Date(value);
        setStartDate(dayjs(dateObj).format('YYYY-MM-DD'));
      
    } else {
      setStartDate(null);
    //   clearError('startDate');
    }
  };

  const handleCancel = () => {
     navigate('/user-manager');
  }

   const handleSubmitUser = () => {
     navigate('/user-manager');
  }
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
                        inputTitle='User Name'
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
                            inputTitle='User Info'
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
                        inputTitle='Mobile'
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
                            inputTitle='Team'
                            hidden={true}
                            autoComplete="off"
                            // onKeyDown={(e) => onPressEnterSearch(e)}
                            register={register()}
                            // errors={errors.paramInfo && errors.paramInfo.message}
                        />
                         <DatePickerInput
                            idDatePicker="user-create-start-date"
                            inputTitle="Date join"
                            classname_input="modal-create-input-start-date"
                            required={true}
                            name="startDate"
                            value={startDate}
                            autoComplete="off"
                            register={register()}
                            // onBlur={() => validateDate()}
                            todayButton="Today"
                            onChange={(value) => onChangeDate(value)}
                            // errors={errors.startDate && errors.startDate.message}
                            hasIcon={true}
                        />
                    </div>
                    <div className="input-line-3">
                        <TextArea
                            name="note"
                            textTitle='Note'
                            hidden={true}
                            disabled={false}
                            autoComplete="off"
                            maxWidth="490px"
                            ClassNameTextarea="event-modal-param-note"
                            register={register()}
                            // errors={errors.description && errors.description.message}
                            />
                    </div>
                </div>
                <Flex className="button-flex">
                     <DeleteButton
                    ClassName="button-cancel"
                    text='Cancel'
                    onClick={handleCancel}
                    />
                    <ButtonAddComponent
                    ClassName="button-add"
                    text='Submit'
                    onClick={handleSubmitUser}
                    />
                   
                </Flex>
                
            </form>
        </Flex>

     </Flex>
    );
}

export default CreateUserManager