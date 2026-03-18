import React from "react";

const SalesCards = ({sales}) => {

return(

<div className="grid grid-cols-1 md:grid-cols-4 gap-6">

<div className="bg-white shadow-lg p-6 rounded-xl">
<p className="text-gray-500">Total Sales</p>
<h2 className="text-3xl font-bold">₹{sales.total}</h2>
</div>

<div className="bg-white shadow-lg p-6 rounded-xl">
<p className="text-gray-500">Daily Revenue</p>
<h2 className="text-3xl font-bold">₹{sales.daily}</h2>
</div>

<div className="bg-white shadow-lg p-6 rounded-xl">
<p className="text-gray-500">Stores</p>
<h2 className="text-3xl font-bold">{sales.stores}</h2>
</div>

<div className="bg-white shadow-lg p-6 rounded-xl">
<p className="text-gray-500">Employees</p>
<h2 className="text-3xl font-bold">{sales.employees}</h2>
</div>

</div>

)

}

export default SalesCards