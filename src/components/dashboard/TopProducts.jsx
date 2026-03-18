import React from "react";

const TopProducts = ({products}) => {

return(

<div className="bg-white shadow-md p-6 rounded-lg mt-6">

<h2 className="text-xl font-semibold mb-4">
Top Products
</h2>

<table className="w-full">

<thead>
<tr>
<th className="text-left">Product</th>
<th className="text-right">Sales</th>
</tr>
</thead>

<tbody>

{products.map((p,i)=>(
<tr key={i}>
<td>{p.name}</td>
<td className="text-right">{p.sales}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}

export default TopProducts