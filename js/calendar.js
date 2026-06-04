/* ===== CALENDAR & APPOINTMENT SYSTEM ===== */
const OCCUPIED = {
  /* format: 'YYYY-M-D': ['HH:MM', ...] */
};

const ALL_SLOTS = ['09:00','10:00','11:00','12:00','13:00','15:00','16:00','17:00','18:00'];

let calYear, calMonth, selectedDate = null, selectedTime = null;

function initCalendar() {
  const now = new Date();
  calYear  = now.getFullYear();
  calMonth = now.getMonth();
  renderCalendar();
}

function renderCalendar() {
  const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  document.getElementById('calMonthYear').textContent = `${monthNames[calMonth]} ${calYear}`;

  const daysEl = document.getElementById('calDays');
  daysEl.innerHTML = '';

  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const totalDays = new Date(calYear, calMonth + 1, 0).getDate();
  const today = new Date();
  today.setHours(0,0,0,0);

  for (let i = 0; i < firstDay; i++) {
    const el = document.createElement('div');
    el.className = 'cal-day empty';
    daysEl.appendChild(el);
  }

  for (let d = 1; d <= totalDays; d++) {
    const date = new Date(calYear, calMonth, d);
    const el = document.createElement('div');
    el.className = 'cal-day';
    el.textContent = d;

    const isToday = date.getTime() === today.getTime();
    const isPast  = date < today;
    const isSunday = date.getDay() === 0;
    const key = `${calYear}-${calMonth+1}-${d}`;
    const hasSlots = !isPast && !isSunday;

    if (isPast || isSunday) {
      el.classList.add('disabled');
    } else {
      if (isToday) el.classList.add('today');
      if (hasSlots) el.classList.add('has-slots');
      if (selectedDate && selectedDate.getFullYear() === calYear && selectedDate.getMonth() === calMonth && selectedDate.getDate() === d) {
        el.classList.add('selected');
      }
      el.addEventListener('click', () => selectDate(date, el));
    }
    daysEl.appendChild(el);
  }
}

function selectDate(date, el) {
  document.querySelectorAll('.cal-day').forEach(d => d.classList.remove('selected'));
  el.classList.add('selected');
  selectedDate = date;
  selectedTime = null;
  updateCitaInput();
  renderTimeSlots(date);
}

function renderTimeSlots(date) {
  const container = document.getElementById('timeSlots');
  const grid = document.getElementById('slotsGrid');
  grid.innerHTML = '';
  container.style.display = 'block';

  const key = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}`;
  const occupied = OCCUPIED[key] || [];

  ALL_SLOTS.forEach(slot => {
    const btn = document.createElement('button');
    btn.className = 'slot-btn' + (occupied.includes(slot) ? ' occupied' : '');
    btn.textContent = slot;
    btn.type = 'button';
    if (!occupied.includes(slot)) {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedTime = slot;
        updateCitaInput();
      });
    }
    grid.appendChild(btn);
  });
}

function updateCitaInput() {
  const input = document.getElementById('citaFechaHora');
  if (!input) return;
  if (selectedDate && selectedTime) {
    const days = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
    const months = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
    input.value = `${days[selectedDate.getDay()]} ${selectedDate.getDate()} ${months[selectedDate.getMonth()]} ${selectedDate.getFullYear()} — ${selectedTime} hrs`;
  } else if (selectedDate) {
    input.value = `${selectedDate.getDate()}/${selectedDate.getMonth()+1}/${selectedDate.getFullYear()} — Selecciona un horario`;
  } else {
    input.value = '';
  }
}

document.getElementById('prevMonth').addEventListener('click', () => {
  calMonth--;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  selectedDate = null; selectedTime = null;
  document.getElementById('timeSlots').style.display = 'none';
  renderCalendar();
});

document.getElementById('nextMonth').addEventListener('click', () => {
  calMonth++;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  selectedDate = null; selectedTime = null;
  document.getElementById('timeSlots').style.display = 'none';
  renderCalendar();
});

/* ===== CITA FORM SUBMIT ===== */
document.getElementById('citaForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const nombre  = document.getElementById('citaNombre').value.trim();
  const tel     = document.getElementById('citaTel').value.trim();
  const email   = document.getElementById('citaEmail').value.trim();
  const servicio = document.getElementById('citaServicio').value;
  const fechaHora = document.getElementById('citaFechaHora').value;

  if (!selectedDate || !selectedTime) {
    window.showToast && window.showToast('⚠️ Por favor selecciona una fecha y horario en el calendario');
    return;
  }

  const key = `${selectedDate.getFullYear()}-${selectedDate.getMonth()+1}-${selectedDate.getDate()}`;
  if (!OCCUPIED[key]) OCCUPIED[key] = [];
  OCCUPIED[key].push(selectedTime);

  document.getElementById('citaForm').style.display = 'none';
  const successEl = document.getElementById('citaSuccess');
  successEl.style.display = 'block';
  document.getElementById('citaConfirmMsg').textContent = `Tu cita para ${servicio} el ${fechaHora} ha sido registrada, ${nombre}.`;

  renderTimeSlots(selectedDate);
  window.showToast && window.showToast('✅ ¡Cita agendada con éxito!');
});

/* ===== INIT ===== */
initCalendar();
