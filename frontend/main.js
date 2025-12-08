// main.js

class App {
  constructor(root) {
    this.root = root;

    // state
    this.currentView = "welcome";
    this.isLoggedIn = false;

    this.courses = [
      { id: "1", name: "Mathematics", color: "#3B82F6", progress: 65, projectsCount: 3, examsCount: 2 },
      { id: "2", name: "Computer Science", color: "#8B5CF6", progress: 80, projectsCount: 5, examsCount: 1 },
      { id: "3", name: "Physics", color: "#10B981", progress: 45, projectsCount: 2, examsCount: 3 },
      { id: "4", name: "English Literature", color: "#F59E0B", progress: 90, projectsCount: 4, examsCount: 2 },
      { id: "5", name: "Chemistry", color: "#EF4444", progress: 55, projectsCount: 3, examsCount: 2 },
      { id: "6", name: "History", color: "#EC4899", progress: 70, projectsCount: 2, examsCount: 1 },
    ];

    this.projects = [
      { id: "1", courseId: "1", title: "Calculus Problem Set", deadline: "2025-12-15", status: "in-progress" },
      { id: "2", courseId: "2", title: "Web App Project", deadline: "2025-12-20", status: "not-started" },
      { id: "3", courseId: "3", title: "Lab Report", deadline: "2025-12-10", status: "in-progress" },
      { id: "4", courseId: "4", title: "Essay on Shakespeare", deadline: "2025-12-18", status: "completed" },
    ];

    this.exams = [
      { id: "1", courseId: "1", title: "Midterm Exam", date: "2025-12-22", status: "upcoming" },
      { id: "2", courseId: "2", title: "Final Project Demo", date: "2025-12-28", status: "upcoming" },
      { id: "3", courseId: "3", title: "Physics Quiz", date: "2025-12-12", status: "upcoming" },
      { id: "4", courseId: "4", title: "Literature Analysis", date: "2025-11-30", status: "completed", grade: 92 },
    ];

    this.tasks = [
      { id: "1", title: "Review Math notes", dueDate: "2025-12-08", priority: "high", completed: false },
      { id: "2", title: "Finish CS assignment", dueDate: "2025-12-09", priority: "high", completed: false },
      { id: "3", title: "Read Chapter 5", dueDate: "2025-12-10", priority: "medium", completed: false },
      { id: "4", title: "Study for quiz", dueDate: "2025-12-07", priority: "high", completed: true },
    ];

    // chart & timer state
    this.studyChart = null;
    this.timerDuration = 25 * 60; // default 25 min
    this.timerRemaining = this.timerDuration;
    this.timerInterval = null;

    this.render();
  }

  // == helpers ==
  formatTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  resetTimerState(newDurationSeconds) {
    if (newDurationSeconds) {
      this.timerDuration = newDurationSeconds;
    }
    this.timerRemaining = this.timerDuration;
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  // == auth / navigation ==
  handleLogin() {
    this.isLoggedIn = true;
    this.currentView = "dashboard";
    this.render();
  }

  handleNavigate(view) {
    this.currentView = view;
    this.render();
  }

// == main render ==
render() {
  if (!this.isLoggedIn) {
    if (this.currentView === "welcome") {
      this.renderWelcome();
    } else {
      this.renderLogin();
    }
    return;
  }

  this.root.innerHTML = `
    <div class="h-screen flex bg-gray-50">
      <!-- SIDEBAR -->
      <aside class="w-64 h-full bg-white border-r border-gray-200 flex flex-col justify-between p-4">
        <div>
          <!-- Logo داخل السايدبار بس -->
          <div class="flex items-center gap-3 px-2 mb-6">
            <div class="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
              <i data-lucide="book-open" class="w-5 h-5"></i>
            </div>
            <div>
              <p class="text-sm font-semibold text-gray-900">StudyLife</p>
              <p class="text-xs text-gray-500 -mt-1">Student Portal</p>
            </div>
          </div>

          <!-- القائمة -->
          <ul class="space-y-1 text-sm">
            <li data-view="dashboard"
              class="sidebar-item flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer hover:bg-gray-100">
              <i data-lucide="layout-dashboard" class="w-4 h-4 text-gray-500"></i>
              <span>Dashboard</span>
            </li>
            <li data-view="courses"
              class="sidebar-item flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer hover:bg-gray-100">
              <i data-lucide="book" class="w-4 h-4 text-gray-500"></i>
              <span>Courses</span>
            </li>
            <li data-view="groups"
              class="sidebar-item flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer hover:bg-gray-100">
              <i data-lucide="users" class="w-4 h-4 text-gray-500"></i>
              <span>Groups</span>
            </li>
            <li data-view="friends"
              class="sidebar-item flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer hover:bg-gray-100">
              <i data-lucide="user-round" class="w-4 h-4 text-gray-500"></i>
              <span>Friends</span>
            </li>
            <li data-view="tasks"
              class="sidebar-item flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer hover:bg-gray-100">
              <i data-lucide="check-square" class="w-4 h-4 text-gray-500"></i>
              <span>Tasks</span>
            </li>
            <li data-view="profile"
              class="sidebar-item flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer hover:bg-gray-100">
              <i data-lucide="user" class="w-4 h-4 text-gray-500"></i>
              <span>Profile</span>
            </li>
          </ul>
        </div>

        <!-- البروفايل تحت -->
        <div class="mt-8 flex items-center gap-3 px-2 pb-2">
          <img src="https://i.pravatar.cc/100?img=12" class="w-10 h-10 rounded-full border" />
          <div>
            <p class="text-sm font-medium text-gray-900">John Doe</p>
            <p class="text-xs text-gray-500 -mt-1">Student</p>
          </div>
        </div>
      </aside>

      <!-- MAIN AREA -->
      <div class="flex-1 flex flex-col">
        <!-- الهيدر: سيرش + نوتفكيشن -->
        <header class="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">
          <div class="flex-1 flex justify-center">
            <div class="w-full max-w-2xl relative">
              <i data-lucide="search" class="w-4 h-4 text-gray-400 absolute left-3 top-2.5"></i>
              <input
                type="text"
                placeholder="Search courses, projects, friends..."
                class="w-full border border-gray-300 rounded-full pl-10 pr-4 py-2 text-sm
                       bg-gray-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div class="flex items-center gap-4">
            <button class="relative p-2 rounded-full hover:bg-gray-100">
              <i data-lucide="bell" class="w-5 h-5 text-gray-600"></i>
              <span class="absolute right-1 top-1 inline-flex h-2 w-2 rounded-full bg-red-500"></span>
            </button>
          </div>
        </header>

        <main id="main-content" class="flex-1 p-8 overflow-y-auto">
        </main>
      </div>
    </div>
  `;

  // تلوين العنصر الحالي في السايدبار
  document.querySelectorAll(".sidebar-item").forEach(item => {
    item.classList.remove("sidebar-active");
    if (item.dataset.view === this.currentView) {
      item.classList.add("sidebar-active");
    }
  });

  this.renderCurrentView();
  this.setupLayoutEvents();

  if (window.lucide) {
    window.lucide.createIcons();
  }
}


  setupLayoutEvents() {
    const sidebar = this.root.querySelector("aside");
    sidebar.querySelectorAll("li[data-view]").forEach((item) => {
      item.addEventListener("click", () => {
        const view = item.getAttribute("data-view");
        this.handleNavigate(view);
      });
    });

    // تفعيل الهايلايت حسب الصفحة الحالية
    document.querySelectorAll(".sidebar-item").forEach(item => {
      item.classList.remove("sidebar-active");
      if (item.dataset.view === this.currentView) {
        item.classList.add("sidebar-active");
      }
    });

    const logoutBtn = this.root.querySelector("#logout-btn");
    logoutBtn.addEventListener("click", () => {
      this.isLoggedIn = false;
      this.currentView = "welcome";
      this.render();
    });
  }

  // == public views ==
  renderWelcome() {
    this.root.innerHTML = `
      <div class="min-h-screen flex items-center justify-center bg-gray-50">
        <div class="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md">
          <h1 class="text-2xl font-semibold mb-3 text-gray-900">Welcome to Student Study Management</h1>
          <p class="text-gray-600 mb-6 text-sm">Organize your courses, tasks and study groups in one place.</p>
          <div class="flex gap-3">
            <button id="welcome-login" class="flex-1 bg-slate-900 text-white py-2 rounded-full text-sm">
              Login
            </button>
            <button id="welcome-signup" class="flex-1 bg-gray-100 text-gray-800 py-2 rounded-full text-sm">
              Sign up
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("welcome-login").addEventListener("click", () => {
      this.currentView = "login";
      this.render();
    });

    document.getElementById("welcome-signup").addEventListener("click", () => {
      this.currentView = "login"; // نفس صفحة اللوق إن حالياً
      this.render();
    });
  }

  renderLogin() {
    this.root.innerHTML = `
      <div class="min-h-screen flex items-center justify-center bg-gray-50">
        <div class="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md">
          <h1 class="text-2xl font-semibold mb-4 text-gray-900">Login</h1>
          <form id="login-form" class="space-y-4">
            <div>
              <label class="block text-sm text-gray-700 mb-1">Email</label>
              <input type="email" required class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label class="block text-sm text-gray-700 mb-1">Password</label>
              <input type="password" required class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
            </div>
            <button type="submit" class="w-full bg-slate-900 text-white py-2 rounded-full text-sm mt-2">
              Login
            </button>
          </form>
        </div>
      </div>
    `;

    document.getElementById("login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleLogin();
    });
  }

  // == inner view inside layout ==
  renderCurrentView() {
    const main = document.getElementById("main-content");

    if (this.currentView === "dashboard") {
      main.innerHTML = this.renderDashboardHTML();
      this.afterDashboardRender();
    } else if (this.currentView === "courses") {
      main.innerHTML = `<h2 class="text-xl font-semibold">Courses (coming soon)</h2>`;
    } else if (this.currentView === "friends") {
      main.innerHTML = `<h2 class="text-xl font-semibold">Friends (coming soon)</h2>`;
    } else if (this.currentView === "groups") {
      main.innerHTML = `<h2 class="text-xl font-semibold">Study Groups (coming soon)</h2>`;
    } else if (this.currentView === "tasks") {
      main.innerHTML = `<h2 class="text-xl font-semibold">Tasks (coming soon)</h2>`;
    }
  }

  // == DASHBOARD VIEW (HTML) ==
  renderDashboardHTML() {
    const courses = this.courses;
    const exams = this.exams;
    const tasks = this.tasks;

    const avgProgress =
      courses.length > 0
        ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)
        : 0;

    const upcomingExams = exams.filter(e => e.status === "upcoming").slice(0, 3);
    const upcomingProjects = this.projects.filter(p => p.status !== "completed").slice(0, 3);
    const todayTasks = tasks
      .filter(t => !t.completed && t.dueDate === "2025-12-07")
      .slice(0, 3);

    const notifications = [
      { id: "1", text: "Physics Quiz tomorrow at 10 AM", type: "urgent", time: "2 hours ago" },
      { id: "2", text: "Math Study Group tonight at 6 PM", type: "info", time: "4 hours ago" },
      { id: "3", text: "New message from Alice in CS Project Team", type: "message", time: "5 hours ago" },
    ];

    return `
      <div class="max-w-7xl mx-auto">
        <div class="mb-8">
          <h1 class="text-2xl font-semibold text-gray-900 mb-2">Welcome back, John!</h1>
          <p class="text-gray-600 text-sm">Here&apos;s what&apos;s happening with your studies today</p>
        </div>

        <!-- Top stats -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 bg-blue-50 rounded-xl">
                <i data-lucide="book-open" class="w-6 h-6 text-blue-600"></i>
              </div>
              <span class="text-green-600 text-xs">+2 this week</span>
            </div>
            <div class="text-gray-900 text-2xl font-semibold mb-1">${courses.length}</div>
            <div class="text-gray-600 text-sm">Active Courses</div>
          </div>

          <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 bg-purple-50 rounded-xl">
                <i data-lucide="calendar-days" class="w-6 h-6 text-purple-600"></i>
              </div>
              <span class="text-orange-600 text-xs">${upcomingExams.length} upcoming</span>
            </div>
            <div class="text-gray-900 text-2xl font-semibold mb-1">${exams.length}</div>
            <div class="text-gray-600 text-sm">Total Exams</div>
          </div>

          <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 bg-green-50 rounded-xl">
                <i data-lucide="trending-up" class="w-6 h-6 text-green-600"></i>
              </div>
              <span class="text-green-600 text-xs">+12%</span>
            </div>
            <div class="text-gray-900 text-2xl font-semibold mb-1">${avgProgress}%</div>
            <div class="text-gray-600 text-sm">Avg Progress</div>
          </div>

          <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 bg-orange-50 rounded-xl">
                <i data-lucide="clock-3" class="w-6 h-6 text-orange-600"></i>
              </div>
              <span class="text-blue-600 text-xs">+3 today</span>
            </div>
            <div class="text-gray-900 text-2xl font-semibold mb-1">
              ${tasks.filter(t => !t.completed).length}
            </div>
            <div class="text-gray-600 text-sm">Pending Tasks</div>
          </div>
        </div>

        <!-- 3 أعمدة: Exams / Projects / Today Tasks -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

          <!-- Upcoming Exams -->
          <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-gray-900 font-semibold text-sm">Upcoming Exams</h2>
              <i data-lucide="calendar" class="w-5 h-5 text-gray-400"></i>
            </div>
            <div class="space-y-4">
              ${
                upcomingExams.length === 0
                  ? `<p class="text-gray-500 text-sm">No upcoming exams</p>`
                  : upcomingExams.map((exam) => {
                      const course = courses.find((c) => c.id === exam.courseId);
                      return `
                        <div class="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                          <div class="flex items-start justify-between mb-2">
                            <div class="flex-1">
                              <div class="text-gray-900 text-sm font-medium mb-1">${exam.title}</div>
                              <div class="text-gray-600 text-xs">${course ? course.name : ""}</div>
                            </div>
                            <div
                              class="w-3 h-3 rounded-full mt-1"
                              style="background-color: ${course ? course.color : "#e5e7eb"}"
                            ></div>
                          </div>
                          <div class="flex items-center gap-2 text-gray-600 text-xs">
                            <i data-lucide="clock" class="w-3 h-3"></i>
                            <span>${new Date(exam.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}</span>
                          </div>
                        </div>
                      `;
                    }).join("")
              }
            </div>
          </div>

          <!-- Project Deadlines -->
          <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-gray-900 font-semibold text-sm">Project Deadlines</h2>
              <i data-lucide="alert-circle" class="w-5 h-5 text-gray-400"></i>
            </div>
            <div class="space-y-4">
              ${
                upcomingProjects.length === 0
                  ? `<p class="text-gray-500 text-sm">No active projects</p>`
                  : upcomingProjects.map((project) => {
                      const course = courses.find((c) => c.id === project.courseId);
                      const isInProgress = project.status === "in-progress";
                      return `
                        <div class="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                          <div class="flex items-start justify-between mb-2">
                            <div class="flex-1">
                              <div class="text-gray-900 text-sm font-medium mb-1">${project.title}</div>
                              <div class="text-gray-600 text-xs">${course ? course.name : ""}</div>
                            </div>
                            <span
                              class="px-2 py-1 rounded-lg text-[11px] ${
                                isInProgress
                                  ? "bg-blue-50 text-blue-600"
                                  : "bg-gray-200 text-gray-700"
                              }"
                            >
                              ${isInProgress ? "In Progress" : "Not Started"}
                            </span>
                          </div>
                          <div class="flex items-center gap-2 text-gray-600 text-xs">
                            <i data-lucide="calendar" class="w-3 h-3"></i>
                            <span>
                              Due
                              ${new Date(project.deadline).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                              })}
                            </span>
                          </div>
                        </div>
                      `;
                    }).join("")
              }
            </div>
          </div>

          <!-- Today's Tasks -->
          <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-gray-900 font-semibold text-sm">Today&apos;s Tasks</h2>
              <i data-lucide="check-square-2" class="w-5 h-5 text-gray-400"></i>
            </div>
            <div class="space-y-3">
              ${
                todayTasks.length === 0
                  ? `<p class="text-gray-500 text-sm text-center py-8">No tasks for today</p>`
                  : todayTasks.map((task) => `
                      <div class="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <input
                          type="checkbox"
                          ${task.completed ? "checked" : ""}
                          class="mt-1 w-4 h-4 rounded border-gray-300"
                          readonly
                        />
                        <div class="flex-1">
                          <div class="text-gray-900 text-sm">${task.title}</div>
                          <div class="flex items-center gap-2 mt-1">
                            <span class="px-2 py-0.5 rounded text-[11px] capitalize ${
                              task.priority === "high"
                                ? "bg-red-50 text-red-600"
                                : task.priority === "medium"
                                ? "bg-yellow-50 text-yellow-600"
                                : "bg-green-50 text-green-600"
                            }">
                              ${task.priority}
                            </span>
                          </div>
                        </div>
                      </div>
                    `).join("")
              }
            </div>
          </div>
        </div>

        <!-- Study Progress + Quick Timer -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <!-- Study Progress (Last 7 Days) -->
          <div class="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-gray-900 font-semibold text-sm mb-4">Study Progress (Last 7 Days)</h2>
            <div class="h-56">
              <canvas id="studyProgressChart"></canvas>
            </div>
          </div>

          <!-- Quick Timer -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 class="text-gray-900 font-semibold text-sm mb-4">Quick Timer</h2>

          <div class="flex flex-col items-center gap-5">
            <!-- الدائرة -->
            <div class="w-40 h-40 rounded-full bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
              <div class="w-32 h-32 rounded-full border-[6px] border-gray-200 relative flex items-center justify-center overflow-hidden">
                <div id="timer-ring" class="absolute inset-0 rounded-full"></div>
                <div class="relative text-center">
                  <div id="timer-time" class="text-2xl font-semibold text-gray-900">25:00</div>
                  <div id="timer-status" class="text-xs text-gray-500 mt-1">Ready</div>
                </div>
              </div>
            </div>

            <!-- أزرار التشغيل + الريست -->
            <div class="flex items-center gap-4">
              <button
                id="timer-play"
                class="w-11 h-11 rounded-full bg-blue-600 shadow-md flex items-center justify-center"
              >
                <i data-lucide="play" class="w-5 h-5 text-white translate-x-[1px]"></i>
              </button>

              <button
                id="timer-reset"
                class="w-10 h-10 rounded-full border border-gray-300 bg-gray-100 flex items-center justify-center"
              >
                <i data-lucide="rotate-ccw" class="w-4 h-4 text-gray-500"></i>
              </button>
            </div>

            <!-- الأوقات -->
            <div class="flex gap-2 text-xs mt-2">
              <button id="timer-25" class="px-4 py-1.5 rounded-full bg-blue-600 text-white">
                25 min
              </button>
              <button id="timer-15" class="px-4 py-1.5 rounded-full bg-gray-100 text-gray-700">
                15 min
              </button>
              <button id="timer-5" class="px-4 py-1.5 rounded-full bg-gray-100 text-gray-700">
                5 min
              </button>
            </div>

            <!-- اختيار الكورس -->
            <div class="w-full mt-3">
              <label class="block text-[11px] text-gray-500 mb-1">Link to Course (Optional)</label>
              <select
                class="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs text-gray-700 bg-white shadow-sm
                       focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option>Select a course</option>
                ${courses.map(c => `<option>${c.name}</option>`).join("")}
              </select>
            </div>
          </div>
        </div>
        </div>

        <!-- Notifications -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-4">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-gray-900 font-semibold text-sm">Recent Notifications</h2>
            <button class="text-blue-600 text-xs hover:text-blue-700">View all</button>
          </div>
          <div class="space-y-3">
            ${notifications.map((notif) => `
              <div class="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <div
                  class="p-2 rounded-lg ${
                    notif.type === "urgent"
                      ? "bg-red-50"
                      : notif.type === "message"
                      ? "bg-blue-50"
                      : "bg-gray-100"
                  }"
                >
                  <i
                    data-lucide="bell"
                    class="w-4 h-4 ${
                      notif.type === "urgent"
                        ? "text-red-600"
                        : notif.type === "message"
                        ? "text-blue-600"
                        : "text-gray-600"
                    }"
                  ></i>
                </div>
                <div class="flex-1">
                  <p class="text-gray-900 text-sm">${notif.text}</p>
                  <p class="text-gray-500 text-xs mt-1">${notif.time}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // == after dashboard render: chart + timer + icons ==
  afterDashboardRender() {
    // run lucide on new elements
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // init chart
    const canvas = document.getElementById("studyProgressChart");
    if (canvas && window.Chart) {
      if (this.studyChart) {
        this.studyChart.destroy();
      }
      const ctx = canvas.getContext("2d");

      // تدرّج أزرق من فوق لتحت
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "rgba(96, 165, 250, 0.5)"); // أزرق أفتح من فوق
      gradient.addColorStop(1, "rgba(191, 219, 254, 0.2)"); // أزرق فاتح جداً تحت

      this.studyChart = new Chart(ctx, {
        type: "line",
        data: {
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          datasets: [
            {
              label: "Study hours",
              data: [2.5, 3.0, 2.5, 4.1, 3.5, 4.5, 4.0],
              fill: true,
              tension: 0.4, // منحنى ناعم
              borderColor: "rgba(96, 165, 250, 1)", // خط أزرق
              borderWidth: 2,
              backgroundColor: gradient,
              pointRadius: 0, // نخفي النقاط العادية
              pointHoverRadius: 6, // نقطة كبيرة عند الـ hover
              pointHoverBackgroundColor: "rgba(59, 130, 246, 1)",
              pointHoverBorderColor: "#ffffff",
              pointHoverBorderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: {
            mode: 'index',
            intersect: false,
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              borderColor: "#E5E7EB",
              borderWidth: 1,
              titleColor: "#6B7280",
              bodyColor: "#111827",
              displayColors: false,
              padding: 10,
              cornerRadius: 6,
              titleFont: { size: 11, weight: 'normal' },
              bodyFont: { size: 12, weight: '500' },
              callbacks: {
                title(ctx) {
                  // Thu
                  return ctx[0].label;
                },
                label(ctx) {
                  // hours : 4.1
                  const value = ctx.parsed.y.toFixed(1);
                  return `hours : ${value}`;
                },
              },
            },
          },
          scales: {
            x: {
              grid: { 
                display: false,
                drawBorder: false,
              },
              ticks: { 
                color: "#9CA3AF", 
                font: { size: 11 },
                padding: 8,
              },
            },
            y: {
              min: 0,
              max: 8,
              ticks: {
                stepSize: 2, // عشان يطلع 0, 2, 4, 6, 8
                color: "#9CA3AF",
                font: { size: 11 },
                padding: 8,
              },
              grid: { 
                color: "rgba(229, 231, 235, 0.5)",
                drawBorder: false,
              },
              title: {
                display: true,
                text: 'Hours',
                color: "#6B7280",
                font: { size: 11 },
                padding: { bottom: 10 }
              }
            },
          },
        },
      });
    }

    // init timer
    this.initTimerControls();
  }

  initTimerControls() {
    const timeEl = document.getElementById("timer-time");
    const statusEl = document.getElementById("timer-status");
    const ringEl = document.getElementById("timer-ring");

    const btn25 = document.getElementById("timer-25");
    const btn15 = document.getElementById("timer-15");
    const btn5 = document.getElementById("timer-5");
    const btnPlay = document.getElementById("timer-play");
    const btnReset = document.getElementById("timer-reset");

    if (!timeEl || !statusEl || !btn25 || !btn15 || !btn5 || !btnPlay || !btnReset) {
      return;
    }

    const updateActiveDuration = (activeBtn) => {
      [btn25, btn15, btn5].forEach((b) => {
        b.classList.remove("bg-blue-600", "text-white");
        b.classList.add("bg-gray-100", "text-gray-700");
      });
      activeBtn.classList.add("bg-blue-600", "text-white");
      activeBtn.classList.remove("bg-gray-100", "text-gray-700");
    };

    const updateUI = () => {
      timeEl.textContent = this.formatTime(this.timerRemaining);
    };

    const animateRing = () => {
      if (!ringEl || !window.anime) return;
      const progress = 1 - this.timerRemaining / this.timerDuration;
      window.anime({
        targets: ringEl,
        background: [
          `conic-gradient(#3B82F6 ${progress * 360}deg, #E5E7EB ${progress * 360}deg)`
        ],
        duration: 300,
        easing: "linear",
      });
    };

    // initial
    this.resetTimerState(25 * 60);
    updateUI();
    animateRing();
    updateActiveDuration(btn25);
    statusEl.textContent = "Ready";

    // duration buttons
    btn25.addEventListener("click", () => {
      this.resetTimerState(25 * 60);
      updateUI();
      animateRing();
      statusEl.textContent = "Ready";
      updateActiveDuration(btn25);
    });

    btn15.addEventListener("click", () => {
      this.resetTimerState(15 * 60);
      updateUI();
      animateRing();
      statusEl.textContent = "Ready";
      updateActiveDuration(btn15);
    });

    btn5.addEventListener("click", () => {
      this.resetTimerState(5 * 60);
      updateUI();
      animateRing();
      statusEl.textContent = "Ready";
      updateActiveDuration(btn5);
    });

    // play / pause
    btnPlay.addEventListener("click", () => {
      if (this.timerInterval) {
        // pause
        clearInterval(this.timerInterval);
        this.timerInterval = null;
        statusEl.textContent = "Paused";
        btnPlay.textContent = "▶";
        return;
      }

      // start
      statusEl.textContent = "Running";
      btnPlay.textContent = "⏸";

      this.timerInterval = setInterval(() => {
        if (this.timerRemaining <= 0) {
          clearInterval(this.timerInterval);
          this.timerInterval = null;
          statusEl.textContent = "Done";
          btnPlay.textContent = "▶";
          this.timerRemaining = 0;
          updateUI();
          animateRing();
          return;
        }
        this.timerRemaining -= 1;
        updateUI();
        animateRing();
      }, 1000);
    });

    // reset
    btnReset.addEventListener("click", () => {
      this.resetTimerState();
      updateUI();
      animateRing();
      statusEl.textContent = "Ready";
      btnPlay.textContent = "▶";
    });
  }
}

// تشغيل التطبيق
const appRoot = document.getElementById("app");
new App(appRoot);
