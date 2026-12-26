var defaultVehicles = [
    { num: "XX00XX0000", owner: "Pepe", type: "Car" },
    { num: "DL01AB1234", owner: "Rahul Sharma", type: "Bike" },
    { num: "UP32CD5678", owner: "Priya Verma", type: "Car" },
    { num: "HR26EF9012", owner: "Amit Kumar", type: "Truck" }
];

var defaultDrivers = [
    { id: "C001", name: "Pepe", license: "XX00 000000", veh: "XX00XX0000", phone: "0000000000" },
    { id: "C002", name: "Rahul Sharma", license: "DL14 2022001", veh: "DL01AB1234", phone: "9876543210" },
    { id: "C003", name: "Priya Verma", license: "UP32 2021008", veh: "UP32CD5678", phone: "9123456780" },
    { id: "C004", name: "Amit Kumar", license: "HR26 2019055", veh: "HR26EF9012", phone: "9811223344" }
];

var defaultFines = [
    { id: "CH1001", veh: "XX00XX0000", driver: "Pepe", vio: "No Helmet", amount: 500, date: "2026-07-26", status: "Pending" },
    { id: "CH1", veh: "XX00XX0000", driver: "Pepe", vio: "Overspeeding", amount: 1000, date: "2026-07-27", status: "Paid" },
    { id: "CH1002", veh: "DL01AB1234", driver: "Rahul Sharma", vio: "Red Light Jump", amount: 1000, date: "2026-11-12", status: "Pending" },
    { id: "CH1003", veh: "UP32CD5678", driver: "Priya Verma", vio: "No Seat Belt", amount: 1000, date: "2026-11-14", status: "Paid" }
];

var defaultPayments = [
    { rec: "REC1001", id: "CH1", veh: "XX00XX0000", amount: 1000, mode: "Cash", date: "2026-07-27" },
    { rec: "REC1002", id: "CH1003", veh: "UP32CD5678", amount: 1000, mode: "UPI", date: "2026-11-14" }
];

// ----------------------------------------------------------
// 2. LOAD & SAVE FUNCTIONS (Using browser's localStorage)
// ----------------------------------------------------------
function getVehicles() {
    var data = localStorage.getItem("traffic_vehicles");
    return data ? JSON.parse(data) : defaultVehicles;
}

function saveVehicles(data) {
    localStorage.setItem("traffic_vehicles", JSON.stringify(data));
}

function getDrivers() {
    var data = localStorage.getItem("traffic_drivers");
    return data ? JSON.parse(data) : defaultDrivers;
}

function saveDrivers(data) {
    localStorage.setItem("traffic_drivers", JSON.stringify(data));
}

function getFines() {
    var data = localStorage.getItem("traffic_fines");
    return data ? JSON.parse(data) : defaultFines;
}

function saveFines(data) {
    localStorage.setItem("traffic_fines", JSON.stringify(data));
}

function getPayments() {
    var data = localStorage.getItem("traffic_payments");
    return data ? JSON.parse(data) : defaultPayments;
}

function savePayments(data) {
    localStorage.setItem("traffic_payments", JSON.stringify(data));
}

// ----------------------------------------------------------
// 3. DASHBOARD PAGE (index.html)
// ----------------------------------------------------------
function loadDashboard() {
    var vList = getVehicles();
    var dList = getDrivers();
    var fList = getFines();

    // Calculate totals
    var totalCollected = 0;
    var totalPending = 0;

    for (var i = 0; i < fList.length; i++) {
        if (fList[i].status.toLowerCase() === "paid") {
            totalCollected += parseInt(fList[i].amount);
        } else {
            totalPending += parseInt(fList[i].amount);
        }
    }

    // Update numbers on screen
    var elVeh = document.getElementById("dash_veh_count");
    if (elVeh) elVeh.innerText = vList.length;

    var elDrv = document.getElementById("dash_drv_count");
    if (elDrv) elDrv.innerText = dList.length;

    var elChl = document.getElementById("dash_chl_count");
    if (elChl) elChl.innerText = fList.length;

    var elCol = document.getElementById("dash_collected");
    if (elCol) elCol.innerText = "Rs. " + totalCollected.toLocaleString();

    var elPen = document.getElementById("dash_pending");
    if (elPen) elPen.innerText = "Rs. " + totalPending.toLocaleString();

    // Render Recent Challans table (Top 4)
    var tbody = document.getElementById("dash_recent_table");
    if (tbody) {
        tbody.innerHTML = "";
        for (var j = 0; j < Math.min(fList.length, 4); j++) {
            var item = fList[j];
            var badgeClass = item.status.toLowerCase() === "paid" ? "badge-paid" : "badge-pending";
            var row = "<tr>" +
                "<td><b>" + item.id + "</b></td>" +
                "<td>" + item.veh + "</td>" +
                "<td>" + item.driver + "</td>" +
                "<td>" + item.vio + "</td>" +
                "<td>Rs. " + item.amount + "</td>" +
                "<td>" + item.date + "</td>" +
                "<td><span class='badge " + badgeClass + "'>" + item.status + "</span></td>" +
                "<td><a href='receipt.html?id=" + item.id + "' class='btn btn-secondary' style='padding: 3px 8px; font-size: 11px;'>View</a></td>" +
                "</tr>";
            tbody.innerHTML += row;
        }
    }
}

// ----------------------------------------------------------
// 4. VEHICLE MANAGEMENT (vehicles.html)
// ----------------------------------------------------------
function loadVehiclesTable() {
    var list = getVehicles();
    var tbody = document.getElementById("vehicles_table_body");
    if (!tbody) return;

    tbody.innerHTML = "";
    for (var i = 0; i < list.length; i++) {
        var v = list[i];
        var row = "<tr>" +
            "<td>" + (i + 1) + "</td>" +
            "<td><b>" + v.num + "</b></td>" +
            "<td>" + v.owner + "</td>" +
            "<td>" + v.type + "</td>" +
            "<td><a href='challans.html?veh=" + v.num + "&owner=" + encodeURIComponent(v.owner) + "' class='btn btn-danger' style='padding: 3px 8px; font-size: 11px;'>Fine</a></td>" +
            "</tr>";
        tbody.innerHTML += row;
    }
}

function handleAddVehicle(event) {
    event.preventDefault(); // Stop normal page refresh

    var vNum = document.getElementById("v_num_input").value.trim().toUpperCase();
    var vOwner = document.getElementById("v_owner_input").value.trim();
    var vType = document.getElementById("v_type_input").value;

    if (!vNum || !vOwner) {
        alert("Please fill all fields!");
        return;
    }

    var list = getVehicles();
    list.unshift({ num: vNum, owner: vOwner, type: vType }); // Add at top
    saveVehicles(list);

    alert("Vehicle " + vNum + " added successfully!");
    document.getElementById("add_vehicle_form").reset();
    loadVehiclesTable();
}

// ----------------------------------------------------------
// 5. DRIVER MANAGEMENT (drivers.html)
// ----------------------------------------------------------
function loadDriversTable() {
    var list = getDrivers();
    var tbody = document.getElementById("drivers_table_body");
    if (!tbody) return;

    tbody.innerHTML = "";
    for (var i = 0; i < list.length; i++) {
        var d = list[i];
        var row = "<tr>" +
            "<td><b>" + d.id + "</b></td>" +
            "<td>" + d.name + "</td>" +
            "<td>" + d.license + "</td>" +
            "<td>" + d.veh + "</td>" +
            "<td>" + d.phone + "</td>" +
            "</tr>";
        tbody.innerHTML += row;
    }
}

function handleAddDriver(event) {
    event.preventDefault();

    var dId = document.getElementById("d_id_input").value.trim().toUpperCase();
    var dName = document.getElementById("d_name_input").value.trim();
    var dLic = document.getElementById("d_license_input").value.trim().toUpperCase();
    var dVeh = document.getElementById("d_veh_input").value.trim().toUpperCase();
    var dPhone = document.getElementById("d_phone_input").value.trim();

    if (!dId || !dName) {
        alert("Please fill all fields!");
        return;
    }

    var list = getDrivers();
    list.unshift({ id: dId, name: dName, license: dLic, veh: dVeh, phone: dPhone });
    saveDrivers(list);

    alert("Driver " + dName + " added successfully!");
    document.getElementById("add_driver_form").reset();
    loadDriversTable();
}

// ----------------------------------------------------------
// 6. CHALLAN MANAGEMENT (challans.html)
// ----------------------------------------------------------
function loadChallansTable() {
    var list = getFines();
    var tbody = document.getElementById("challans_table_body");
    if (!tbody) return;

    tbody.innerHTML = "";
    for (var i = 0; i < list.length; i++) {
        var item = list[i];
        var badgeClass = item.status.toLowerCase() === "paid" ? "badge-paid" : "badge-pending";
        var payButton = "";
        
        if (item.status.toLowerCase() !== "paid") {
            payButton = "<a href='payments.html?id=" + item.id + "' class='btn btn-success' style='padding: 3px 8px; font-size: 11px; margin-right: 4px;'>Pay</a>";
        }

        var row = "<tr>" +
            "<td><b>" + item.id + "</b></td>" +
            "<td>" + item.veh + "</td>" +
            "<td>" + item.driver + "</td>" +
            "<td>" + item.vio + "</td>" +
            "<td>Rs. " + item.amount + "</td>" +
            "<td>" + item.date + "</td>" +
            "<td><span class='badge " + badgeClass + "'>" + item.status + "</span></td>" +
            "<td>" +
                payButton +
                "<a href='receipt.html?id=" + item.id + "' class='btn btn-secondary' style='padding: 3px 8px; font-size: 11px;'>Receipt</a>" +
            "</td>" +
            "</tr>";
        tbody.innerHTML += row;
    }
}

function handleIssueChallan(event) {
    event.preventDefault();

    var vNum = document.getElementById("c_veh_input").value.trim().toUpperCase();
    var dName = document.getElementById("c_driver_input").value.trim();
    var vio = document.getElementById("c_vio_input").value;
    var amt = parseInt(document.getElementById("c_amt_input").value) || 500;
    var dt = document.getElementById("c_date_input").value;
    var st = document.getElementById("c_status_input").value;

    var list = getFines();
    var newId = "CH" + (1000 + list.length + 1);

    var newChallan = {
        id: newId,
        veh: vNum,
        driver: dName,
        vio: vio,
        amount: amt,
        date: dt,
        status: st
    };

    // Add to fines list at the top
    list.unshift(newChallan);
    saveFines(list);

    // If marked Paid, also save to payment history
    if (st.toLowerCase() === "paid") {
        var pList = getPayments();
        pList.unshift({
            rec: "REC" + (1000 + pList.length + 1),
            id: newId,
            veh: vNum,
            amount: amt,
            mode: "Cash / Direct",
            date: dt
        });
        savePayments(pList);
    }

    alert("Challan " + newId + " generated successfully!");
    // Directly open receipt for this new challan
    window.location.href = "receipt.html?id=" + newId;
}

// ----------------------------------------------------------
// 7. E-CHALLAN RECEIPT (receipt.html)
// ----------------------------------------------------------
function loadReceipt() {
    var params = new URLSearchParams(window.location.search);
    var challanId = params.get("id");
    var item = null;

    var list = getFines();

    if (challanId) {
        for (var i = 0; i < list.length; i++) {
            if (list[i].id.toUpperCase() === challanId.toUpperCase()) {
                item = list[i];
                break;
            }
        }
    }

    // Default to the first challan if none specified
    if (!item && list.length > 0) {
        item = list[0];
    }

    if (item) {
        document.getElementById("rec_id").innerText = item.id;
        document.getElementById("rec_date").innerText = item.date;
        document.getElementById("rec_vehicle").innerHTML = "<b>" + item.veh + "</b>";
        document.getElementById("rec_driver").innerText = item.driver;
        document.getElementById("rec_violation").innerText = item.vio;
        document.getElementById("rec_amount").innerText = "Rs. " + item.amount + ".00";

        var statusEl = document.getElementById("rec_status");
        var stampEl = document.getElementById("rec_stamp");

        if (item.status.toLowerCase() === "paid") {
            statusEl.innerHTML = "<span class='badge badge-paid'>PAID &amp; SETTLED</span>";
            stampEl.innerText = "PAID & VERIFIED";
            stampEl.style.color = "#28a745";
            stampEl.style.borderColor = "#28a745";
        } else {
            statusEl.innerHTML = "<span class='badge badge-pending'>PENDING (PAYMENT DUE)</span>";
            stampEl.innerText = "PAYMENT DUE";
            stampEl.style.color = "#dc3545";
            stampEl.style.borderColor = "#dc3545";
        }
    }
}

// ----------------------------------------------------------
// 8. PAYMENT PORTAL (payments.html)
// ----------------------------------------------------------
function loadPayments() {
    var params = new URLSearchParams(window.location.search);
    var challanId = params.get("id") || "CH1001";

    var fList = getFines();
    var match = null;

    for (var i = 0; i < fList.length; i++) {
        if (fList[i].id.toUpperCase() === challanId.toUpperCase()) {
            match = fList[i];
            break;
        }
    }

    if (match) {
        document.getElementById("pay_disp_id").innerText = match.id;
        document.getElementById("pay_disp_veh").innerText = match.veh;
        document.getElementById("pay_disp_driver").innerText = match.driver;
        document.getElementById("pay_disp_vio").innerText = match.vio;
        document.getElementById("pay_disp_amt").innerText = "Fine Due: Rs. " + match.amount;
        document.getElementById("pay_hidden_id").value = match.id;
    }

    // Render payment audit history table
    var pList = getPayments();
    var tbody = document.getElementById("payments_table_body");
    if (!tbody) return;

    tbody.innerHTML = "";
    for (var j = 0; j < pList.length; j++) {
        var p = pList[j];
        var row = "<tr>" +
            "<td>" + p.rec + "</td>" +
            "<td><b>" + p.id + "</b></td>" +
            "<td>" + p.veh + "</td>" +
            "<td style='color: #28a745; font-weight: bold;'>Rs. " + p.amount + "</td>" +
            "<td>" + p.mode + "</td>" +
            "<td>" + p.date + "</td>" +
            "<td><a href='receipt.html?id=" + p.id + "' class='btn btn-secondary' style='padding: 2px 6px; font-size: 11px;'>View</a></td>" +
            "</tr>";
        tbody.innerHTML += row;
    }
}

function handleConfirmPayment(event) {
    event.preventDefault();
    var cId = document.getElementById("pay_hidden_id").value;
    var mode = document.getElementById("pay_mode_select").value;

    var fList = getFines();
    var found = null;

    for (var i = 0; i < fList.length; i++) {
        if (fList[i].id.toUpperCase() === cId.toUpperCase()) {
            fList[i].status = "Paid";
            found = fList[i];
            break;
        }
    }

    if (found) {
        saveFines(fList);

        // Add to payment records
        var pList = getPayments();
        var recId = "REC" + (1000 + pList.length + 1);
        pList.unshift({
            rec: recId,
            id: found.id,
            veh: found.veh,
            amount: found.amount,
            mode: mode,
            date: new Date().toISOString().split("T")[0]
        });
        savePayments(pList);

        alert("Payment of Rs. " + found.amount + " received for " + found.id + "!");
        window.location.href = "receipt.html?id=" + found.id;
    }
}

// ----------------------------------------------------------
// 9. REPORTS PAGE (reports.html)
// ----------------------------------------------------------
function loadReports() {
    var fList = getFines();
    var totalBilled = 0;
    var totalCollected = 0;
    var totalPending = 0;

    for (var i = 0; i < fList.length; i++) {
        var amt = parseInt(fList[i].amount) || 0;
        totalBilled += amt;
        if (fList[i].status.toLowerCase() === "paid") {
            totalCollected += amt;
        } else {
            totalPending += amt;
        }
    }

    var rate = totalBilled > 0 ? ((totalCollected / totalBilled) * 100).toFixed(1) : 0;

    var elBilled = document.getElementById("rep_total");
    if (elBilled) elBilled.innerText = "Rs. " + totalBilled.toLocaleString();

    var elCol = document.getElementById("rep_collected");
    if (elCol) elCol.innerText = "Rs. " + totalCollected.toLocaleString();

    var elPen = document.getElementById("rep_pending");
    if (elPen) elPen.innerText = "Rs. " + totalPending.toLocaleString();

    var elRate = document.getElementById("rep_rate");
    if (elRate) elRate.innerText = rate + "%";
}
