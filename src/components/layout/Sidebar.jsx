import React from "react";

const Sidebar = () => {

return(

<div className="w-64 bg-gray-900 text-white min-h-screen p-5">

<h2 className="text-2xl font-bold mb-8">
Retail Admin
</h2>

<ul className="space-y-4">

<li className="hover:text-gray-300 cursor-pointer">
Dashboard
</li>

<li className="hover:text-gray-300 cursor-pointer">
Inventory Reports
</li>

<li className="hover:text-gray-300 cursor-pointer">
Store Management
</li>

<li className="hover:text-gray-300 cursor-pointer">
Employees
</li>

<li className="hover:text-gray-300 cursor-pointer">
Pricing Updates
</li>

</ul>

</div>

)

}

export default Sidebar