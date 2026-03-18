import React from "react";

const StorePerformance = ({stores}) => {

return(

<div className="bg-white shadow-md p-6 rounded-lg mt-6">

<h2 className="text-xl font-semibold mb-4">
Store Performance
</h2>

<table className="w-full">

<thead>
<tr>
<th className="text-left">Store</th>
<th className="text-right">Revenue</th>
</tr>
</thead>

<tbody>

{stores.map((store,i)=>(
<tr key={i}>
<td>{store.name}</td>
<td className="text-right">₹{store.revenue}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}

export default StorePerformance