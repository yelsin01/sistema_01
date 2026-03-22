// public/js/panel.js
document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    window.location.href = "/";
    return;
  }

  // Verify role matches the current page
  const path = window.location.pathname;
  if (path.includes("/admin") && user.rol_id !== 1) {
    alert("No autorizado");
    window.location.href = "/";
    return;
  }
  if (path.includes("/jefe") && user.rol_id !== 2) {
    alert("No autorizado");
    window.location.href = "/";
    return;
  }
  if (path.includes("/vendedor") && user.rol_id !== 3) {
    alert("No autorizado");
    window.location.href = "/";
    return;
  }

  document.getElementById("userName").textContent = user.nombre || user.email;
  const sname = user.sucursal_nombre || "";
  const sspan = document.getElementById("sucursalName");
  if (sspan) sspan.textContent = sname;

  document.getElementById("logoutBtn").addEventListener("click", async () => {
    await fetch("/logout", { method: "POST" });
    localStorage.removeItem("user");
    window.location.href = "/";
  });
});




  












