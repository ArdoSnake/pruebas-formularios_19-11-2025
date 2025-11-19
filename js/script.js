// ---------- Config EmailJS ----------
emailjs.init("hINf1PkEBFoAtRim3"); // tu PUBLIC KEY

const SERVICE_ID = "service_fl91lj7"; // tu SERVICE ID
const TEMPLATE_DATOS = "template_0cmsp5l";       // <-- reemplaza con tu template de datos
const TEMPLATE_ENCUESTA = "template_4h6wcnh"; // <-- reemplaza con tu template de encuesta

// ---------- Tema (modo oscuro) ----------
const themeButtonInit = () => {
  const themeButtons = document.querySelectorAll("#themeButton");

  const applySaved = () => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") document.body.classList.add("dark-mode");
  };
  applySaved();

  themeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      themeButtons.forEach(b => b.textContent = isDark ? "☀️ Modo Claro" : "🌙 Modo Oscuro");
      localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  });
};

// ---------- Helpers ----------
const btnState = (btn, enabled, text) => {
  if (!btn) return;
  btn.disabled = !enabled;
  if (text) btn.textContent = text;
};

const showStatus = (selector, text, ok = true) => {
  const el = document.querySelector(selector);
  if (!el) return;
  el.textContent = text;
  el.style.color = ok ? "" : "#ff6b6b";
  setTimeout(() => { if (el) el.textContent = ""; }, 6000);
};

// ---------- Setup Forms ----------
function setupForms() {
  // --- Formulario DATOS PERSONALES ---
  const datosForm = document.getElementById("datosForm");
  if (datosForm) {
    datosForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const submitBtn = document.getElementById("datosSubmit");
      btnState(submitBtn, false, "Enviando...");

      const payload = {
        ci: document.getElementById("ci")?.value || "",
        firstName: document.getElementById("firstName")?.value || "",
        lastName: document.getElementById("lastName")?.value || "",
        direccion: document.getElementById("direccion")?.value || "",
        sexo: document.getElementById("sexo")?.value || "",
        ciudad: document.getElementById("ciudad")?.value || "",
        phone: document.getElementById("phone")?.value || "",
        nacimiento: document.getElementById("nacimiento")?.value || "",
        email: document.getElementById("email")?.value || ""
      };

      if (TEMPLATE_DATOS === "TEMPLATE_DATOS_AQUI") {
        showStatus("#status-datos", "Aún no configuraste el TEMPLATE ID para datos.", false);
        btnState(submitBtn, true, "Enviar Datos");
        return;
      }

      emailjs.send(SERVICE_ID, TEMPLATE_DATOS, payload)
        .then(() => {
          showStatus("#status-datos", "Datos enviados con éxito.", true);
          datosForm.reset();
        })
        .catch((err) => {
          console.error("Error EmailJS datos:", err);
          showStatus("#status-datos", "Error al enviar los datos. Revisa consola.", false);
        })
        .finally(() => btnState(submitBtn, true, "Enviar Datos"));
    });
  }

  // --- Formulario ENCUESTA ---
  const encuestaForm = document.getElementById("encuestaForm");
  if (encuestaForm) {
    encuestaForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const submitBtn = document.getElementById("encuestaSubmit");
      btnState(submitBtn, false, "Enviando...");

      const musicChecks = Array.from(document.querySelectorAll('input[name="musica"]:checked')).map(i => i.value);

      const payload = {
        musica: musicChecks.join(", "),
        deporte: document.getElementById("deporte")?.value || "",
        estudios: document.getElementById("estudios")?.value || "",
        laboral: document.getElementById("laboral")?.value || "",
        opinion: document.getElementById("opinion")?.value || ""
      };

      if (TEMPLATE_ENCUESTA === "TEMPLATE_ENCUESTA_AQUI") {
        showStatus("#status-encuesta", "Aún no configuraste el TEMPLATE ID para encuesta.", false);
        btnState(submitBtn, true, "Enviar Encuesta");
        return;
      }

      emailjs.send(SERVICE_ID, TEMPLATE_ENCUESTA, payload)
        .then(() => {
          showStatus("#status-encuesta", "Encuesta enviada con éxito.", true);
          encuestaForm.reset();
        })
        .catch((err) => {
          console.error("Error EmailJS encuesta:", err);
          showStatus("#status-encuesta", "Error al enviar la encuesta. Revisa consola.", false);
        })
        .finally(() => btnState(submitBtn, true, "Enviar Encuesta"));
    });
  }

  // --- Formulario PERSONAL DATA ORIGINAL (index.html) ---
  const personalDataForm = document.getElementById("personalDataForm");
  if (personalDataForm) {
    personalDataForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const submitBtn = personalDataForm.querySelector('button[type="submit"]');
      btnState(submitBtn, false, "Enviando...");

      const payload = {
        firstName: document.getElementById("firstName")?.value || "",
        lastName: document.getElementById("lastName")?.value || "",
        email: document.getElementById("email")?.value || "",
        phone: document.getElementById("phone")?.value || "",
        message: document.getElementById("message")?.value || ""
      };

      if (TEMPLATE_DATOS === "TEMPLATE_DATOS_AQUI") {
        showStatus("#status-message", "Aún no configuraste el TEMPLATE ID para datos.", false);
        btnState(submitBtn, true, "Guardar");
        return;
      }

      emailjs.send(SERVICE_ID, TEMPLATE_DATOS, payload)
        .then(() => {
          showStatus("#status-message", "Datos enviados con éxito.", true);
          personalDataForm.reset();
        })
        .catch((err) => {
          console.error("Error EmailJS:", err);
          showStatus("#status-message", "Error al enviar. Revisa consola.", false);
        })
        .finally(() => btnState(submitBtn, true, "Guardar"));
    });
  }
}

// ---------- Inicialización ----------
window.addEventListener("DOMContentLoaded", () => {
  themeButtonInit();
  setupForms();
});
