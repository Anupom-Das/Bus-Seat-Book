/* ================= DOM ================= */
const openBus = document.getElementById("openBus");
const busArea = document.getElementById("busArea");
const seatArea = document.getElementById("seatArea");
const overlay = document.getElementById("overlay");

const fBus = document.getElementById("fBus");
const fSeat = document.getElementById("fSeat");

const nameInp = document.getElementById("name");
const deptInp = document.getElementById("dept");
const batchInp = document.getElementById("batch");
const mobileInp = document.getElementById("mobile");

const confirmBtn = document.getElementById("confirm");
const cancelBtn = document.getElementById("cancel");

const ticket = document.getElementById("ticket");
const tBus = document.getElementById("tBus");
const tSeat = document.getElementById("tSeat");
const tName = document.getElementById("tName");
const tDept = document.getElementById("tDept");
const tBatch = document.getElementById("tBatch");
const tMobile = document.getElementById("tMobile");

/* ================= GLOBAL ================= */
let currentBus = "";
let currentSeat = "";
let lastTicketData = null;

/* ================= OPEN BUS ================= */
openBus.onclick = () => {
  busArea.classList.toggle("hidden");
};

/* ================= BUS CLICK ================= */
document.querySelectorAll(".busBtn").forEach(btn => {
  btn.onclick = () => loadSeats(btn.dataset.bus);
});

/* ================= LOAD SEATS ================= */
function loadSeats(bus) {
  currentBus = bus;
  seatArea.innerHTML = `<h3>Bus ${bus} – Select Seat</h3>`;

  const booked = JSON.parse(localStorage.getItem("bus" + bus) || "{}");

  // A0
  createRow(["A0"], booked);

  // A1 – J4
  for (let i = 0; i < 10; i++) {
    const row = [];
    for (let j = 1; j <= 4; j++) {
      row.push(String.fromCharCode(65 + i) + j);
    }
    createRow(row, booked);
  }

  // K row
  createRow(["K1", "K2", "K3", "K4", "K5"], booked);
}

/* ================= CREATE ROW ================= */
function createRow(seats, booked) {
  const rowDiv = document.createElement("div");
  rowDiv.className = "row";

  seats.forEach(seat => {
    const seatDiv = document.createElement("div");
    seatDiv.className = "seat" + (booked[seat] ? " booked" : "");
    seatDiv.innerText = seat;

    if (!booked[seat]) {
      seatDiv.onclick = () => openForm(seat);
    }

    rowDiv.appendChild(seatDiv);
  });

  seatArea.appendChild(rowDiv);
}



overlay.onclick = (e) => {
  if(e.target === overlay) overlay.classList.add("hidden");
};

/* ================= OPEN BOOKING FORM ================= */
function openForm(seat) {
  currentSeat = seat;
  fBus.innerText = currentBus;
  fSeat.innerText = currentSeat;

  // clear old inputs
  nameInp.value = "";
  deptInp.value = "";
  batchInp.value = "";
  mobileInp.value = "";

  overlay.classList.remove("hidden");
}

/* ================= CANCEL ================= */
cancelBtn.onclick = () => {
  overlay.classList.add("hidden"); // overlay hide হবে
};

/* ================= CONFIRM BOOKING ================= */
confirmBtn.onclick = () => {
  if (
    !nameInp.value ||
    !deptInp.value ||
    !batchInp.value ||
    !mobileInp.value
  ) {
    alert("সব তথ্য পূরণ করুন");
    return;
  }

  const key = "bus" + currentBus;
  const booked = JSON.parse(localStorage.getItem(key) || "{}");

  // extra safety check
  if (booked[currentSeat]) {
    alert("Seat already booked");
    overlay.classList.add("hidden");
    loadSeats(currentBus);
    return;
  }

  const data = {
    bus: currentBus,
    seat: currentSeat,
    name: nameInp.value,
    dept: deptInp.value,
    batch: batchInp.value,
    mobile: mobileInp.value,
    time: new Date().toLocaleString()
  };

  booked[currentSeat] = data;
  localStorage.setItem(key, JSON.stringify(booked));

  lastTicketData = data;

  // show download button
  showDownloadButton();

  overlay.classList.add("hidden");
  loadSeats(currentBus);
};

/* ================= DOWNLOAD BUTTON ================= */
function showDownloadButton() {
  ticket.innerHTML = `
    <h2>🎟 Bus Ticket</h2>
    <p><b>Bus:</b> ${lastTicketData.bus}</p>
    <p><b>Seat:</b> ${lastTicketData.seat}</p>
    <p><b>Name:</b> ${lastTicketData.name}</p>
    <p><b>Department:</b> ${lastTicketData.dept}</p>
    <p><b>Batch:</b> ${lastTicketData.batch}</p>
    <p><b>Mobile:</b> ${lastTicketData.mobile}</p>
    <p style="font-size:12px">Issued: ${lastTicketData.time}</p>

    <button id="downloadPdf" style="margin-top:10px;padding:10px;width:100%">
      ⬇ Download Ticket PDF
    </button>
  `;

  ticket.classList.remove("hidden");

  document.getElementById("downloadPdf").onclick = () => {
    html2pdf().from(ticket).save(
      `Bus-${lastTicketData.bus}-Seat-${lastTicketData.seat}.pdf`
    );
  };
}

/* ================= CANCEL ================= */
cancelBtn.onclick = () => {
  overlay.classList.add("hidden");
};



// Seat booking (same structure যেমন আপনি আগে দিয়েছিলেন)
function bookSeat(busId, seat, userData) {
    const ref = db.ref(`busSeats/${busId}/${seat}`);
    ref.transaction(current => {
        if(current !== null) return; // already booked
        return {...userData, time: new Date().toLocaleString()};
    });
}

// Example call
// bookSeat('1', 'A1', {name: "Anupom", dept: "CSTE", batch: "16", mobile: "017xxx"});



