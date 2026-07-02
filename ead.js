document.getElementById("attendanceForm").addEventListener("submit", function(e){

    e.preventDefault();

    let id = document.getElementById("empId").value;
    let name = document.getElementById("empName").value;
    let department = document.getElementById("department").value;

    let working = Number(document.getElementById("workingDays").value);
    let present = Number(document.getElementById("presentDays").value);
    let leave = Number(document.getElementById("leaveDays").value);

    if(id=="" || name=="" || department=="" || working=="" || present=="" || leave==""){
        alert("Please fill all fields.");
        return;
    }

    if(present > working){
        alert("Present Days cannot be greater than Working Days.");
        return;
    }

    if(leave > working){
        alert("Leave Days cannot be greater than Working Days.");
        return;
    }

    let attendance = ((present/working)*100).toFixed(2);

    let status="";
    let className="";

    if(attendance>=90){
        status="Excellent";
        className="excellent";
    }
    else if(attendance>=75){
        status="Good";
        className="good";
    }
    else if(attendance>=50){
        status="Average";
        className="average";
    }
    else{
        status="Poor";
        className="poor";
    }

    let row = `
    <tr>
        <td>${id}</td>
        <td>${name}</td>
        <td>${department}</td>
        <td>${working}</td>
        <td>${present}</td>
        <td>${leave}</td>
        <td>${attendance}%</td>
        <td><span class="badge ${className}">${status}</span></td>
    </tr>
    `;

    document.getElementById("tableBody").innerHTML += row;

    document.getElementById("attendanceForm").reset();

});