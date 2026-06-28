function validateCustomerDetails() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("num").value.trim();
    let address = document.getElementById("add").value.trim();
    let from = document.getElementById("from").value.trim();
    let to = document.getElementById("to").value.trim();
    let days = document.getElementById("days").value.trim();

    if(name=="" || email=="" || phone=="" ||
       address=="" || from=="" || to=="" || days=="")
    {
        alert("Please fill all fields");
        return false;
    }
   fetch("http://localhost:2028/saveCustomer", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: name,
        email: email,
        phone: phone,
        address: address,
        fromDate: from,
        toDate: to,
        days: days
    })
})
.then(response => response.text())
.then(data => {
   
    window.location.href = "projectp3.html";
})
.catch(error => {
   
    console.log(error);
});

    
}


function validateBooking() {

    let bike = document.getElementById("num").value.trim();
    let car = document.getElementById("num1").value.trim();
    let bus = document.getElementById("num2").value.trim();

    if(bike=="" && car=="" && bus=="")
    {
        alert("Please enter number of days");
        return false;
    }

    let vehicleType = "";
    let vehicleDays = 0;

    if(bike!=""){
        vehicleType = "Bike";
        vehicleDays = bike;
    }
    else if(car!=""){
        vehicleType = "Car";
        vehicleDays = car;
    }
    else{
        vehicleType = "Bus";
        vehicleDays = bus;
    }

    fetch("http://localhost:2028/saveVehicle", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            vehicleType: vehicleType,
            vehicleDays: vehicleDays
        })
    })
    .then(response => response.text())
    .then(data => {
       
        window.location.href = "projectp4.html";
    })
    .catch(error => {
       
        console.log(error);
    });
}