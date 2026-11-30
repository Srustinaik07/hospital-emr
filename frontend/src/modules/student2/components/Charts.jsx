import React from "react";

import {

Chart as ChartJS,

CategoryScale,

LinearScale,

BarElement,

Title,

Tooltip,

Legend

}

from "chart.js";


import {

Bar

}

from "react-chartjs-2";


ChartJS.register(

CategoryScale,

LinearScale,

BarElement,

Title,

Tooltip,

Legend

);



function Charts(){


const data={


labels:[


'Doctor 1',

'Doctor 2',

'Doctor 3'


],



datasets:[


{


label:'Appointments',


data:[


5,

8,

3


],


backgroundColor:[


'blue',

'green',

'orange'


]


}


]


};



return(


<div className="container mt-4">


<h2>

Doctor Wise Appointments

</h2>



<Bar

data={data}

/>



</div>



);


}



export default Charts;