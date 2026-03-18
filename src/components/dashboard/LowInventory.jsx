import React from "react";

const LowInventory = ({items}) => {

const getColor=(stock)=>{

if(stock <5) return "red"
if(stock <10) return "orange"

return "black"
}

return(

<div className="bg-white shadow-md p-6 rounded-lg mt-6">

<h2 className="text-xl font-semibold mb-4">
Low Inventory
</h2>

<table className="w-full">

<thead>
<tr>
<th className="text-left">Product</th>
<th className="text-right">Stock</th>
</tr>
</thead>

<tbody>

{items.map((item,i)=>(
<tr key={i}>

<td>{item.name}</td>

<td
className="text-right"
style={{color:getColor(item.stock)}}
>
{item.stock}
</td>

</tr>
))}

</tbody>

</table>

</div>

)

}

export default LowInventory