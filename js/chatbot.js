/* ===== CHATBOT ===== */
const RESPONSES = {
  saludo: {
    triggers: ['hola','buenas','buenos','hi','hey','saludos','buen día','buen dia'],
    reply: '¡Hola! 👋 Bienvenido a <strong>Dream House PV</strong>. Soy tu asistente virtual. ¿En qué puedo ayudarte hoy?',
    quick: ['Ver propiedades','Agendar cita','Hablar con asesor','Zonas disponibles']
  },
  propiedades: {
    triggers: ['propiedad','propiedades','casa','casas','departamento','villa','condominio','terreno','venta','comprar','compra'],
    reply: '🏡 Tenemos una amplia selección de propiedades en Bahía de Banderas:<br><br>• <strong>Casas residenciales</strong> desde $4.5M MXN<br>• <strong>Condominios frente al mar</strong> desde $5.8M MXN<br>• <strong>Villas de lujo</strong> desde $18.5M MXN<br>• <strong>Terrenos y lotes</strong> en toda la Riviera Nayarit<br><br>¿Qué tipo de propiedad te interesa?',
    quick: ['Casas en venta','Frente al mar','Por zona','Hablar con asesor']
  },
  renta: {
    triggers: ['renta','rentar','arrendar','arrendamiento'],
    reply: '🔑 Tenemos opciones de renta en toda la costa:<br><br>• Departamentos desde <strong>$18,000/mes</strong><br>• Casas vacacionales desde <strong>$22,000/mes</strong><br>• Condominios frente al mar desde <strong>$35,000/mes</strong><br><br>También administramos tu propiedad para renta vacacional. ¿Te interesa alguna opción?',
    quick: ['Ver rentas','Rentar mi propiedad','Administración','Agendar visita']
  },
  zonas: {
    triggers: ['zona','zonas','donde','dónde','ubicacion','ubicación','lugar','lugares','punta mita','nuevo vallarta','bucerias','bucerías','sayulita','la cruz','guayabitos'],
    reply: '📍 Cubrimos los mejores destinos de la Riviera Nayarit:<br><br>• <strong>Punta de Mita</strong> — lujo y exclusividad<br>• <strong>Nuevo Vallarta</strong> — resorts y condominios<br>• <strong>Bucerías</strong> — pueblo mágico con playa<br>• <strong>La Cruz de Huanacaxtle</strong> — marina y vida tranquila<br>• <strong>Sayulita</strong> — surf y estilo bohemio<br>• <strong>Guayabitos</strong> — familiar y accesible<br><br>¿Qué zona te llama la atención?',
    quick: ['Punta de Mita','Nuevo Vallarta','Bucerías','Sayulita']
  },
  precio: {
    triggers: ['precio','precios','costo','costos','cuánto','cuanto','valor','presupuesto'],
    reply: '💰 Nuestros precios van desde:<br><br>• Casas en venta: <strong>$4.5M – $18.5M MXN</strong><br>• Condominios: <strong>$5.8M – $12M MXN</strong><br>• Rentas: <strong>$18,000 – $45,000/mes</strong><br><br>Contamos con opciones de financiamiento y te ayudamos a encontrar la propiedad que se ajuste a tu presupuesto. ¿Cuánto es tu presupuesto aproximado?',
    quick: ['Menos de $5M','Entre $5M y $10M','Más de $10M','Financiamiento']
  },
  cita: {
    triggers: ['cita','agendar','visita','visitar','reunión','reunion','cuando','cuándo','horario'],
    reply: '📅 Puedes agendar tu cita fácilmente aquí mismo en el sitio web. Tenemos disponibilidad de <strong>lunes a sábado de 9:00 a 19:00 hrs</strong>.<br><br>Haz clic en el botón para ir directamente al calendario:',
    quick: ['Ir al calendario','Hablar por WhatsApp','Llamar ahora'],
    action: { label: 'Ir al calendario →', href: '#citas' }
  },
  whatsapp: {
    triggers: ['whatsapp','whats','wp','teléfono','telefono','llamar','llamada','contacto','número','numero'],
    reply: '📱 Puedes contactarnos directamente:<br><br>• <strong>WhatsApp:</strong> +52 322 245 4241<br>• <strong>Email:</strong> info@dreamhousepv.com<br>• <strong>Horario:</strong> Lun–Sáb 9:00–19:00 hrs<br><br>¡Haz clic en el botón de WhatsApp para chatear ahora mismo!',
    quick: ['Ir a WhatsApp','Agendar cita','Ver propiedades']
  },
  inversion: {
    triggers: ['inversion','inversión','invertir','roi','rendimiento','retorno','negocio'],
    reply: '📈 La Riviera Nayarit es una de las zonas con mayor plusvalía en México. Ofrecemos:<br><br>• <strong>Asesoría de inversión personalizada</strong><br>• <strong>Análisis de retorno de inversión (ROI)</strong><br>• <strong>Gestión de rentas vacacionales</strong><br>• <strong>Portafolio de propiedades de alto potencial</strong><br><br>¿Te gustaría hablar con uno de nuestros especialistas en inversión?',
    quick: ['Ver oportunidades','Hablar con asesor','Calcular ROI','Agendar cita']
  },
  gracias: {
    triggers: ['gracias','thank','perfecto','excelente','genial','de nada','ok','bien'],
    reply: '¡Con mucho gusto! 😊 Estamos aquí para lo que necesites. ¿Hay algo más en lo que pueda ayudarte?',
    quick: ['Ver propiedades','Agendar cita','Contacto','Más información']
  },
  default: {
    reply: 'Entiendo tu consulta. Para darte la mejor atención, te recomiendo hablar directamente con uno de nuestros asesores. 🏡<br><br>También puedes explorar nuestras propiedades en el sitio o agendar una cita.',
    quick: ['Ver propiedades','Agendar cita','Hablar por WhatsApp','Zonas disponibles']
  }
};

const QUICK_ACTIONS = {
  'Ir al calendario': () => { document.getElementById('citas').scrollIntoView({ behavior: 'smooth' }); },
  'Ir a WhatsApp': () => window.open('https://wa.me/523222454241', '_blank'),
  'Hablar por WhatsApp': () => window.open('https://wa.me/523222454241?text=Hola%2C%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20propiedades', '_blank'),
  'Hablar con asesor': () => window.open('https://wa.me/523222454241?text=Hola%2C%20quisiera%20hablar%20con%20un%20asesor', '_blank'),
  'Agendar cita': () => { document.getElementById('citas').scrollIntoView({ behavior: 'smooth' }); },
  'Agendar visita': () => { document.getElementById('citas').scrollIntoView({ behavior: 'smooth' }); },
  'Ver propiedades': () => { document.getElementById('propiedades').scrollIntoView({ behavior: 'smooth' }); },
  'Ver rentas': () => { document.getElementById('propiedades').scrollIntoView({ behavior: 'smooth' }); },
};

const chatToggle  = document.getElementById('chatbotToggle');
const chatBox     = document.getElementById('chatbotBox');
const chatIcon    = document.getElementById('chatIcon');
const chatCloseI  = document.getElementById('chatClose');
const chatBadge   = document.getElementById('chatBadge');
const chatInput   = document.getElementById('chatInput');
const chatSend    = document.getElementById('chatSend');
const messagesEl  = document.getElementById('chatMessages');
const quickEl     = document.getElementById('chatQuickReplies');

let chatOpen = false;

chatToggle.addEventListener('click', () => {
  chatOpen = !chatOpen;
  chatBox.classList.toggle('open', chatOpen);
  chatIcon.style.display  = chatOpen ? 'none' : 'block';
  chatCloseI.style.display = chatOpen ? 'block' : 'none';
  chatBadge.style.display = 'none';
  if (chatOpen && messagesEl.children.length === 0) initChat();
});

document.getElementById('chatMinimize').addEventListener('click', () => {
  chatOpen = false;
  chatBox.classList.remove('open');
  chatIcon.style.display  = 'block';
  chatCloseI.style.display = 'none';
});

function initChat() {
  setTimeout(() => {
    addBotMessage('¡Hola! 👋 Bienvenido a <strong>Dream House PV</strong>. Soy tu asistente virtual inmobiliario. ¿En qué puedo ayudarte hoy?');
    showQuickReplies(['Ver propiedades','Agendar cita','Precios','Zonas disponibles','Hablar con asesor']);
  }, 400);
}

function addBotMessage(text, action) {
  const msg = document.createElement('div');
  msg.className = 'msg bot';
  msg.innerHTML = `
    <div class="msg-avatar">DH</div>
    <div>
      <div class="msg-bubble">${text}</div>
      ${action ? `<a href="${action.href}" class="btn btn-sm btn-primary" style="margin-top:8px;font-size:.78rem;">${action.label}</a>` : ''}
      <div class="msg-time">${getTime()}</div>
    </div>`;
  messagesEl.appendChild(msg);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addUserMessage(text) {
  const msg = document.createElement('div');
  msg.className = 'msg user';
  msg.innerHTML = `
    <div>
      <div class="msg-bubble">${text}</div>
      <div class="msg-time" style="text-align:right">${getTime()}</div>
    </div>`;
  messagesEl.appendChild(msg);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function showTyping() {
  const el = document.createElement('div');
  el.className = 'msg bot typing-indicator';
  el.id = 'typingIndicator';
  el.innerHTML = `
    <div class="msg-avatar">DH</div>
    <div class="msg-bubble">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  messagesEl.appendChild(el);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function removeTyping() {
  document.getElementById('typingIndicator')?.remove();
}

function showQuickReplies(options) {
  quickEl.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quick-reply';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleUserInput(opt));
    quickEl.appendChild(btn);
  });
}

function getTime() {
  return new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
}

function findResponse(text) {
  const lower = text.toLowerCase();
  for (const [key, data] of Object.entries(RESPONSES)) {
    if (key === 'default') continue;
    if (data.triggers?.some(t => lower.includes(t))) return data;
  }
  return RESPONSES.default;
}

function handleUserInput(text) {
  if (!text.trim()) return;
  addUserMessage(text);
  quickEl.innerHTML = '';
  chatInput.value = '';

  showTyping();
  const delay = 800 + Math.random() * 600;
  setTimeout(() => {
    removeTyping();
    const response = findResponse(text);

    if (QUICK_ACTIONS[text]) {
      QUICK_ACTIONS[text]();
      addBotMessage('¡Perfecto! Te estoy redirigiendo. ¿Necesitas algo más?', response.action);
      showQuickReplies(['Ver propiedades','Agendar cita','Más información','Hablar con asesor']);
      return;
    }

    addBotMessage(response.reply, response.action);
    if (response.quick) showQuickReplies(response.quick);
  }, delay);
}

chatSend.addEventListener('click', () => handleUserInput(chatInput.value));
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleUserInput(chatInput.value); });

/* Show badge after 3 sec if not opened */
setTimeout(() => {
  if (!chatOpen) chatBadge.style.display = 'flex';
}, 3000);
