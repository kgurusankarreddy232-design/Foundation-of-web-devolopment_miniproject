document.addEventListener("DOMContentLoaded", function () {

  // INTRO SCREEN
  const intro = document.getElementById("intro");

  setTimeout(function () {
    intro.classList.add("hide");
  }, 1800);


  // MOBILE MENU
  const menu = document.getElementById("menu");
  const nav = document.getElementById("nav");

  menu.addEventListener("click", function () {
    nav.classList.toggle("open");
    menu.textContent = nav.classList.contains("open") ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      menu.textContent = "☰";
    });
  });


  // DEPARTMENT SEARCH
  const search = document.getElementById("search");
  const departments = document.querySelectorAll(".department");
  const noResults = document.getElementById("noResults");

  search.addEventListener("input", function () {
    const value = search.value.toLowerCase().trim();
    let count = 0;

    departments.forEach(function (department) {
      const name = department.dataset.name.toLowerCase();
      const match = name.includes(value);

      department.style.display = match ? "block" : "none";

      if (match) count++;
    });

    noResults.hidden = count !== 0;
  });


  // DEPARTMENT DETAILS MODAL
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");

  const departmentDetails = {
    "Cardiology":
      "Explore information about heart-health services, cardiac consultations and the cardiology department.",

    "Neurology":
      "Find general information about neurology services related to the brain and nervous system.",

    "Orthopaedics":
      "Browse information about bone, joint and mobility-care services.",

    "Paediatrics":
      "Explore the child-healthcare department and its services.",

    "Dermatology":
      "View general information about skin-care consultations and dermatology services.",

    "General Medicine":
      "Find information about general consultations and primary-care services."
  };

  document.querySelectorAll(".explore").forEach(function (button) {
    button.addEventListener("click", function () {
      const name = button.dataset.title;

      modalTitle.textContent = name;
      modalText.textContent = departmentDetails[name];

      modal.classList.add("show");
    });
  });

  document.getElementById("closeModal").addEventListener("click", function () {
    modal.classList.remove("show");
  });

  document.getElementById("modalLink").addEventListener("click", function () {
    modal.classList.remove("show");
  });

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      modal.classList.remove("show");
    }
  });


  // FAQ CATEGORY TABS
  const tabs = document.querySelectorAll(".faq-tab");
  const faqItems = document.querySelectorAll(".faq-item");

  function showCategory(category) {
    faqItems.forEach(function (item) {
      item.classList.remove("open");
      item.style.display =
        item.dataset.category === category ? "block" : "none";

      const symbol = item.querySelector(".question span");
      symbol.textContent = "＋";
    });
  }

  showCategory("general");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {

      tabs.forEach(function (t) {
        t.classList.remove("active");
      });

      tab.classList.add("active");

      showCategory(tab.dataset.category);
    });
  });


  // FAQ ACCORDION
  document.querySelectorAll(".question").forEach(function (button) {
    button.addEventListener("click", function () {

      const item = button.closest(".faq-item");
      const isOpen = item.classList.contains("open");

      item.classList.toggle("open", !isOpen);

      button.querySelector("span").textContent =
        isOpen ? "＋" : "−";

    });
  });


  // VISITING HOURS STATUS
  // Sample timings: Monday-Saturday 9 AM-6 PM
  // Sunday 10 AM-1 PM

  function updateStatus() {

    const now = new Date();
    const day = now.getDay();

    const minutes =
      now.getHours() * 60 + now.getMinutes();

    const start = day === 0 ? 600 : 540;
    const end = day === 0 ? 780 : 1080;

    const isOpen =
      minutes >= start && minutes < end;

    const status = document.getElementById("status");
    const dashStatus = document.getElementById("dashStatus");

    if (isOpen) {
      status.textContent = "● OPEN NOW";
      status.style.color = "#a7edbd";

      dashStatus.textContent = "Open now";
    } else {
      status.textContent = "● CLOSED NOW";
      status.style.color = "#ffbd70";

      dashStatus.textContent = "Currently closed";
    }
  }

  updateStatus();

  setInterval(updateStatus, 60000);


  // ENQUIRY FORM VALIDATION
  const form = document.getElementById("enquiryForm");
  const formMessage = document.getElementById("formMessage");

  form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
      document.getElementById("name").value.trim();

    const email =
      document.getElementById("email").value.trim();

    const phone =
      document.getElementById("phone").value.trim();

    const department =
      document.getElementById("department").value;

    const message =
      document.getElementById("message").value.trim();

    const validEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const validPhone =
      /^[0-9+\-\s]{10,15}$/.test(phone);

    if (!name || !email || !phone || !department || !message) {

      formMessage.textContent =
        "Please complete all fields.";

      formMessage.className = "error";
      return;
    }

    if (!validEmail) {

      formMessage.textContent =
        "Please enter a valid email address.";

      formMessage.className = "error";
      return;
    }

    if (!validPhone) {

      formMessage.textContent =
        "Please enter a valid phone number.";

      formMessage.className = "error";
      return;
    }

    formMessage.textContent =
      "Thank you, " + name +
      "! Your demo enquiry has been validated successfully.";

    formMessage.className = "success";

    form.reset();
  });


  // BACK TO TOP BUTTON
  const topButton = document.getElementById("topButton");

  window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
      topButton.classList.add("show");
    } else {
      topButton.classList.remove("show");
    }

  });

  topButton.addEventListener("click", function () {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

});