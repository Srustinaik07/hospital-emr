const API = "http://localhost:5000/api";

// ======================
// Add Patient
// ======================
async function addPatient() {
    try {
        const data = {
            first_name: document.getElementById("first_name").value,
            last_name: document.getElementById("last_name").value,
            gender: document.getElementById("gender").value,
            dob: document.getElementById("dob").value,
            blood_group: document.getElementById("blood_group").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value,
            address: document.getElementById("address").value
        };

        const response = await fetch(`${API}/patients`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert("Patient Added Successfully!");

            document.getElementById("first_name").value = "";
            document.getElementById("last_name").value = "";
            document.getElementById("gender").value = "";
            document.getElementById("dob").value = "";
            document.getElementById("blood_group").value = "";
            document.getElementById("phone").value = "";
            document.getElementById("email").value = "";
            document.getElementById("address").value = "";
        } else {
            alert(result.error || "Failed to add patient");
        }

    } catch (error) {
        console.error(error);
        alert("Error connecting to server");
    }
}

// ======================
// Add Doctor
// ======================
async function addDoctor() {
    try {

        const data = {
            first_name: document.getElementById("doctor_first_name").value,
            last_name: document.getElementById("doctor_last_name").value,
            specialization: document.getElementById("specialization").value,
            phone: document.getElementById("doctor_phone").value,
            email: document.getElementById("doctor_email").value
        };

        const response = await fetch(`${API}/doctors`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {

            alert("Doctor Added Successfully!");

            document.getElementById("doctor_first_name").value = "";
            document.getElementById("doctor_last_name").value = "";
            document.getElementById("specialization").value = "";
            document.getElementById("doctor_phone").value = "";
            document.getElementById("doctor_email").value = "";

        } else {
            alert(result.error || "Failed to add doctor");
        }

    } catch (error) {
        console.error(error);
        alert("Error connecting to server");
    }
}

// ======================
// Add Appointment
// ======================
async function addAppointment() {
    try {

        const data = {
            patient_id: document.getElementById("patient_id").value,
            doctor_id: document.getElementById("doctor_id").value,
            appointment_date: document.getElementById("appointment_date").value,
            appointment_time: document.getElementById("appointment_time").value
        };

        const response = await fetch(`${API}/appointments-v2`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert("Appointment Created Successfully!");
        } else {
            alert(result.error || "Failed to create appointment");
        }

    } catch (error) {
        console.error(error);
        alert("Error connecting to server");
    }
}

// ======================
// Add Bill
// ======================
async function addBill() {
    try {

        const data = {
            patient_id: document.getElementById("bill_patient_id").value,
            amount: document.getElementById("amount").value,
            bill_date: document.getElementById("bill_date").value,
            payment_status: document.getElementById("payment_status").value
        };

        const response = await fetch(`${API}/billing`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert("Bill Generated Successfully!");
        } else {
            alert(result.error || "Failed to generate bill");
        }

    } catch (error) {
        console.error(error);
        alert("Error connecting to server");
    }
}