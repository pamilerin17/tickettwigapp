document.addEventListener("DOMContentLoaded", () => {
  const users = JSON.parse(localStorage.getItem("ticketapp_users") || "[]");
  const session = JSON.parse(localStorage.getItem("ticketapp_session") || "null");
  const tickets = JSON.parse(localStorage.getItem("ticketapp_tickets") || "[]");
  const logoutBtn = document.getElementById("logoutBtn");

  if (session && logoutBtn) logoutBtn.classList.remove("hidden");
  if (logoutBtn) logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("ticketapp_session");
    window.location.href = "?page=landing";
  });

  // Signup
  const signupBtn = document.getElementById("signupBtn");
  if (signupBtn) {
    signupBtn.addEventListener("click", () => {
      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const password = document.getElementById("signupPassword").value.trim();
      if (!name || !email || !password) return alert("Fill all fields");
      if (users.find(u => u.email === email)) return alert("Email already exists");
      users.push({ name, email, password });
      localStorage.setItem("ticketapp_users", JSON.stringify(users));
      alert("Signup successful!");
      window.location.href = "?page=login";
    });
  }

  // Login
  const loginBtn = document.getElementById("loginBtn");
  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) return alert("Invalid credentials");
      localStorage.setItem("ticketapp_session", JSON.stringify(user));
      window.location.href = "?page=dashboard";
    });
  }

  // Dashboard
  const userName = document.getElementById("userName");
  if (userName && session) {
    userName.textContent = session.name;
    const userTickets = tickets.filter(t => t.email === session.email);
    document.getElementById("totalTickets").textContent = userTickets.length;
    document.getElementById("openTickets").textContent = userTickets.filter(t => t.status === "open").length;
    document.getElementById("progressTickets").textContent = userTickets.filter(t => t.status === "in_progress").length;
  }

  // Tickets page
  const addTicketBtn = document.getElementById("addTicketBtn");
  if (addTicketBtn) {
    addTicketBtn.addEventListener("click", () => {
      const title = document.getElementById("ticketTitle").value.trim();
      const description = document.getElementById("ticketDesc").value.trim();
      const status = document.getElementById("ticketStatus").value;
      if (!title || !description) return alert("All fields required");
      const newTicket = {
        id: Date.now(),
        email: session.email,
        title, description, status
      };
      tickets.push(newTicket);
      localStorage.setItem("ticketapp_tickets", JSON.stringify(tickets));
      alert("Ticket added!");
      window.location.reload();
    });

    const userTickets = tickets.filter(t => t.email === session.email);
    const list = document.getElementById("ticketList");
    list.innerHTML = userTickets.map(t => `
      <li class='bg-white p-4 rounded shadow'>
        <h3 class='font-bold text-lg'>${t.title}</h3>
        <p>${t.description}</p>
        <p class='text-sm text-gray-500'>Status: ${t.status}</p>
      </li>
    `).join("");
  }
});
