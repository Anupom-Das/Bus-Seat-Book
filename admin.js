const busSelect = document.getElementById('busSelect');
const tbody = document.querySelector('#bookedSeats tbody');
const exportCsvBtn = document.getElementById('exportCsv');

function loadAdminSeats(busId) {
    const ref = db.ref(`busSeats/${busId}`);
    ref.on('value', snap => {
        tbody.innerHTML = '';
        const data = snap.val() || {};
        Object.keys(data).forEach(seat => {
            const row = document.createElement('tr');
            const d = data[seat];

            row.innerHTML = `
                <td>${seat}</td>
                <td>${d.name}</td>
                <td>${d.dept}</td>
                <td>${d.batch}</td>
                <td>${d.mobile}</td>
                <td>${d.time}</td>
                <td>
                  <button onclick="editSeat('${busId}','${seat}')">Edit</button>
                  <button onclick="cancelSeat('${busId}','${seat}')">Cancel</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    });
}

busSelect.onchange = () => loadAdminSeats(busSelect.value);

// Edit seat
function editSeat(busId, seat) {
    const newName = prompt("New Name:");
    if(!newName) return;
    db.ref(`busSeats/${busId}/${seat}/name`).set(newName);
}

// Cancel seat
function cancelSeat(busId, seat) {
    if(confirm("Are you sure to cancel this seat?")) {
        db.ref(`busSeats/${busId}/${seat}`).remove();
    }
}

// Export CSV
exportCsvBtn.onclick = () => {
    const rows = [['Seat','Name','Dept','Batch','Mobile','Time']];
    const ref = db.ref(`busSeats/${busSelect.value}`);
    ref.once('value').then(snap => {
        const data = snap.val() || {};
        Object.values(data).forEach(d => rows.push([d.seat,d.name,d.dept,d.batch,d.mobile,d.time]));

        const csvContent = rows.map(r => r.join(',')).join('\n');
        const blob = new Blob([csvContent], {type: 'text/csv'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Bus${busSelect.value}_Bookings.csv`;
        a.click();
    });
}

// Load default bus
loadAdminSeats(busSelect.value);



