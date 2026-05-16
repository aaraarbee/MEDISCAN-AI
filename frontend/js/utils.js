/* =========================
   SHOW TOAST
========================= */

export function showToast(

  message,
  type = "success"

) {

  const toast =
    document.createElement("div");

  toast.classList.add(
    "custom-toast"
  );

  /* TYPE */

  if (type === "error") {

    toast.style.background =
      "#dc3545";

  }

  else if (type === "warning") {

    toast.style.background =
      "#d8a657";

  }

  else {

    toast.style.background =
      "#198754";

  }

  /* CONTENT */

  toast.innerText =
    message;

  /* STYLES */

  toast.style.position =
    "fixed";

  toast.style.bottom =
    "30px";

  toast.style.right =
    "30px";

  toast.style.padding =
    "16px 22px";

  toast.style.borderRadius =
    "16px";

  toast.style.color =
    "#ffffff";

  toast.style.fontWeight =
    "600";

  toast.style.zIndex =
    "9999";

  toast.style.boxShadow =
    "0 15px 40px rgba(0,0,0,0.15)";

  toast.style.opacity =
    "0";

  toast.style.transform =
    "translateY(30px)";

  toast.style.transition =
    "0.4s ease";

  /* APPEND */

  document.body.appendChild(
    toast
  );

  /* SHOW */

  setTimeout(() => {

    toast.style.opacity =
      "1";

    toast.style.transform =
      "translateY(0)";

  }, 100);

  /* REMOVE */

  setTimeout(() => {

    toast.style.opacity =
      "0";

    toast.style.transform =
      "translateY(30px)";

    setTimeout(() => {

      toast.remove();

    }, 400);

  }, 3000);

}

/* =========================
   FORMAT DATE
========================= */

export function formatDate(date) {

  try {

    return new Date(date)
      .toLocaleDateString(

        "en-IN",

        {

          day: "numeric",
          month: "short",
          year: "numeric"

        }

      );

  }

  catch {

    return "N/A";

  }

}

/* =========================
   LOADER SHOW
========================= */

export function showLoader(element) {

  element.innerHTML = `

    <div class="text-center py-5">

      <div class="loader mb-4"></div>

      <p>
        Loading...
      </p>

    </div>

  `;

}

/* =========================
   EMPTY STATE
========================= */

export function showEmptyState(

  element,
  title,
  message

) {

  element.innerHTML = `

    <div class="empty-state">

      <i class="fa-solid fa-file-medical"></i>

      <h4>

        ${title}

      </h4>

      <p>

        ${message}

      </p>

    </div>

  `;

}

/* =========================
   RANDOM HEALTH SCORE
========================= */

export function generateHealthScore() {

  return Math.floor(
    Math.random() * 30 + 70
  );

}

/* =========================
   RISK DETECTION
========================= */

export function detectRiskLevel(text) {

  text =
    text.toLowerCase();

  if (

    text.includes("critical") ||
    text.includes("danger") ||
    text.includes("high")

  ) {

    return "High";

  }

  if (

    text.includes("moderate") ||
    text.includes("medium")

  ) {

    return "Medium";

  }

  return "Low";

}

/* =========================
   DOWNLOAD TEXT FILE
========================= */

export function downloadReport(

  content,
  filename = "report.txt"

) {

  const blob =
    new Blob(

      [content],

      {

        type:
          "text/plain"

      }

    );

  const url =
    URL.createObjectURL(blob);

  const a =
    document.createElement("a");

  a.href =
    url;

  a.download =
    filename;

  a.click();

  URL.revokeObjectURL(url);

}