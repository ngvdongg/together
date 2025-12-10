import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { Controller, useForm } from 'react-hook-form';
import TableHome from '../../../components/TableHome';
import column from './column';
import Input from '../../../components/Input';
import ButtonComponent from '../../../components/Button';
import ButtonAddComponent from '../../../components/Button/AddButton';

import SelectBox from '../../../components/SelectBox';
import '../List/style.css';
import styled from "styled-components";
import AddParamModal from '../Modal/AddParamModal';
const Flex = styled.div`
    display: flex;
`;
const SystemConfig = (props) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState('');
  const [isAddMealModalOpen, setIsAddMealModalOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(1);
  const [currentSize, setCurrentSize] = useState(10);
  const [userList, setUserList] = useState([]);
  // Get today's date as default
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setFilterDate(today);
    fetchMeals(today);
  }, []);
  const { errors, register, handleSubmit, control, getValues, setValue } = useForm({
        validateCriteriaMode: 'all',
        mode: 'onChange',
        // validationSchema: schemaList(translate)
    });
  const statusList = [
        { id: '2', value: "All" },
        { id: '0', value: "Inactive" },
        { id: '1', value: "Active" }
    ];
   // Mock data - Replace with API call in production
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

  const fetchMeals = async (date) => {
    setLoading(true);

    setTimeout(() => {
      setMeals(mockMeals);
      setLoading(false);
    }, 300);
  };

  const handleSearch = () => {
    if (filterDate) {
      fetchMeals(filterDate);
    }
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleAddMeal = () => {
    setIsAddMealModalOpen(true);
  };

  const handleSaveMeal = (mealData) => {
    // Create new meal
    const newMeal = {
      id: meals.length > 0 ? Math.max(...meals.map(m => m.id)) + 1 : 1,
      stt: meals.length + 1,
      mealsName: mealData.mealsName,
      restaurant: mealData.restaurant,
      note: '',
    };

    // Add to meals list
    setMeals([...meals, newMeal]);
  };

  const rowSelection = {
    // selectedRowKeys: deleteIds,
    // onChange: (selectedRowKeys) => {
    //   setDeleteIds([...selectedRowKeys]);
    // }
  };

  const onChangeSizePage = (pageIndex, PageSize) => {
    handleDataPage(pageIndex, PageSize);
  };

  const handleChangePage = (pageIndex) => {
      handleDataPage(pageIndex.page, currentSize);
  };

  const handleDataPage = (page, PageSize) => {
    if (dataSource.length < 1) {
        return;
    }
    setPageIndex(page);
    setCurrentSize(PageSize);
  };
  return (

     <Flex className = "data-wrap">
        <Flex className = "search-table-data">
            {/* <form onSubmit={handleSubmit(onSubmit)}> */}
            <form >
                <Flex className="form-search">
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
                    <ButtonComponent
                        ClassName="button-search"
                        text='Search'
                        // onClick={handleSubmit(onSubmit)}
                    />
                    <ButtonAddComponent
                      ClassName="button-add"
                      text='Add Param'
                      onClick={handleAddMeal}
                    />
                </Flex>
                {/* <Controller
                    as={<SelectBox />}
                    name="status"
                    data={statusList}
                    defaultValue={''}
                    class_selectbox="selectbox-status"
                    textvalue='Status'
                    control={control}
                /> */}
               
                
                <AddParamModal
                  // isOpen={isAddMealModalOpen}
                  isOpen={isAddMealModalOpen}
                  onClose={() => setIsAddMealModalOpen(false)}
                  onSave={handleSaveMeal}
                />
            </form>
        </Flex>

        <TableHome
          className="table-data-list"
          tableLayout="fixed"
          scroll={{ x: true }}
          marginTop="24px"
          columns={column({ ...props })}
          loading={false}
          showPagination={mockMeals.length > 0 ? true : false}
          data={mockMeals}
          rowSelection={rowSelection}
          bordered={true}
          page={pageIndex}
          pageSize={currentSize}
          total={mockMeals.length}
          onChangeSizePage={(page, size) => onChangeSizePage(page, size)}
          onChangePage={(page) => handleChangePage(page)}
       />
     </Flex>
    

  );
    // <div className="system-config-container">
    //   <nav className="system-config-nav">
    //     <div className="nav-content">
    //       <div className="nav-left">
    //         <button onClick={handleBackToDashboard} className="back-button">
    //           ← Back to Dashboard
    //         </button>
    //         <h1 className="nav-logo">System Config - List Meals Today</h1>
    //       </div>
    //       <div className="nav-user">
    //         <span>Welcome, {user?.name || user?.username || user?.email || 'User'}</span>
    //         <button onClick={handleLogout} className="logout-button">
    //           Logout
    //         </button>
    //       </div>
    //     </div>
    //   </nav>

    //   <main className="system-config-main">
    //     <div className="system-config-content">
    //       <div className="meals-header">
    //         <div className="filter-section">
    //           <label htmlFor="filterDate">Days:</label>
    //           <input
    //             type="date"
    //             id="filterDate"
    //             value={filterDate}
    //             onChange={(e) => setFilterDate(e.target.value)}
    //             onKeyPress={(e) => {
    //               if (e.key === 'Enter') {
    //                 handleSearch();
    //               }
    //             }}
    //             className="date-input"
    //           />
    //           <button className="search-button" onClick={handleSearch}>
    //             Search
    //           </button>
    //         </div>
    //         <button className="add-meal-button" onClick={handleAddMeal}>
    //           Add Meals
    //         </button>
    //       </div>

    //       {loading ? (
    //         <div className="loading">Loading meals...</div>
    //       ) : (
    //         <div className="meals-table-container">
    //           <table className="meals-table">
    //             <thead>
    //               <tr>
    //                 <th>STT</th>
    //                 <th>Meals name</th>
    //                 <th>Restaurant</th>
    //                 <th>Note</th>
    //               </tr>
    //             </thead>
    //             <tbody>
    //               {meals.length === 0 ? (
    //                 <tr>
    //                   <td colSpan="4" className="no-data">
    //                     No meals found for this date
    //                   </td>
    //                 </tr>
    //               ) : (
    //                 meals.map((meal) => (
    //                   <tr key={meal.id}>
    //                     <td>{meal.stt}</td>
    //                     <td>{meal.mealsName}</td>
    //                     <td>{meal.restaurant}</td>
    //                     <td>{meal.note || '-'}</td>
    //                   </tr>
    //                 ))
    //               )}
    //             </tbody>
    //           </table>
    //         </div>
    //       )}
    //     </div>
    //   </main>

    //   <AddMealModal
    //     isOpen={isAddMealModalOpen}
    //     onClose={() => setIsAddMealModalOpen(false)}
    //     onSave={handleSaveMeal}
    //   />
    // </div>
};

export default SystemConfig;

