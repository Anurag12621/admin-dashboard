import React from "react";
import {Line} from "react-chartjs-2";
import {
Chart as ChartJS,
LineElement,
CategoryScale,
LinearScale,
PointElement
} from "chart.js";

ChartJS.register(LineElement,CategoryScale,LinearScale,PointElement);

const SalesChart = ({data}) => {

return(

<div className="bg-white p-6 shadow-md rounded-lg mt-6">

<h2 className="text-xl font-semibold mb-4">
Sales Analytics
</h2>

<Line data={data}/>

</div>

)

}

export default SalesChart