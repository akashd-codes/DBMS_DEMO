
let currentTable = "users";

const fields = {
    users: [
        ["name", "Name", "text"],
        ["phone", "Phone Number", "tel"],
        ["vehicle_type", "Vehicle Type", "text"]
    ],

    booking: [
        ["user_id", "User ID", "text"],
        ["slot_id", "Slot ID", "text"],
        ["booking_date", "Booking Date", "date"],
        ["booking_time", "Booking Time", "time"],
        ["vehicle_number", "Vehicle Number", "text"],
        ["status", "Status", "text"]
    ],

    eco_metrics: [
        ["metric_id", "Metric ID", "text"],
        ["booking_id", "Booking ID", "text"],
        ["search_time", "Search Time", "datetime-local"],
        ["estimated_distance", "Estimated Distance", "number"],
        ["estimated_co2", "Estimated CO2", "number"]
    ],

    parking_slots: [
        ["slot_number", "Slot Number", "text"],
        ["slot_type", "Slot Type", "text"],
        ["status", "Status", "text"],
        ["price", "Price", "number"]
    ]
};

function showForm(table) {
    currentTable = table;

    document.getElementById("formTitle").innerText =
        table.replace("_", " ").toUpperCase();

    const container = document.getElementById("formFields");
    container.innerHTML = "";

    fields[table].forEach(field => {
        const input = document.createElement("input");

        input.name = field[0];
        input.type = field[2];
        input.placeholder = field[1];
        input.required = true;
        if (field[2] === "number") {
            input.step = "any";
        }

        container.appendChild(input);
    });

    loadRecords();
}

document.getElementById("dataForm").addEventListener(
    "submit",
    async function(event) {
        event.preventDefault();

        const formData = new FormData(this);
        const data = {};

        formData.forEach((value, key) => {
            data[key] = value;
        });

        if (currentTable === "booking") {
            data.booking_date = new Date(data.booking_date);
        }

        if (currentTable === "eco_metrics") {
            data.search_time = new Date(data.search_time);
            data.estimated_distance = Number(data.estimated_distance);
            data.estimated_co2 = Number(data.estimated_co2);
        }

        if (currentTable === "parking_slots") {
            data.price = Number(data.price);
        }

        try {
            const response = await fetch(`/api/${currentTable}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            alert(result.message);

            if (result.success) {
                this.reset();
                loadRecords();
            }

        } catch (error) {
            alert("Unable to connect to Node.js server.");
        }
    }
);

async function loadRecords() {
    try {
        const response = await fetch(`/api/${currentTable}`);
        const result = await response.json();

        const records = document.getElementById("records");

        if (!result.success || result.data.length === 0) {
            records.innerHTML = "<p>No records found.</p>";
            return;
        }

        const columns = currentTable === "users"
            ? [
                ["_id", "ID"],
                ["name", "Name"],
                ["phone", "Number"],
                ["vehicle_type", "Vehicle Type"]
            ]
            : currentTable === "eco_metrics"
                ? [
                    ["metric_id", "Metric ID"],
                    ["booking_id", "Booking ID"],
                    ["search_time", "Search Time"],
                    ["estimated_distance", "Estimated Distance"],
                    ["estimated_co2", "Estimated CO2"]
                ]
                : Object.keys(result.data[0]).map(key => [key, key]);

        let html = "<table><thead><tr>";

        columns.forEach(([, label]) => {
            html += `<th>${escapeHTML(label)}</th>`;
        });

        html += "</tr></thead><tbody>";

        result.data.forEach(row => {
            html += "<tr>";

            columns.forEach(([key]) => {
                const value = row[key];
                const displayValue =
                    value && typeof value === "object"
                        ? JSON.stringify(value)
                        : value ?? (key === "vehicle_type" ? "Not provided" : "");

                html += `<td>${escapeHTML(displayValue)}</td>`;
            });

            html += "</tr>";
        });

        html += "</tbody></table>";
        records.innerHTML = html;

    } catch (error) {
        document.getElementById("records").innerHTML =
            "<p>Unable to load records.</p>";
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

showForm("users");