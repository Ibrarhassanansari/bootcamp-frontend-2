import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import IncomeOverview from "../../components/Income/IncomeOverview";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPath";
import Modal from "../../components/Modal";
import AddIncomeForm from "../../components/Income/AddIncomeForm";

const Income = () => {
  const [incomeData, setIncomeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openAddIncomeModel, setOpenAddIncomeModel] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });

  //Get Income Details
  const fatchIncomeDetails = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosInstance.get(
        `${API_PATHS.INCOME.GET_ALL_INCOME}`,
      );
      if (response.data) {
        setIncomeData(response.data);
      }
    } catch (error) {
      console.log("Something went wrong. Please try again", error);
    } finally {
      setLoading(false);
    }
  };

  //Handle Add Income
  const handleAddIncome = async () => {};

  //Delete Income
  const deleteIncome = async () => {};

  //Handle Download details
  const handleDownloadIncomeDetails = async () => {};

  useEffect(()=>{
fatchIncomeDetails()
    return ()=>{}
  },[])


  return (
    <DashboardLayout activeMenu={"Income"}>
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div className="">
            <IncomeOverview
              transactions={incomeData}
              onAddIncome={() => {
                return setOpenAddIncomeModel(true);
              }}
            />
          </div>
        </div>
        <Modal
         isOpen={openAddIncomeModel} 
         onClose={()=>{return setOpenAddIncomeModel(false)}}
         title="Add Income"
         >
         <div>
          <AddIncomeForm onAddIncome={handleAddIncome} />
         </div>
         </Modal>
         
      </div>
    </DashboardLayout>
  );
};

export default Income;
