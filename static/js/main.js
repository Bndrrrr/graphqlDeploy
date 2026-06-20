// const loginSection = document.getElementById("loginSection");
// const homeSection = document.getElementById("homeSection");

// homeSection.innerHTML = `
//   <h1>Home</h1>

//   <p>Login: <span id="userLogin"></span></p>
//   <p>ID: <span id="userId"></span></p>
//   <p>Total XP: <span id="totalXp"></span></p>

//   <p>Passed: <span id="passedCount"></span></p>
//   <p>Failed: <span id="failedCount"></span></p>
//   <p>Pass Rate: <span id="passRate"></span>%</p>

//   <h2>Pass / Fail Graph</h2>
//   <div id="passFailGraph"></div>

//   <h2>XP Over Time</h2>
//   <div id="xpGraph"></div>

//   <h2>XP by Project</h2>
//   <div id="xpByProjectGraph"></div>

//   <h2>Skills Radar</h2>
//   <div id="skillsRadarGraph"></div>

//   <button id="logoutBtn">Logout</button>
// `;

// const logoutBtn = document.getElementById("logoutBtn");

// window.addEventListener("DOMContentLoaded", () => {
//   const token = localStorage.getItem("jwt");

//   if (token) {
//     showHome();
//   } else {
//     showLogin();
//   }
// });

// function showLogin() {
//   loginSection.style.display = "block";
//   homeSection.style.display = "none";
// }

// function showHome() {
//   loginSection.style.display = "none";
//   homeSection.style.display = "block";

//   loadUser();
//   loadXP();
//   loadPassFail();
//   loadSkills();
// }

// logoutBtn.addEventListener("click", () => {
//   localStorage.removeItem("jwt");
//   showLogin();
// });

const loginSection = document.getElementById("loginSection");
const homeSection = document.getElementById("homeSection");

homeSection.innerHTML = `
  <header class="topbar">
    <span class="topbar__chrome">
      <span class="dot dot--rose"></span>
      <span class="dot dot--amber"></span>
      <span class="dot dot--teal"></span>
    </span>
    <span class="topbar__path">
      <span class="prompt">~/profile/</span><span id="userLogin" class="topbar__user"></span>
    </span>
    <button id="logoutBtn" class="btn btn--ghost">logout</button>
  </header>

  <main class="dashboard">
    <section class="identity">
      <div class="identity__id">
        <span class="label">user id</span>
        <span id="userId" class="value"></span>
      </div>
      <div class="status"><span class="status__dot"></span>session active</div>
    </section>

    <section class="stats" aria-label="summary stats">
      <div class="stat-card stat-card--xp">
        <span class="stat-card__label">total xp</span>
        <span id="totalXp" class="stat-card__value"></span>
      </div>
      <div class="stat-card stat-card--rate">
        <span class="stat-card__label">pass rate</span>
        <span class="stat-card__value"><span id="passRate"></span><span class="unit">%</span></span>
      </div>
      <div class="stat-card stat-card--pass">
        <span class="stat-card__label">passed</span>
        <span id="passedCount" class="stat-card__value"></span>
      </div>
      <div class="stat-card stat-card--fail">
        <span class="stat-card__label">failed</span>
        <span id="failedCount" class="stat-card__value"></span>
      </div>
    </section>

    <section class="panels">
      <article class="panel panel--wide">
        <header class="panel__header"><span class="panel__cmd">$ xp --timeline</span></header>
        <div id="xpGraph" class="panel__body"></div>
      </article>

      <article class="panel">
        <header class="panel__header"><span class="panel__cmd">$ results --pass-fail</span></header>
        <div id="passFailGraph" class="panel__body"></div>
      </article>

      <article class="panel">
        <header class="panel__header"><span class="panel__cmd">$ skills --radar</span></header>
        <div id="skillsRadarGraph" class="panel__body"></div>
      </article>

      <article class="panel panel--wide">
        <header class="panel__header"><span class="panel__cmd">$ xp --by-project --top 8</span></header>
        <div id="xpByProjectGraph" class="panel__body"></div>
      </article>
    </section>
  </main>
`;

const logoutBtn = document.getElementById("logoutBtn");

window.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("jwt");

  if (token) {
    showHome();
  } else {
    showLogin();
  }
});

function showLogin() {
  loginSection.style.display = "block";
  homeSection.style.display = "none";
}

function showHome() {
  loginSection.style.display = "none";
  homeSection.style.display = "block";

  loadUser();
  loadXP();
  loadPassFail();
  loadSkills();
}

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("jwt");
  showLogin();
});