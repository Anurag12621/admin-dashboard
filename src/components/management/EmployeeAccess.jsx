import React from "react";

const EmployeeAccess = () => {

const employees=[
{name:"Ravi Kumar",role:"Cashier"},
{name:"Amit Singh",role:"Manager"},
{name:"Neha Sharma",role:"Admin"}
];

return(

<div className="bg-white shadow-md p-6 rounded-lg mt-6">

<h2 className="text-xl font-semibold mb-4">
Employee Access Control
</h2>

<table className="w-full">

<thead>
<tr>
<th className="text-left">Employee</th>
<th className="text-right">Role</th>
</tr>
</thead>

<tbody>

{employees.map((e,i)=>(
<tr key={i}>
<td>{e.name}</td>
<td className="text-right">{e.role}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}

export default EmployeeAccess