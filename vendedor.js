// vendedor.js
document.addEventListener("DOMContentLoaded", async () => {
  const userNameSpan = document.getElementById("userName");
  const sucursalSpan = document.getElementById("sucursalName");
  const logoutBtn = document.getElementById("logoutBtn");

  let user;

  // -------------------------------
  // Obtener usuario logueado
  // -------------------------------
  try {
    const resUser = await fetch("/profile", {
      credentials: "include"
    });

    if (!resUser.ok) throw new Error("No autenticado");

    user = await resUser.json();

    if (user.rol_id !== 3) {
      alert("Acceso no autorizado.");
      window.location.href = "/login.html";
      return;
    }

    userNameSpan.textContent = user.nombre;
    sucursalSpan.textContent = user.sucursal;

  } catch (err) {
    console.error(err);
    window.location.href = "/login.html";
    return;
  }

  // -------------------------------
  // Cerrar sesión (FIX DEFINITIVO)
  // -------------------------------
  logoutBtn.addEventListener("click", async () => {
  try {
    await fetch("/logout", {
      method: "POST",
      credentials: "include"
    });

    localStorage.clear();
    window.location.href = "../login.html";

  } catch (err) {
    console.error("Error al cerrar sesión:", err);
  }
});

});














