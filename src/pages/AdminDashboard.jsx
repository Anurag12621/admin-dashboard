import React from "react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import SalesCards from "../components/dashboard/SalesCards";
import SalesChart from "../components/dashboard/SalesChart";
import TopProducts from "../components/dashboard/TopProducts";
import LowInventory from "../components/dashboard/LowInventory";
import StorePerformance from "../components/dashboard/StorePerformance";
import EmployeeAccess from "../components/management/EmployeeAccess";
import PricingUpdates from "../components/management/PricingUpdates";

const AdminDashboard = () => {

const sales={
total:240000,
daily:18500,
stores:5,
employees:23
}

const products=[
{name:"Laptop",sales:120},
{name:"iPhone",sales:95},
{name:"Bluetooth Speaker",sales:80}
]

const inventory=[
{name:"USB Cable",stock:4},
{name:"Mouse",stock:8},
{name:"Keyboard",stock:2}
]

const stores=[
{name:"Patna Store",revenue:120000},
{name:"Delhi Store",revenue:95000},
{name:"Mumbai Store",revenue:80000}
]

const chartData={
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
datasets:[
{
label:"Sales",
data:[5000,7000,6000,9000,12000,15000,18000],
borderColor:"blue"
}
]
}

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 bg-gray-100 min-h-screen">

<Navbar/>

<div className="p-6">

<SalesCards sales={sales}/>

<SalesChart data={chartData}/>

<TopProducts products={products}/>

<LowInventory items={inventory}/>

<StorePerformance stores={stores}/>

<EmployeeAccess/>

<PricingUpdates/>

</div>

</div>

</div>

)

}

export default AdminDashboard