import { useState } from "react";
import axios from "axios";


function PrescriptionForm(){

    const [diagnosis,setDiagnosis] = useState("");

    const [medicine,setMedicine] = useState({
        medicine_name:"",
        dosage:"",
        duration:"",
        instructions:""
    });


    const [visit_id,setVisitId] = useState("");



    // AUTOMATIC MEDICINE GENERATION

    const generateMedicine = async()=>{

        try{

            const response = await axios.get(
                `http://localhost:5000/api/medicine/${diagnosis}`
            );


            setMedicine({

                medicine_name:
                response.data.medicine_name,

                dosage:
                response.data.dosage,

                duration:
                response.data.duration,

                instructions:
                response.data.instructions

            });


        }
        catch(error){

            console.log(error);

            alert("Medicine Not Found");

        }

    };





    // SAVE PRESCRIPTION

    const savePrescription = async()=>{


        try{

            await axios.post(
                "http://localhost:5000/api/prescriptions",
                {

                    visit_id:visit_id,

                    medicine_name:
                    medicine.medicine_name,

                    dosage:
                    medicine.dosage,

                    duration:
                    medicine.duration,

                    instructions:
                    medicine.instructions

                }
            );


            alert(
                "Prescription Saved Successfully"
            );


        }
        catch(error){

            console.log(error);

            alert(
                "Error Saving Prescription"
            );

        }

    };




return(

<div>

<h2>
Prescription Generation
</h2>


<label>
Visit ID
</label>

<br/>

<input

type="number"

value={visit_id}

onChange={(e)=>
setVisitId(e.target.value)
}

/>


<br/><br/>



<label>
Diagnosis / Patient Issue
</label>

<br/>


<input

type="text"

placeholder="Example: Fever"

value={diagnosis}

onChange={(e)=>
setDiagnosis(e.target.value)
}

/>


<br/><br/>


<button onClick={generateMedicine}>

Generate Medicine

</button>


<hr/>


<h3>
Medicine Details
</h3>



<label>
Medicine Name
</label>

<br/>

<input

value={medicine.medicine_name}

onChange={(e)=>
setMedicine({
...medicine,
medicine_name:e.target.value
})
}

/>


<br/><br/>




<label>
Dosage
</label>

<br/>

<input

value={medicine.dosage}

onChange={(e)=>
setMedicine({
...medicine,
dosage:e.target.value
})
}

/>



<br/><br/>




<label>
Duration
</label>

<br/>

<input

value={medicine.duration}

onChange={(e)=>
setMedicine({
...medicine,
duration:e.target.value
})
}

/>



<br/><br/>




<label>
Instructions
</label>

<br/>

<textarea

value={medicine.instructions}

onChange={(e)=>
setMedicine({
...medicine,
instructions:e.target.value
})
}

/>



<br/><br/>


<button onClick={savePrescription}>

Save Prescription

</button>


</div>


);


}


export default PrescriptionForm;