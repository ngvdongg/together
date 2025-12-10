import React, { useState, useEffect, navigate } from 'react';
import { useNavigate  } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import Input from '../../../components/Input';
import ButtonComponent from '../../../components/Button';
import ButtonAddComponent from '../../../components/Button/AddButton';
import DeleteButton from '../../../components/Button/DeleteButton';
import styled from "styled-components";
import '../Detail/style.css';
import TableHome from '../../../components/TableHome';
import TextField from '../../../components/TextField';
import column from './column';
const Flex = styled.div`
    display: flex;
`;
function ApprovalRequestDetail(props, ref) {

  const { errors, register, handleSubmit, control, getValues, setValue } = useForm({
        validateCriteriaMode: 'all',
        mode: 'onChange',
        // validationSchema: schemaList(translate)
    });
    const navigate = useNavigate();
     const [pageIndex, setPageIndex] = useState(1);
    const [currentSize, setCurrentSize] = useState(10);
    const mockMeals = [
      {
        id: 1,
        no: 1,
        paramName: 'Bun cha123123',
        paramInfo: 'Quan Bun Cha Hang Manh',
        note: 'Special sauce',
      },
      {
        id: 2,
        no: 2,
        paramName: 'Pho Bo',
        paramInfo: 'Pho Gia Truyen',
        note: 'Extra beef',
      },
      {
        id: 3,
        no: 3,
        paramName: 'Com tam',
        paramInfo: 'Com Tam Ba Ghien',
        note: '',
      },
      {
        id: 4,
        no: 4,
        paramName: 'Banh mi',
        paramInfo: 'Banh Mi Phuong',
        note: 'No chili',
      },
    ];

    const handleBack = () => {
        navigate(`/room`);
    };

    const handleAddMember= () =>{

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
                        classname_input="input-detail-room"
                        name="paramName"
                        inputTitle='Room Name'
                        hidden={true}
                        autoFocus={false}
                        autoComplete="off"
                        disabled={true}
                        // onKeyDown={(e) => onPressEnterSearch(e)}
                        register={register()}
                        // errors={errors.paramName && errors.paramName.message}
                         />
                        <Input
                            classname_input="input-detail-room"
                            name="paramInfo"
                            inputTitle='Room Info'
                            hidden={true}
                            autoComplete="off"
                             disabled={true}
                            // onKeyDown={(e) => onPressEnterSearch(e)}
                            register={register()}
                            // errors={errors.paramInfo && errors.paramInfo.message}
                        />
                    </div>
                    
                    <div className="input-line-2">
                        <Input
                        id="param-name"
                        classname_input="input-detail-room"
                        name="paramName"
                        inputTitle='Count member'
                        hidden={true}
                        autoFocus={true}
                        autoComplete="off"
                         disabled={true}
                        // onKeyDown={(e) => onPressEnterSearch(e)}
                        register={register()}
                        // errors={errors.paramName && errors.paramName.message}
                        />
                        <Input
                            classname_input="input-detail-room"
                            name="paramInfo"
                            inputTitle='Total debt'
                            hidden={true}
                            autoComplete="off"
                             disabled={true}
                            // onKeyDown={(e) => onPressEnterSearch(e)}
                            register={register()}
                            // errors={errors.paramInfo && errors.paramInfo.message}
                        />
                    </div>
                </div>
                <Flex className="button-flex">
                    <ButtonAddComponent
                    ClassName="button-back"
                    text='Back'
                    onClick={handleBack}
                    />
                    <ButtonAddComponent
                    ClassName="button-back"
                    text='Add member'
                    onClick={handleAddMember}
                    />
                    
                </Flex>
            </form>
        </Flex>
        
        <div>List Member In Room</div>
         <TableHome
                  className="table-data-list"
                  tableLayout="fixed"
                  scroll={{ x: true }}
                  marginTop="24px"
                  columns={column({ ...props })}
                  loading={false}
                  showPagination={mockMeals.length > 0 ? true : false}
                  data={mockMeals}
                  bordered={true}
                  page={pageIndex}
                  pageSize={currentSize}
                  total={mockMeals.length}
                  onChangeSizePage={(page, size) => onChangeSizePage(page, size)}
                  onChangePage={(page) => handleChangePage(page)}
               />
     </Flex>
    );
}

export default ApprovalRequestDetail