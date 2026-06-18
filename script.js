// Local Storage Data

let patients =
JSON.parse(localStorage.getItem("patients")) || [];

let appointments =
JSON.parse(localStorage.getItem("appointments")) || [];

// Save Functions

function savePatients() {
    localStorage.setItem(
        "patients",
        JSON.stringify(patients)
    );
}

function saveAppointments() {
    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );
}

// Dashboard Counter

function updateCounters() {

    document.getElementById("patientCount")
    .innerText = patients.length;

    document.getElementById("appointmentCount")
    .innerText = appointments.length;
}

// Render Patients

function renderPatients() {

    let table =
    document.getElementById("patientTable");

    table.innerHTML = "";

    patients.forEach((patient,index)=>{

        table.innerHTML += `
        <tr>
            <td>${patient.id}</td>
            <td>${patient.name}</td>
            <td>${patient.age}</td>
            <td>${patient.disease}</td>
            <td>
                <button
                class="delete-btn"
                onclick="deletePatient(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });

    updateCounters();
}

// Add Patient

function addPatient() {

    let name =
    document.getElementById("name").value;

    let age =
    document.getElementById("age").value;

    let gender =
    document.getElementById("gender").value;

    let disease =
    document.getElementById("disease").value;

    if (
        name === "" ||
        age === "" ||
        disease === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    let patient = {

        id: "P" + Date.now(),

        name: name,

        age: age,

        gender: gender,

        disease: disease

    };

    patients.push(patient);

    savePatients();

    renderPatients();

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("disease").value = "";
}

// Delete Patient

function deletePatient(index) {

    let confirmDelete =
    confirm(
        "Are you sure you want to delete?"
    );

    if(confirmDelete){

        patients.splice(index,1);

        savePatients();

        renderPatients();
    }
}

// Search Patient

function searchPatient() {

    let input =
    document.getElementById("search")
    .value
    .toLowerCase();

    let rows =
    document.querySelectorAll(
        "#patientTable tr"
    );

    rows.forEach((row)=>{

        let text =
        row.innerText.toLowerCase();

        row.style.display =
        text.includes(input)
        ? ""
        : "none";

    });
}

// Render Appointments

function renderAppointments() {

    let table =
    document.getElementById(
        "appointmentTable"
    );

    table.innerHTML = "";

    appointments.forEach((appointment)=>{

        table.innerHTML += `
        <tr>
            <td>${appointment.patient}</td>
            <td>${appointment.doctor}</td>
            <td>${appointment.date}</td>
            <td>${appointment.time}</td>
        </tr>
        `;
    });

    updateCounters();
}

// Book Appointment

function bookAppointment() {

    let patient =
    document.getElementById(
        "patientName"
    ).value;

    let doctor =
    document.getElementById(
        "doctorName"
    ).value;

    let date =
    document.getElementById(
        "date"
    ).value;

    let time =
    document.getElementById(
        "time"
    ).value;

    if(
        patient === "" ||
        doctor === "" ||
        date === "" ||
        time === ""
    ){
        alert(
            "Please fill all appointment details"
        );
        return;
    }

    let appointment = {

        patient: patient,
        doctor: doctor,
        date: date,
        time: time

    };

    appointments.push(appointment);

    saveAppointments();

    renderAppointments();

    document.getElementById(
        "patientName"
    ).value = "";

    document.getElementById(
        "doctorName"
    ).value = "";

    document.getElementById(
        "date"
    ).value = "";

    document.getElementById(
        "time"
    ).value = "";
}

// Initial Load

renderPatients();

renderAppointments();

updateCounters();