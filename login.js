// public/js/login.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const sucursalBox = document.getElementById("sucursalBox");
  const sucursalSelect = document.getElementById("sucursal");
  const msg = document.getElementById("msg");

  // cargar sucursales
  async function cargarSucursales() {
    try {
      const res = await fetch("/sucursales");
      if (!res.ok) throw new Error("No se pudo cargar sucursales");
      const data = await res.json();
      sucursalSelect.innerHTML = '<option value="">Seleccionar sucursal</option>';
      data.forEach(s => {
        const opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = s.nombre;
        sucursalSelect.appendChild(opt);
      });
    } catch (err) {
      console.error(err);
    }
  }

  // verificar rol (check-role)
  async function verificarRol() {
    const e = email.value.trim();
    const p = password.value.trim();
    if (!e || !p) {
      sucursalBox.style.display = "none";
      return;
    }
    try {
      const res = await fetch("/login/check-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: e, password: p })
      });
      if (!res.ok) return;
      const data = await res.json();
      // admin = 1 -> no mostrar
      if (data.rol_id === 1) {
        sucursalBox.style.display = "none";
      } else if (data.rol_id === 2 || data.rol_id === 3) {
        sucursalBox.style.display = "block";
        await cargarSucursales();
      }
    } catch (err) {
      console.error(err);
    }
  }

  // debounce helper
  function debounce(fn, wait = 300) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  }

  email.addEventListener("input", debounce(verificarRol, 400));
  password.addEventListener("input", debounce(verificarRol, 400));

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const e = email.value.trim();
    const p = password.value.trim();
    const s = sucursalBox.style.display === "block" ? sucursalSelect.value : null;

    if (!e || !p) {
      msg.textContent = "Ingrese correo y contraseña";
      msg.style.color = "red";
      return;
    }
    if (sucursalBox.style.display === "block" && (!s || s === "")) {
      msg.textContent = "Seleccione una sucursal";
      msg.style.color = "red";
      return;
    }

    try {
      const res = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: e, password: p, sucursal: s })
      });
      const data = await res.json();
      if (!data.success) {
        msg.textContent = data.message || "Error en login";
        msg.style.color = "red";
        return;
      }

      // Guardar usuario en localStorage (opcional pero útil)
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirigir según redirect devuelto por backend
      window.location.href = data.redirect || "/";
    } catch (err) {
      console.error(err);
      msg.textContent = "Error de conexión";
      msg.style.color = "red";
    }
  });
});












