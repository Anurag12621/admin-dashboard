import React from "react";

const PricingUpdates = () => {

const products=[
{name:"Laptop",price:70000},
{name:"iPhone",price:90000},
{name:"Headphones",price:2500}
];

return(

<div className="bg-white shadow-md p-6 rounded-lg mt-6">

<h2 className="text-xl font-semibold mb-4">
Pricing Updates
</h2>

<table className="w-full">

<thead>
<tr>
<th className="text-left">Product</th>
<th className="text-right">Price</th>
</tr>
</thead>

<tbody>

{products.map((p,i)=>(
<tr key={i}>
<td>{p.name}</td>
<td className="text-right">₹{p.price}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}

export default PricingUpdates