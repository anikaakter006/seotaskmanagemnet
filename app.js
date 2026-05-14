(function () {
  const STORAGE_KEY = "dailyTodo.tasks.v1";
  const PROJECTS_KEY = "seoTeamFlow.projects.v1";
  const MEMBERS_KEY = "seoTeamFlow.members.v1";
  const MEETINGS_KEY = "seoTeamFlow.meetings.v1";
  const REPORT_SCORES_KEY = "seoTeamFlow.reportScores.v1";
  const LEAD_EMAIL = "aakterats@gmail.com";
  const ASSIGNEE_EMAILS = {
    Me: LEAD_EMAIL,
    Sojib: "sojibats@gmail.com",
    Touhid: "touhid.ahamedats@gmail.com",
    Team: "sojibats@gmail.com,touhid.ahamedats@gmail.com"
  };
  const ASSIGNEE_WHATSAPP = {
    Me: "",
    Sojib: "",
    Touhid: "",
    Team: ""
  };

  const state = {
    tasks: normalizeTasks(loadTasks()),
    projects: loadProjects(),
    members: loadMembers(),
    meetings: loadMeetings(),
    reportScores: loadReportScores(),
    view: "daily",
    taskScreenFilter: "add",
    projectScreenFilter: "add",
    selectedTeamMember: "Me",
    selectedDate: formatDate(new Date())
  };

  const elements = {
    todayLabel: document.querySelector("#todayLabel"),
    progressText: document.querySelector("#progressText"),
    progressBar: document.querySelector("#progressBar"),
    standardCount: document.querySelector("#standardCount"),
    mediumCount: document.querySelector("#mediumCount"),
    completeCount: document.querySelector("#completeCount"),
    sidebarTotalWork: document.querySelector("#sidebarTotalWork"),
    sidebarPendingWork: document.querySelector("#sidebarPendingWork"),
    sidebarCompleteWork: document.querySelector("#sidebarCompleteWork"),
    sidebarPendingBar: document.querySelector("#sidebarPendingBar"),
    sidebarCompleteBar: document.querySelector("#sidebarCompleteBar"),
    sidebarDonutLabel: document.querySelector("#sidebarDonutLabel"),
    sidebarMiniDonut: document.querySelector(".mini-donut"),
    meProgress: document.querySelector("#meProgress"),
    meSummary: document.querySelector("#meSummary"),
    sojibProgress: document.querySelector("#sojibProgress"),
    sojibSummary: document.querySelector("#sojibSummary"),
    touhidProgress: document.querySelector("#touhidProgress"),
    touhidSummary: document.querySelector("#touhidSummary"),
    teamProgress: document.querySelector("#teamProgress"),
    teamSummary: document.querySelector("#teamSummary"),
    dailyCount: document.querySelector("#dailyCount"),
    weeklyCount: document.querySelector("#weeklyCount"),
    monthlyCount: document.querySelector("#monthlyCount"),
    upcomingCount: document.querySelector("#upcomingCount"),
    doneCount: document.querySelector("#doneCount"),
    viewTitle: document.querySelector("#viewTitle"),
    statusDonut: document.querySelector("#statusDonut"),
    categoryChart: document.querySelector("#categoryChart"),
    assigneeChart: document.querySelector("#assigneeChart"),
    overdueChart: document.querySelector("#overdueChart"),
    metricTotalTasks: document.querySelector("#metricTotalTasks"),
    metricCompletedTasks: document.querySelector("#metricCompletedTasks"),
    metricActiveProjects: document.querySelector("#metricActiveProjects"),
    metricAvgKpi: document.querySelector("#metricAvgKpi"),
    dailyColumn: document.querySelector("#dailyColumn"),
    weeklyColumn: document.querySelector("#weeklyColumn"),
    monthlyColumn: document.querySelector("#monthlyColumn"),
    kanbanDailyCount: document.querySelector("#kanbanDailyCount"),
    kanbanWeeklyCount: document.querySelector("#kanbanWeeklyCount"),
    kanbanMonthlyCount: document.querySelector("#kanbanMonthlyCount"),
    datePicker: document.querySelector("#datePicker"),
    taskForm: document.querySelector("#taskForm"),
    projectName: document.querySelector("#projectName"),
    taskTitle: document.querySelector("#taskTitle"),
    workLink: document.querySelector("#workLink"),
    startDate: document.querySelector("#startDate"),
    endDate: document.querySelector("#endDate"),
    taskAssignee: document.querySelector("#taskAssignee"),
    taskCategory: document.querySelector("#taskCategory"),
    taskCadence: document.querySelector("#taskCadence"),
    taskStatus: document.querySelector("#taskStatus"),
    taskPriority: document.querySelector("#taskPriority"),
    taskNotify: document.querySelector("#taskNotify"),
    taskRecurring: document.querySelector("#taskRecurring"),
    taskHandover: document.querySelector("#taskHandover"),
    taskProgress: document.querySelector("#taskProgress"),
    taskList: document.querySelector("#taskList"),
    taskTemplate: document.querySelector("#taskTemplate"),
    kanbanTemplate: document.querySelector("#kanbanTemplate"),
    exportButton: document.querySelector("#exportButton"),
    importInput: document.querySelector("#importInput"),
    clearDoneButton: document.querySelector("#clearDoneButton"),
    focusProject: document.querySelector("#focusProject"),
    focusWork: document.querySelector("#focusWork"),
    focusLink: document.querySelector("#focusLink"),
    focusStart: document.querySelector("#focusStart"),
    focusEnd: document.querySelector("#focusEnd"),
    calendarRange: document.querySelector("#calendarRange"),
    screenLinks: document.querySelectorAll(".screen-link"),
    appScreens: document.querySelectorAll(".app-screen"),
    taskInfoList: document.querySelector("#taskInfoList"),
    taskViewCards: document.querySelectorAll(".task-view-card"),
    addTaskViewCount: document.querySelector("#addTaskViewCount"),
    completeTaskViewCount: document.querySelector("#completeTaskViewCount"),
    pendingTaskViewCount: document.querySelector("#pendingTaskViewCount"),
    screenTaskForm: document.querySelector("#screenTaskForm"),
    screenTaskAssignee: document.querySelector("#screenTaskAssignee"),
    screenTaskTitle: document.querySelector("#screenTaskTitle"),
    screenTaskProject: document.querySelector("#screenTaskProject"),
    screenTaskCategory: document.querySelector("#screenTaskCategory"),
    screenTaskCadence: document.querySelector("#screenTaskCadence"),
    screenTaskNotify: document.querySelector("#screenTaskNotify"),
    screenTaskProgress: document.querySelector("#screenTaskProgress"),
    screenTaskPriority: document.querySelector("#screenTaskPriority"),
    screenTaskDeadline: document.querySelector("#screenTaskDeadline"),
    screenTaskLink: document.querySelector("#screenTaskLink"),
    screenTaskStatus: document.querySelector("#screenTaskStatus"),
    screenTaskDone: document.querySelector("#screenTaskDone"),
    projectInfoList: document.querySelector("#projectInfoList"),
    projectViewCards: document.querySelectorAll(".project-view-card"),
    addProjectViewCount: document.querySelector("#addProjectViewCount"),
    pendingProjectViewCount: document.querySelector("#pendingProjectViewCount"),
    completeProjectViewCount: document.querySelector("#completeProjectViewCount"),
    projectForm: document.querySelector("#projectForm"),
    projectFormName: document.querySelector("#projectFormName"),
    projectFormLink: document.querySelector("#projectFormLink"),
    projectFormReport: document.querySelector("#projectFormReport"),
    projectFormReportLink: document.querySelector("#projectFormReportLink"),
    projectFormReportFile: document.querySelector("#projectFormReportFile"),
    projectFormProblem: document.querySelector("#projectFormProblem"),
    projectFormProblemLink: document.querySelector("#projectFormProblemLink"),
    projectFormProblemFile: document.querySelector("#projectFormProblemFile"),
    projectFormPlan: document.querySelector("#projectFormPlan"),
    projectFormPlanLink: document.querySelector("#projectFormPlanLink"),
    projectFormPlanFile: document.querySelector("#projectFormPlanFile"),
    projectFormStatus: document.querySelector("#projectFormStatus"),
    projectFormMember: document.querySelector("#projectFormMember"),
    projectFormNotify: document.querySelector("#projectFormNotify"),
    teamKpiGrid: document.querySelector("#teamKpiGrid"),
    teamMemberForm: document.querySelector("#teamMemberForm"),
    teamMemberName: document.querySelector("#teamMemberName"),
    teamMemberEmail: document.querySelector("#teamMemberEmail"),
    teamMemberDepartment: document.querySelector("#teamMemberDepartment"),
    teamMemberRole: document.querySelector("#teamMemberRole"),
    teamMemberList: document.querySelector("#teamMemberList"),
    selectedMemberName: document.querySelector("#selectedMemberName"),
    selectedMemberRole: document.querySelector("#selectedMemberRole"),
    teamKpiPeriod: document.querySelector("#teamKpiPeriod"),
    teamKpiDate: document.querySelector("#teamKpiDate"),
    memberAssignedCount: document.querySelector("#memberAssignedCount"),
    memberCompleteCount: document.querySelector("#memberCompleteCount"),
    memberPendingCount: document.querySelector("#memberPendingCount"),
    memberKpiScore: document.querySelector("#memberKpiScore"),
    memberKpiRating: document.querySelector("#memberKpiRating"),
    teamReportLink: document.querySelector("#teamReportLink"),
    teamReportFile: document.querySelector("#teamReportFile"),
    teamReportNotes: document.querySelector("#teamReportNotes"),
    analyzeReportButton: document.querySelector("#analyzeReportButton"),
    teamAnalysisOutput: document.querySelector("#teamAnalysisOutput"),
    pendingSummary: document.querySelector("#pendingSummary"),
    chatForm: document.querySelector("#chatForm"),
    chatMember: document.querySelector("#chatMember"),
    chatChannel: document.querySelector("#chatChannel"),
    chatMessage: document.querySelector("#chatMessage"),
    chatResult: document.querySelector("#chatResult"),
    meetingForm: document.querySelector("#meetingForm"),
    meetingTitle: document.querySelector("#meetingTitle"),
    meetingMembers: document.querySelector("#meetingMembers"),
    meetingDate: document.querySelector("#meetingDate"),
    meetingTime: document.querySelector("#meetingTime"),
    meetingLink: document.querySelector("#meetingLink"),
    meetingStatus: document.querySelector("#meetingStatus"),
    createMeetButton: document.querySelector("#createMeetButton"),
    meetingList: document.querySelector("#meetingList"),
    dailyReportButton: document.querySelector("#dailyReportButton"),
    weeklyReportButton: document.querySelector("#weeklyReportButton"),
    monthlyReportButton: document.querySelector("#monthlyReportButton"),
    kpiWarningButton: document.querySelector("#kpiWarningButton"),
    reportOutput: document.querySelector("#reportOutput"),
    darkModeToggle: document.querySelector("#darkModeToggle"),
    faqMode: document.querySelector("#faqMode"),
    faqQuestion: document.querySelector("#faqQuestion"),
    faqAnswerButton: document.querySelector("#faqAnswerButton"),
    faqAnswer: document.querySelector("#faqAnswer"),
    tabButtons: document.querySelectorAll(".tab-button")
  };

  elements.datePicker.value = state.selectedDate;
  elements.startDate.value = state.selectedDate;
  elements.endDate.value = state.selectedDate;
  if (elements.screenTaskDeadline) elements.screenTaskDeadline.value = state.selectedDate;
  if (elements.teamKpiDate) elements.teamKpiDate.value = state.selectedDate;
  if (elements.meetingDate) elements.meetingDate.value = state.selectedDate;
  elements.todayLabel.textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(new Date());

  elements.taskForm.addEventListener("submit", addTask);
  if (elements.screenTaskForm) elements.screenTaskForm.addEventListener("submit", addTaskFromTasksScreen);
  if (elements.projectForm) elements.projectForm.addEventListener("submit", addProject);
  if (elements.teamMemberForm) elements.teamMemberForm.addEventListener("submit", addTeamMember);
  if (elements.teamKpiPeriod) elements.teamKpiPeriod.addEventListener("change", renderTeamMembers);
  if (elements.teamKpiDate) elements.teamKpiDate.addEventListener("change", renderTeamMembers);
  if (elements.analyzeReportButton) elements.analyzeReportButton.addEventListener("click", analyzeTeamReport);
  if (elements.chatForm) elements.chatForm.addEventListener("submit", sendChatMessage);
  if (elements.meetingForm) elements.meetingForm.addEventListener("submit", addMeeting);
  if (elements.createMeetButton) elements.createMeetButton.addEventListener("click", createMeetLink);
  elements.datePicker.addEventListener("change", function () {
    state.selectedDate = elements.datePicker.value || formatDate(new Date());
    if (elements.screenTaskDeadline) elements.screenTaskDeadline.value = state.selectedDate;
    render();
  });
  elements.exportButton.addEventListener("click", exportTasks);
  elements.importInput.addEventListener("change", importTasks);
  elements.clearDoneButton.addEventListener("click", clearDoneTasks);
  elements.dailyReportButton.addEventListener("click", function () { generateReport("daily"); });
  elements.weeklyReportButton.addEventListener("click", function () { generateReport("weekly"); });
  elements.monthlyReportButton.addEventListener("click", function () { generateReport("monthly"); });
  elements.kpiWarningButton.addEventListener("click", function () { runKpiWarnings(true); });
  elements.faqAnswerButton.addEventListener("click", answerFaq);
  elements.darkModeToggle.addEventListener("change", function () {
    document.body.classList.toggle("dark-mode", elements.darkModeToggle.checked);
    localStorage.setItem("seoTeamFlow.darkMode", String(elements.darkModeToggle.checked));
  });

  if (localStorage.getItem("seoTeamFlow.darkMode") === "true") {
    elements.darkModeToggle.checked = true;
    document.body.classList.add("dark-mode");
  }

  elements.screenLinks.forEach(function (button) {
    button.addEventListener("click", function () {
      showScreen(button.dataset.screen);
    });
  });

  elements.tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      state.view = button.dataset.view;
      render();
    });
  });

  elements.taskViewCards.forEach(function (button) {
    button.addEventListener("click", function () {
      state.taskScreenFilter = button.dataset.taskFilter;
      if (state.taskScreenFilter === "add" && elements.screenTaskTitle) {
        elements.screenTaskTitle.focus();
      }
      renderScreenData();
    });
  });

  elements.projectViewCards.forEach(function (button) {
    button.addEventListener("click", function () {
      state.projectScreenFilter = button.dataset.projectFilter;
      if (state.projectScreenFilter === "add" && elements.projectFormName) {
        elements.projectFormName.focus();
      }
      renderProjectInfoList();
    });
  });

  syncMemberOptions();
  render();

  function addTask(event) {
    event.preventDefault();
    const projectName = elements.projectName.value.trim() || "SEO Project";
    const title = elements.taskTitle.value.trim();
    if (!title) return;

    const progress = progressFromInput(elements.taskProgress.value, elements.taskStatus.value);
    const status = progress === 100 ? "complete" : elements.taskStatus.value;
    const endDate = elements.endDate.value || state.selectedDate;
    const task = {
      id: createId(),
      title,
      projectName,
      workLink: elements.workLink.value.trim(),
      startDate: elements.startDate.value || state.selectedDate,
      endDate,
      date: endDate,
      assignee: elements.taskAssignee.value,
      category: elements.taskCategory.value,
      cadence: elements.taskCadence.value,
      status,
      priority: elements.taskPriority.value,
      notifyChannel: elements.taskNotify.value,
      recurring: elements.taskRecurring.value,
      handoverTo: elements.taskHandover.value,
      progress,
      done: status === "complete" || progress === 100,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: status === "complete" || progress === 100 ? new Date().toISOString() : null,
      assignmentEmailSent: true,
      completionEmailSent: false
    };

    state.tasks.unshift(task);

    elements.projectName.value = "";
    elements.taskTitle.value = "";
    elements.workLink.value = "";
    elements.startDate.value = state.selectedDate;
    elements.endDate.value = state.selectedDate;
    elements.taskAssignee.value = "Me";
    elements.taskCategory.value = "Backlink";
    elements.taskCadence.value = "daily";
    elements.taskStatus.value = "standard";
    elements.taskPriority.value = "normal";
    elements.taskNotify.value = "all";
    elements.taskRecurring.value = "none";
    elements.taskHandover.value = "";
    elements.taskProgress.value = "0";
    saveTasks();
    render();
    sendAssignmentNotification(task);
    elements.taskTitle.focus();
  }

  function addTaskFromTasksScreen(event) {
    event.preventDefault();
    const title = elements.screenTaskTitle.value.trim();
    const projectName = elements.screenTaskProject.value.trim() || "SEO Project";
    if (!title) return;

    const inputProgress = progressFromInput(elements.screenTaskProgress.value, elements.screenTaskStatus.value);
    const isDone = elements.screenTaskDone.checked || elements.screenTaskStatus.value === "complete" || inputProgress >= 100;
    const deadline = elements.screenTaskDeadline.value || state.selectedDate;
    const task = {
      id: createId(),
      title,
      projectName,
      workLink: elements.screenTaskLink.value.trim(),
      startDate: state.selectedDate,
      endDate: deadline,
      date: deadline,
      assignee: elements.screenTaskAssignee.value,
      category: elements.screenTaskCategory.value,
      cadence: elements.screenTaskCadence.value,
      status: isDone ? "complete" : elements.screenTaskStatus.value,
      priority: elements.screenTaskPriority.value,
      notifyChannel: elements.screenTaskNotify.value,
      recurring: "none",
      handoverTo: "",
      progress: isDone ? 100 : inputProgress,
      done: isDone,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: isDone ? new Date().toISOString() : null,
      assignmentEmailSent: true,
      completionEmailSent: isDone
    };

    state.tasks.unshift(task);
    saveTasks();
    render();
    sendAssignmentNotification(task);
    if (isDone) openCompletionEmail(task);

    elements.screenTaskTitle.value = "";
    elements.screenTaskProject.value = "";
    elements.screenTaskLink.value = "";
    elements.screenTaskAssignee.value = "Me";
    elements.screenTaskCategory.value = "Backlink";
    elements.screenTaskCadence.value = "daily";
    elements.screenTaskNotify.value = "all";
    elements.screenTaskPriority.value = "normal";
    elements.screenTaskStatus.value = "standard";
    elements.screenTaskProgress.value = "0";
    elements.screenTaskDone.checked = false;
    elements.screenTaskDeadline.value = state.selectedDate;
    elements.screenTaskTitle.focus();
  }

  function addProject(event) {
    event.preventDefault();
    const name = elements.projectFormName.value.trim();
    if (!name) return;

    const project = {
      id: createId(),
      name,
      link: elements.projectFormLink.value.trim(),
      report: elements.projectFormReport.value.trim(),
      reportLink: elements.projectFormReportLink.value.trim(),
      reportFile: selectedFileName(elements.projectFormReportFile),
      problem: elements.projectFormProblem.value.trim(),
      problemLink: elements.projectFormProblemLink.value.trim(),
      problemFile: selectedFileName(elements.projectFormProblemFile),
      plan: elements.projectFormPlan.value.trim(),
      planLink: elements.projectFormPlanLink.value.trim(),
      planFile: selectedFileName(elements.projectFormPlanFile),
      status: elements.projectFormStatus.value,
      member: elements.projectFormMember.value,
      notifyChannel: elements.projectFormNotify.value,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    state.projects.unshift(project);
    saveProjects();
    render();
    sendProjectNotification(project);

    elements.projectFormName.value = "";
    elements.projectFormLink.value = "";
    elements.projectFormReport.value = "";
    elements.projectFormReportLink.value = "";
    elements.projectFormReportFile.value = "";
    elements.projectFormProblem.value = "";
    elements.projectFormProblemLink.value = "";
    elements.projectFormProblemFile.value = "";
    elements.projectFormPlan.value = "";
    elements.projectFormPlanLink.value = "";
    elements.projectFormPlanFile.value = "";
    elements.projectFormStatus.value = "pending";
    elements.projectFormMember.value = "Me";
    elements.projectFormNotify.value = "email";
    elements.projectFormName.focus();
  }

  function removeProject(id) {
    state.projects = state.projects.filter(function (project) { return project.id !== id; });
    saveProjects();
    render();
  }

  function sendChatMessage(event) {
    event.preventDefault();
    const member = state.members.find(function (item) { return item.name === elements.chatMember.value; });
    const message = elements.chatMessage.value.trim();
    if (!member || !message) return;

    const channel = elements.chatChannel.value;
    if (channel === "google") {
      postTextToGoogleChat(message);
    } else if (channel === "whatsapp") {
      window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank", "noopener");
    } else {
      window.open("https://t.me/share/url?text=" + encodeURIComponent(message), "_blank", "noopener");
    }

    elements.chatResult.innerHTML = "<strong>Message ready</strong><p>" + channelLabel(channel) + " message opened for " + member.name + ".</p>";
    elements.chatMessage.value = "";
  }

  function createMeetLink() {
    window.open("https://meet.google.com/new", "_blank", "noopener");
    elements.meetingLink.placeholder = "Paste generated Google Meet link here";
  }

  function addMeeting(event) {
    event.preventDefault();
    const selectedMembers = Array.from(elements.meetingMembers.selectedOptions).map(function (option) { return option.value; });
    if (!elements.meetingTitle.value.trim() || !elements.meetingDate.value || !elements.meetingTime.value) return;

    const meeting = {
      id: createId(),
      title: elements.meetingTitle.value.trim(),
      members: selectedMembers,
      date: elements.meetingDate.value,
      time: elements.meetingTime.value,
      link: elements.meetingLink.value.trim(),
      status: elements.meetingStatus.value,
      createdAt: new Date().toISOString()
    };
    state.meetings.unshift(meeting);
    saveMeetings();
    renderMeetings();
    elements.meetingTitle.value = "";
    elements.meetingLink.value = "";
    elements.meetingStatus.value = "pending";
  }

  function updateMeetingStatus(id, status) {
    state.meetings = state.meetings.map(function (meeting) {
      return meeting.id === id ? Object.assign({}, meeting, { status: status }) : meeting;
    });
    saveMeetings();
    renderMeetings();
  }

  function analyzeTeamReport() {
    const notes = elements.teamReportNotes.value.trim();
    const hasFile = selectedFileName(elements.teamReportFile);
    const hasLink = elements.teamReportLink.value.trim();
    const member = state.selectedTeamMember;
    const period = elements.teamKpiPeriod.value || "weekly";
    const date = elements.teamKpiDate.value || state.selectedDate;
    const tasks = tasksForMemberPeriod(member, date, period);
    const baseKpi = completionKpi(tasks);
    let score = Math.round(baseKpi * 0.5);
    if (notes.length > 120) score += 20;
    if (notes.length > 300) score += 10;
    if (hasFile) score += 10;
    if (hasLink) score += 10;
    score = Math.max(0, Math.min(100, score));
    state.reportScores[reportScoreKey(member, period, date)] = {
      score,
      notes,
      link: hasLink,
      file: hasFile,
      updatedAt: new Date().toISOString()
    };
    saveReportScores();
    renderTeamMembers();
    elements.teamAnalysisOutput.textContent = "ChatGPT-style analysis mark: " + score + "/100. This report mark has been added to " + member + "'s " + period + " KPI for " + readableDate(date) + ".";
  }

  function addTeamMember(event) {
    event.preventDefault();
    const name = elements.teamMemberName.value.trim();
    const email = elements.teamMemberEmail.value.trim();
    const department = elements.teamMemberDepartment.value.trim();
    const role = elements.teamMemberRole.value.trim();
    if (!name || !email || !department || !role) return;

    const existing = state.members.find(function (member) {
      return member.name.toLowerCase() === name.toLowerCase();
    });
    if (existing) {
      window.alert("This team member already exists.");
      return;
    }

    state.members.push({ name, email, department, role, image: "" });
    state.selectedTeamMember = name;
    saveMembers();
    syncMemberOptions();
    render();

    elements.teamMemberName.value = "";
    elements.teamMemberEmail.value = "";
    elements.teamMemberDepartment.value = "";
    elements.teamMemberRole.value = "";
    elements.teamMemberName.focus();
  }

  function selectedFileName(input) {
    return input && input.files && input.files[0] ? input.files[0].name : "";
  }

  function render() {
    elements.tabButtons.forEach(function (button) {
      const isActive = button.dataset.view === state.view;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    const selectedDayTasks = tasksForDate(state.selectedDate);
    const progress = averageProgress(selectedDayTasks);

    elements.progressText.textContent = progress + "%";
    elements.progressBar.style.width = progress + "%";
    elements.standardCount.textContent = selectedDayTasks.filter(function (task) { return task.status === "standard"; }).length;
    elements.mediumCount.textContent = selectedDayTasks.filter(function (task) { return task.status === "medium"; }).length;
    elements.completeCount.textContent = selectedDayTasks.filter(function (task) { return task.status === "complete"; }).length;
    renderSidebarWorkChart();
    elements.dailyCount.textContent = state.tasks.filter(function (task) {
      return !task.done && task.date === state.selectedDate && task.cadence === "daily";
    }).length;
    elements.weeklyCount.textContent = state.tasks.filter(function (task) {
      return !task.done && task.cadence === "weekly" && isSameWeek(task.date, state.selectedDate);
    }).length;
    elements.monthlyCount.textContent = state.tasks.filter(function (task) {
      return !task.done && task.cadence === "monthly" && isSameMonth(task.date, state.selectedDate);
    }).length;
    elements.upcomingCount.textContent = state.tasks.filter(function (task) {
      return !task.done && task.date > state.selectedDate;
    }).length;
    elements.doneCount.textContent = state.tasks.filter(function (task) { return task.done; }).length;
    renderPerformanceMetrics();
    renderTeamDashboard();
    renderProjectFocus();
    renderReportCharts();
    renderKanbanBoard();
    renderScreenData();
    runKpiWarnings(false);

    const visibleTasks = getVisibleTasks();
    elements.taskList.replaceChildren();
    elements.viewTitle.textContent = getTitle(visibleTasks.length);

    if (!visibleTasks.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = getEmptyText();
      elements.taskList.append(empty);
      return;
    }

    visibleTasks.forEach(function (task) {
      elements.taskList.append(createTaskNode(task));
    });
  }

  function createTaskNode(task) {
    const node = elements.taskTemplate.content.firstElementChild.cloneNode(true);
    const checkbox = node.querySelector("input[type='checkbox']");
    const nameInput = node.querySelector(".task-name");
    const statusControl = node.querySelector(".status-control");
    const progressInput = node.querySelector(".progress-input");
    const progressBar = node.querySelector(".task-progress span");
    const priorityPill = node.querySelector(".priority-pill");
    const projectPill = node.querySelector(".project-pill");
    const assigneePill = node.querySelector(".assignee-pill");
    const categoryPill = node.querySelector(".category-pill");
    const cadencePill = node.querySelector(".cadence-pill");
    const statusPill = node.querySelector(".status-pill");
    const progressPill = node.querySelector(".progress-pill");
    const datePill = node.querySelector(".date-pill");
    const workLinkPill = node.querySelector(".work-link-pill");
    const updatedPill = node.querySelector(".updated-pill");
    const emailButton = node.querySelector(".email-task");
    const whatsappButton = node.querySelector(".whatsapp-task");
    const chatButton = node.querySelector(".chat-task");
    const deleteButton = node.querySelector(".delete-task");

    node.classList.toggle("done", task.done);
    node.classList.add("task-tracking-" + task.status);
    checkbox.checked = task.done;
    nameInput.value = task.title;
    statusControl.value = task.status;
    statusControl.classList.add("tracking-select-" + task.status);
    progressInput.value = task.progress;
    progressBar.style.width = task.progress + "%";
    priorityPill.textContent = task.priority;
    priorityPill.classList.add("priority-" + task.priority);
    projectPill.textContent = task.projectName;
    assigneePill.textContent = task.assignee;
    assigneePill.classList.add("assignee-" + slug(task.assignee));
    categoryPill.textContent = task.category;
    categoryPill.classList.add("category-" + slug(task.category));
    cadencePill.textContent = task.cadence === "weekly" ? "Weekly" : "Daily";
    cadencePill.classList.add("cadence-" + task.cadence);
    statusPill.textContent = statusLabel(task.status);
    statusPill.classList.add("tracking-" + task.status);
    progressPill.textContent = task.progress + "% done";
    progressPill.classList.add("progress-" + progressTone(task.progress));
    datePill.textContent = readableDate(task.date);
    if (task.workLink) {
      workLinkPill.href = task.workLink;
      workLinkPill.hidden = false;
    } else {
      workLinkPill.hidden = true;
    }
    updatedPill.textContent = task.completedAt ? "Done " + readableDate(task.completedAt.slice(0, 10)) : "Updated " + readableDate((task.updatedAt || task.createdAt).slice(0, 10));

    checkbox.addEventListener("change", function () {
      updateTask(task.id, {
        done: checkbox.checked,
        status: checkbox.checked ? "complete" : "medium",
        progress: checkbox.checked ? 100 : Math.min(task.progress || 0, 95),
        updatedAt: new Date().toISOString(),
        completedAt: checkbox.checked ? new Date().toISOString() : null
      });
    });

    statusControl.addEventListener("change", function () {
      const nextProgress = statusControl.value === "complete" ? 100 : Math.min(progressValue(progressInput.value), 95);
      updateTask(task.id, {
        status: statusControl.value,
        done: statusControl.value === "complete",
        progress: nextProgress,
        updatedAt: new Date().toISOString(),
        completedAt: statusControl.value === "complete" ? new Date().toISOString() : null
      });
    });

    progressInput.addEventListener("change", function () {
      const nextProgress = progressValue(progressInput.value);
      updateTask(task.id, {
        progress: nextProgress,
        status: statusFromProgress(nextProgress),
        done: nextProgress === 100,
        updatedAt: new Date().toISOString(),
        completedAt: nextProgress === 100 ? new Date().toISOString() : null
      });
    });

    emailButton.addEventListener("click", function () {
      openAssignmentEmail(task);
      updateTask(task.id, { assignmentEmailSent: true, updatedAt: new Date().toISOString() }, { skipCompletionEmail: true });
    });

    whatsappButton.addEventListener("click", function () {
      openWhatsAppMessage(task);
    });

    chatButton.addEventListener("click", function () {
      postGoogleChat(task);
    });

    nameInput.addEventListener("change", function () {
      const title = nameInput.value.trim();
      if (!title) {
        removeTask(task.id);
        return;
      }
      updateTask(task.id, { title, updatedAt: new Date().toISOString() });
    });

    deleteButton.addEventListener("click", function () {
      removeTask(task.id);
    });

    return node;
  }

  function getVisibleTasks() {
    const tasks = state.tasks.slice().sort(function (a, b) {
      return a.done - b.done || a.date.localeCompare(b.date) || priorityWeight(b.priority) - priorityWeight(a.priority);
    });

    if (state.view === "daily") {
      return tasks.filter(function (task) {
        return task.date === state.selectedDate && task.cadence === "daily";
      });
    }

    if (state.view === "weekly") {
      return tasks.filter(function (task) {
        return task.cadence === "weekly" && isSameWeek(task.date, state.selectedDate);
      });
    }

    if (state.view === "monthly") {
      return tasks.filter(function (task) {
        return task.cadence === "monthly" && isSameMonth(task.date, state.selectedDate);
      });
    }

    if (state.view === "upcoming") {
      return tasks.filter(function (task) { return !task.done && task.date > state.selectedDate; });
    }

    return tasks.filter(function (task) { return task.done; });
  }

  function getTitle(count) {
    if (state.view === "daily") return count ? "Daily SEO assignment board." : "No daily SEO tasks for this date.";
    if (state.view === "weekly") return count ? "Weekly SEO execution board." : "No weekly SEO tasks for this week.";
    if (state.view === "monthly") return count ? "Monthly SEO growth board." : "No monthly SEO tasks for this month.";
    if (state.view === "upcoming") return count ? "Upcoming work is lined up." : "No upcoming tasks yet.";
    if (state.view === "done") return count ? "Completed tasks." : "Nothing marked done yet.";
    return "Plan and track the team's SEO work.";
  }

  function getEmptyText() {
    if (state.view === "daily") return "Add daily work for yourself, Sojib, Touhid, or the whole team.";
    if (state.view === "weekly") return "Add weekly SEO priorities for this week.";
    if (state.view === "monthly") return "Add monthly SEO campaigns, audits, and reporting work.";
    if (state.view === "upcoming") return "Future tasks will appear here.";
    if (state.view === "done") return "Completed tasks will appear here.";
    return "Add the first SEO task.";
  }

  function updateTask(id, changes, options) {
    let completedTask = null;
    state.tasks = state.tasks.map(function (task) {
      if (task.id !== id) return task;
      const updatedTask = Object.assign({}, task, changes);
      if (!task.done && updatedTask.done && !updatedTask.completionEmailSent) {
        completedTask = Object.assign({}, updatedTask, { completionEmailSent: true });
        return completedTask;
      }
      return updatedTask;
    });
    saveTasks();
    render();
    if (completedTask && !(options && options.skipCompletionEmail)) {
      openCompletionEmail(completedTask);
    }
  }

  function showScreen(screenId) {
    elements.appScreens.forEach(function (screen) {
      screen.classList.toggle("active-screen", screen.id === screenId);
    });
    elements.screenLinks.forEach(function (button) {
      button.classList.toggle("active-menu", button.dataset.screen === screenId);
    });
  }

  function renderScreenData() {
    renderTaskInfoList();
    renderProjectInfoList();
    renderTeamKpis();
    renderTeamMembers();
    renderMeetings();
  }

  function renderTaskInfoList() {
    elements.taskInfoList.replaceChildren();
    updateTaskViewCards();
    const filteredTasks = getTaskScreenTasks();
    filteredTasks.slice(0, 12).forEach(function (task) {
      elements.taskInfoList.append(createTaskNode(task));
    });
    if (!filteredTasks.length) {
      const message = state.taskScreenFilter === "complete"
        ? "Completed tasks will appear here."
        : state.taskScreenFilter === "pending"
          ? "No pending tasks right now."
          : "Add your first SEO task from this page.";
      elements.taskInfoList.append(createInfoRow("No tasks found", message));
    }
  }

  function getTaskScreenTasks() {
    const tasks = state.tasks.slice().sort(function (a, b) {
      return a.done - b.done || (b.updatedAt || b.createdAt || "").localeCompare(a.updatedAt || a.createdAt || "");
    });
    if (state.taskScreenFilter === "complete") {
      return tasks.filter(function (task) { return task.done || task.status === "complete"; });
    }
    if (state.taskScreenFilter === "pending") {
      return tasks.filter(function (task) { return !task.done && task.status !== "complete"; });
    }
    return tasks;
  }

  function updateTaskViewCards() {
    const completed = state.tasks.filter(function (task) { return task.done || task.status === "complete"; }).length;
    const pending = state.tasks.length - completed;
    if (elements.addTaskViewCount) elements.addTaskViewCount.textContent = state.tasks.length + " total tasks";
    if (elements.completeTaskViewCount) elements.completeTaskViewCount.textContent = completed + " completed";
    if (elements.pendingTaskViewCount) elements.pendingTaskViewCount.textContent = pending + " pending";
    elements.taskViewCards.forEach(function (button) {
      button.classList.toggle("active", button.dataset.taskFilter === state.taskScreenFilter);
    });
  }

  function renderProjectInfoList() {
    elements.projectInfoList.replaceChildren();
    updateProjectViewCards();
    const projects = getProjectScreenProjects();
    projects.forEach(function (project) {
      elements.projectInfoList.append(createProjectCard(project));
    });
    if (!projects.length) {
      const message = state.projectScreenFilter === "complete"
        ? "Completed projects will appear here."
        : state.projectScreenFilter === "pending"
          ? "No pending projects right now."
          : "Add your first SEO project from this page.";
      elements.projectInfoList.append(createInfoRow("No projects found", message));
    }
  }

  function getProjectScreenProjects() {
    const projects = state.projects.slice().sort(function (a, b) {
      return (b.updatedAt || b.createdAt || "").localeCompare(a.updatedAt || a.createdAt || "");
    });
    if (state.projectScreenFilter === "pending") {
      return projects.filter(function (project) { return project.status !== "complete"; });
    }
    if (state.projectScreenFilter === "complete") {
      return projects.filter(function (project) { return project.status === "complete"; });
    }
    return projects;
  }

  function updateProjectViewCards() {
    const complete = state.projects.filter(function (project) { return project.status === "complete"; }).length;
    const pending = state.projects.length - complete;
    if (elements.addProjectViewCount) elements.addProjectViewCount.textContent = state.projects.length + " total projects";
    if (elements.pendingProjectViewCount) elements.pendingProjectViewCount.textContent = pending + " pending";
    if (elements.completeProjectViewCount) elements.completeProjectViewCount.textContent = complete + " complete";
    elements.projectViewCards.forEach(function (button) {
      button.classList.toggle("active", button.dataset.projectFilter === state.projectScreenFilter);
    });
    if (elements.projectForm) {
      elements.projectForm.hidden = state.projectScreenFilter !== "add";
    }
  }

  function renderMeetings() {
    if (!elements.meetingList) return;
    elements.meetingList.replaceChildren();
    state.meetings.forEach(function (meeting) {
      const card = document.createElement("article");
      card.className = "meeting-card meeting-" + meeting.status;
      const memberText = meeting.members.length ? meeting.members.join(", ") : "No member selected";
      const copy = document.createElement("div");
      const title = document.createElement("strong");
      const meta = document.createElement("span");
      title.textContent = meeting.title;
      meta.textContent = memberText + " / " + readableDate(meeting.date) + " / " + meeting.time + " / " + (meeting.status === "done" ? "Done" : "Pending");
      copy.append(title, meta);
      const actions = document.createElement("div");
      if (meeting.link) {
        const link = document.createElement("a");
        link.href = meeting.link;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "Open Meet";
        actions.append(link);
      }
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.textContent = meeting.status === "done" ? "Done" : "Mark Done";
      toggle.disabled = meeting.status === "done";
      toggle.addEventListener("click", function () { updateMeetingStatus(meeting.id, "done"); });
      actions.append(toggle);
      card.append(copy, actions);
      elements.meetingList.append(card);
    });
    if (!state.meetings.length) elements.meetingList.append(createInfoRow("No meetings yet", "Schedule your first team meeting."));
  }

  function createProjectCard(project) {
    const card = document.createElement("article");
    card.className = "project-list-card project-status-" + project.status;

    const header = document.createElement("div");
    header.className = "project-card-header";
    const title = document.createElement("strong");
    title.textContent = project.name;
    const status = document.createElement("span");
    status.textContent = project.status === "complete" ? "Complete" : "Pending";
    header.append(title, status);

    const body = document.createElement("div");
    body.className = "project-card-body";
    body.append(projectLine("Team Member", project.member));
    body.append(projectLine("Report", project.report || "No report added"));
    body.append(projectResourceLine("Report File/Link", project.reportLink, project.reportFile));
    body.append(projectLine("Problem", project.problem || "No problem added"));
    body.append(projectResourceLine("Problem File/Link", project.problemLink, project.problemFile));
    body.append(projectLine("Plan", project.plan || "No plan added"));
    body.append(projectResourceLine("Plan File/Link", project.planLink, project.planFile));

    const actions = document.createElement("div");
    actions.className = "project-card-actions";
    if (project.link) {
      const link = document.createElement("a");
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Open Project";
      actions.append(link);
    }
    const sendButton = document.createElement("button");
    sendButton.type = "button";
    sendButton.textContent = "Send Update";
    sendButton.addEventListener("click", function () { sendProjectNotification(project); });
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () { removeProject(project.id); });
    actions.append(sendButton, deleteButton);

    card.append(header, body, actions);
    return card;
  }

  function projectLine(label, value) {
    const row = document.createElement("p");
    const labelElement = document.createElement("span");
    const valueElement = document.createElement("strong");
    labelElement.textContent = label;
    valueElement.textContent = value;
    row.append(labelElement, valueElement);
    return row;
  }

  function projectResourceLine(label, link, fileName) {
    const row = document.createElement("p");
    const labelElement = document.createElement("span");
    const valueElement = document.createElement("strong");
    labelElement.textContent = label;
    if (link) {
      const anchor = document.createElement("a");
      anchor.href = link;
      anchor.target = "_blank";
      anchor.rel = "noopener";
      anchor.textContent = fileName ? fileName + " / Open link" : "Open link";
      valueElement.append(anchor);
    } else {
      valueElement.textContent = fileName || "No file or link added";
    }
    row.append(labelElement, valueElement);
    return row;
  }

  function renderTeamKpis() {
    const kpis = memberKpis();
    elements.teamKpiGrid.replaceChildren();
    kpis.forEach(function (item) {
      const card = document.createElement("div");
      card.className = "kpi-card";
      card.innerHTML = "<strong>" + item.name + "</strong><span>" + item.kpi + "% KPI</span><p>" + item.done + " done / " + item.total + " assigned</p>";
      if (item.kpi >= 50 && item.kpi <= 60) card.classList.add("warning-kpi");
      elements.teamKpiGrid.append(card);
    });
    const pending = state.tasks.filter(function (task) { return !task.done; }).length;
    elements.pendingSummary.textContent = pending + " pending tasks across SEO TeamFlow.";
  }

  function renderTeamMembers() {
    if (!elements.teamMemberList) return;
    elements.teamMemberList.replaceChildren();

    state.members.forEach(function (member) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "team-member-button";
      button.classList.toggle("active", member.name === state.selectedTeamMember);
      const name = document.createElement("strong");
      const meta = document.createElement("span");
      name.textContent = member.name;
      meta.textContent = (member.department || "SEO Department") + " / " + member.role;
      button.append(name, meta);
      button.addEventListener("click", function () {
        state.selectedTeamMember = member.name;
        renderTeamMembers();
      });
      elements.teamMemberList.append(button);
    });

    const selected = state.members.find(function (member) { return member.name === state.selectedTeamMember; }) || state.members[0];
    if (!selected) return;
    state.selectedTeamMember = selected.name;

    const date = elements.teamKpiDate.value || state.selectedDate;
    const period = elements.teamKpiPeriod.value || "weekly";
    const tasks = tasksForMemberPeriod(selected.name, date, period);
    const complete = tasks.filter(function (task) { return task.done || task.status === "complete"; }).length;
    const pending = tasks.length - complete;
    const taskKpi = completionKpi(tasks);
    const reportScore = getReportScore(selected.name, period, date);
    const kpi = combinedKpi(taskKpi, reportScore);

    elements.selectedMemberName.textContent = selected.name;
    elements.selectedMemberRole.textContent = (selected.department || "SEO Department") + " / " + selected.role + " / " + selected.email;
    elements.memberAssignedCount.textContent = tasks.length;
    elements.memberCompleteCount.textContent = complete;
    elements.memberPendingCount.textContent = pending;
    elements.memberKpiScore.textContent = kpi + "%";
    elements.memberKpiRating.textContent = kpiRating(kpi) + " Task KPI: " + taskKpi + "%. Report mark: " + (reportScore === null ? "not submitted" : reportScore + "/100") + ".";
    elements.memberKpiRating.className = "kpi-rating " + kpiRatingClass(kpi);
  }

  function tasksForMemberPeriod(memberName, date, period) {
    return state.tasks.filter(function (task) {
      if (task.assignee !== memberName) return false;
      return period === "monthly" ? isSameMonth(task.date, date) : isSameWeek(task.date, date);
    });
  }

  function kpiRating(kpi) {
    if (kpi >= 100) return "Better: 100% tasks completed.";
    if (kpi >= 80) return "Good: 80% or more work completed.";
    if (kpi >= 60 && kpi <= 70) return "Bad: KPI is between 60% and 70%.";
    return "Needs focus: improve task completion.";
  }

  function kpiRatingClass(kpi) {
    if (kpi >= 100) return "better";
    if (kpi >= 80) return "good";
    if (kpi >= 60 && kpi <= 70) return "bad";
    return "focus";
  }

  function syncMemberOptions() {
    const currentAssignee = elements.taskAssignee.value || "Me";
    const currentHandover = elements.taskHandover.value || "";
    const currentScreenAssignee = elements.screenTaskAssignee ? elements.screenTaskAssignee.value || "Me" : "Me";
    const currentProjectMember = elements.projectFormMember ? elements.projectFormMember.value || "Me" : "Me";
    replaceMemberOptions(elements.taskAssignee, false);
    replaceMemberOptions(elements.taskHandover, true);
    if (elements.screenTaskAssignee) replaceMemberOptions(elements.screenTaskAssignee, false);
    if (elements.projectFormMember) replaceMemberOptions(elements.projectFormMember, false);
    if (elements.chatMember) replaceMemberOptions(elements.chatMember, false);
    if (elements.meetingMembers) replaceMemberOptions(elements.meetingMembers, false);
    elements.taskAssignee.value = hasOption(elements.taskAssignee, currentAssignee) ? currentAssignee : "Me";
    elements.taskHandover.value = hasOption(elements.taskHandover, currentHandover) ? currentHandover : "";
    if (elements.screenTaskAssignee) elements.screenTaskAssignee.value = hasOption(elements.screenTaskAssignee, currentScreenAssignee) ? currentScreenAssignee : "Me";
    if (elements.projectFormMember) elements.projectFormMember.value = hasOption(elements.projectFormMember, currentProjectMember) ? currentProjectMember : "Me";
  }

  function replaceMemberOptions(select, includeEmpty) {
    select.replaceChildren();
    if (includeEmpty) {
      const empty = document.createElement("option");
      empty.value = "";
      empty.textContent = "No handover";
      select.append(empty);
    }
    state.members.forEach(function (member) {
      const option = document.createElement("option");
      option.value = member.name;
      option.textContent = member.name === "Me" ? "For me" : member.name;
      select.append(option);
    });
  }

  function hasOption(select, value) {
    return Array.from(select.options).some(function (option) { return option.value === value; });
  }

  function createInfoRow(title, detail) {
    const row = document.createElement("div");
    row.className = "info-row";
    row.innerHTML = "<strong>" + title + "</strong><span>" + detail + "</span>";
    return row;
  }

  function createTaskInfoRow(task) {
    const row = document.createElement("div");
    row.className = "info-row task-info-row";

    const copy = document.createElement("div");
    const title = document.createElement("strong");
    const detail = document.createElement("span");
    title.textContent = task.title;
    detail.textContent = task.assignee + " / " + priorityLabel(task.priority) + " / " + readableDate(task.date) + " / " + task.category;
    copy.append(title, detail);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "task-done-button";
    button.textContent = task.done ? "Done" : "Mark Done";
    button.disabled = task.done;
    button.addEventListener("click", function () {
      updateTask(task.id, {
        done: true,
        status: "complete",
        progress: 100,
        updatedAt: new Date().toISOString(),
        completedAt: new Date().toISOString()
      });
    });

    row.append(copy, button);
    return row;
  }

  function projectSummaries() {
    const map = {};
    state.tasks.forEach(function (task) {
      if (!map[task.projectName]) map[task.projectName] = [];
      map[task.projectName].push(task);
    });
    return Object.keys(map).map(function (name) {
      return { name: name, tasks: map[name].length, progress: averageProgress(map[name]) };
    });
  }

  function memberKpis() {
    return state.members.map(function (member) {
      const name = member.name;
      const tasks = state.tasks.filter(function (task) {
        return task.assignee === name && isSameMonth(task.date, state.selectedDate);
      });
      const done = tasks.filter(function (task) { return task.done; }).length;
      const taskKpi = completionKpi(tasks);
      const reportScore = getReportScore(name, "monthly", state.selectedDate);
      return { name: name, total: tasks.length, done: done, kpi: combinedKpi(taskKpi, reportScore) };
    });
  }

  function generateReport(period) {
    const tasks = filteredReportTasks(period);
    const completed = tasks.filter(function (task) { return task.done; }).length;
    const overdue = tasks.filter(function (task) {
      return !task.done && task.date < formatDate(new Date());
    }).length;
    const lines = [
      period.toUpperCase() + " SEO TEAMFLOW REPORT",
      "Generated: " + new Date().toLocaleString(),
      "Total tasks: " + tasks.length,
      "Completed: " + completed,
      "Pending: " + (tasks.length - completed),
      "Overdue: " + overdue,
      "Average KPI: " + averageProgress(tasks) + "%",
      "",
      "Tasks:",
      tasks.map(function (task) {
        return "- " + task.projectName + " / " + task.title + " / " + task.assignee + " / " + task.progress + "% / " + readableDate(task.date);
      }).join("\n") || "- No tasks found"
    ];
    elements.reportOutput.textContent = lines.join("\n");
    showScreen("reportsScreen");
  }

  function filteredReportTasks(period) {
    if (period === "daily") return state.tasks.filter(function (task) { return task.date === state.selectedDate; });
    if (period === "weekly") return state.tasks.filter(function (task) { return isSameWeek(task.date, state.selectedDate); });
    return state.tasks.filter(function (task) { return isSameMonth(task.date, state.selectedDate); });
  }

  function runKpiWarnings(force) {
    const now = new Date();
    if (!force && now.getDate() < 15) return;
    const monthKey = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
    const sentKey = "seoTeamFlow.kpiWarnings." + monthKey;
    const sent = JSON.parse(localStorage.getItem(sentKey) || "{}");
    const warnings = memberKpis().filter(function (item) {
      return item.total > 0 && item.kpi >= 50 && item.kpi <= 60 && (force || !sent[item.name]);
    });

    warnings.forEach(function (item) {
      sendKpiWarning(item);
      sent[item.name] = true;
    });
    localStorage.setItem(sentKey, JSON.stringify(sent));

    if (force) {
      elements.reportOutput.textContent = warnings.length
        ? "KPI warning sent for: " + warnings.map(function (item) { return item.name + " (" + item.kpi + "%)"; }).join(", ")
        : "No KPI warning needed. KPI warning range is 50% to 60%.";
      showScreen("reportsScreen");
    }
  }

  function sendKpiWarning(item) {
    const message = [
      "SEO TeamFlow KPI Warning",
      "",
      "Hello " + item.name + ",",
      "Your current monthly KPI is " + item.kpi + "%.",
      "Please review pending tasks and update progress before the next review.",
      "",
      "Assigned: " + item.total,
      "Completed: " + item.done
    ].join("\n");
    openMail(getAssigneeEmail(item.name), "SEO TeamFlow KPI Warning", message);
    if (ASSIGNEE_WHATSAPP[item.name]) {
      window.open("https://wa.me/" + ASSIGNEE_WHATSAPP[item.name] + "?text=" + encodeURIComponent(message), "_blank", "noopener");
    }
  }

  function answerFaq() {
    const question = elements.faqQuestion.value.trim();
    if (elements.faqMode.value === "manual") {
      elements.faqAnswer.textContent = "Manual mode: write your answer in your team channel or task comment.";
      return;
    }
    const lower = question.toLowerCase();
    if (lower.includes("kpi")) {
      elements.faqAnswer.textContent = "KPI is calculated from monthly task progress and completion. Team members between 50% and 60% after day 15 receive a warning reminder.";
    } else if (lower.includes("report")) {
      elements.faqAnswer.textContent = "Daily, weekly, and monthly reports are generated from task date, progress, assignee, project, and completion status.";
    } else if (lower.includes("handover")) {
      elements.faqAnswer.textContent = "Use the handover field when creating a task to show who should take over the work.";
    } else {
      elements.faqAnswer.textContent = "SEO TeamFlow helps create tasks, group projects, track due dates, send reminders, and generate SEO reports.";
    }
  }

  function renderTeamDashboard() {
    updateMemberMetric("Me", elements.meProgress, elements.meSummary);
    updateMemberMetric("Sojib", elements.sojibProgress, elements.sojibSummary);
    updateMemberMetric("Touhid", elements.touhidProgress, elements.touhidSummary);
    updateMemberMetric("Team", elements.teamProgress, elements.teamSummary);
  }

  function renderProjectFocus() {
    const tasks = state.tasks.slice().sort(function (a, b) {
      return new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt);
    });
    const focus = tasks[0];
    if (!focus) {
      elements.focusProject.textContent = "No project selected";
      elements.focusWork.textContent = "Create your first SEO work item below.";
      elements.focusLink.textContent = "Work link will appear here";
      elements.focusLink.removeAttribute("href");
      elements.focusStart.textContent = "-";
      elements.focusEnd.textContent = "-";
      elements.calendarRange.textContent = "Pick a date to review daily, weekly, or monthly work.";
      return;
    }

    elements.focusProject.textContent = focus.projectName;
    elements.focusWork.textContent = focus.title;
    elements.focusStart.textContent = readableDate(focus.startDate || focus.date);
    elements.focusEnd.textContent = readableDate(focus.endDate || focus.date);
    elements.calendarRange.textContent = "Reviewing " + readableDate(state.selectedDate) + " work.";
    if (focus.workLink) {
      elements.focusLink.href = focus.workLink;
      elements.focusLink.textContent = "Open work link";
    } else {
      elements.focusLink.textContent = "No work link added";
      elements.focusLink.removeAttribute("href");
    }
  }

  function renderReportCharts() {
    renderStatusDonut();
    renderCategoryChart();
    renderAssigneeChart();
    renderOverdueChart();
  }

  function renderKanbanBoard() {
    const daily = state.tasks.filter(function (task) { return task.cadence === "daily" && !task.done; });
    const weekly = state.tasks.filter(function (task) { return task.cadence === "weekly" && !task.done; });
    const monthly = state.tasks.filter(function (task) { return task.cadence === "monthly" && !task.done; });

    renderKanbanColumn(elements.dailyColumn, daily);
    renderKanbanColumn(elements.weeklyColumn, weekly);
    renderKanbanColumn(elements.monthlyColumn, monthly);

    elements.kanbanDailyCount.textContent = daily.length;
    elements.kanbanWeeklyCount.textContent = weekly.length;
    elements.kanbanMonthlyCount.textContent = monthly.length;
  }

  function renderKanbanColumn(column, tasks) {
    column.replaceChildren();
    if (!tasks.length) {
      const empty = document.createElement("div");
      empty.className = "kanban-empty";
      empty.textContent = "No work yet";
      column.append(empty);
      return;
    }

    tasks.slice().sort(function (a, b) {
      return priorityWeight(b.priority) - priorityWeight(a.priority) || a.date.localeCompare(b.date);
    }).forEach(function (task) {
      column.append(createKanbanNode(task));
    });
  }

  function createKanbanNode(task) {
    const node = elements.kanbanTemplate.content.firstElementChild.cloneNode(true);
    const checkbox = node.querySelector("input[type='checkbox']");
    const title = node.querySelector(".kanban-title");
    const priority = node.querySelector(".kanban-priority");
    const status = node.querySelector(".kanban-status");
    const date = node.querySelector(".kanban-date");
    const assignee = node.querySelector(".kanban-assignee");

    checkbox.checked = task.done;
    title.textContent = task.title;
    priority.textContent = priorityLabel(task.priority);
    priority.classList.add("priority-" + task.priority);
    status.textContent = statusLabel(task.status);
    status.classList.add("tracking-" + task.status);
    date.textContent = readableDate(task.date);
    assignee.textContent = task.assignee;

    checkbox.addEventListener("change", function () {
      updateTask(task.id, {
        done: checkbox.checked,
        status: checkbox.checked ? "complete" : "medium",
        progress: checkbox.checked ? 100 : Math.min(task.progress || 0, 95),
        updatedAt: new Date().toISOString(),
        completedAt: checkbox.checked ? new Date().toISOString() : null
      });
    });

    return node;
  }

  function renderStatusDonut() {
    const complete = state.tasks.filter(function (task) { return task.status === "complete"; }).length;
    const medium = state.tasks.filter(function (task) { return task.status === "medium"; }).length;
    const standard = state.tasks.filter(function (task) { return task.status === "standard"; }).length;
    const total = Math.max(complete + medium + standard, 1);
    const completeEnd = Math.round((complete / total) * 360);
    const mediumEnd = completeEnd + Math.round((medium / total) * 360);
    elements.statusDonut.style.background = "conic-gradient(#05704f 0deg " + completeEnd + "deg, #e3b300 " + completeEnd + "deg " + mediumEnd + "deg, #c93616 " + mediumEnd + "deg 360deg)";
  }

  function renderPerformanceMetrics() {
    const completed = state.tasks.filter(function (task) { return task.done || task.status === "complete"; }).length;
    const activeProjects = new Set(state.tasks.map(function (task) { return task.projectName; }).filter(Boolean)).size;
    if (elements.metricTotalTasks) elements.metricTotalTasks.textContent = state.tasks.length;
    if (elements.metricCompletedTasks) elements.metricCompletedTasks.textContent = completed;
    if (elements.metricActiveProjects) elements.metricActiveProjects.textContent = activeProjects;
    if (elements.metricAvgKpi) elements.metricAvgKpi.textContent = averageProgress(state.tasks) + "%";
  }

  function renderSidebarWorkChart() {
    const total = state.tasks.length;
    const complete = state.tasks.filter(function (task) {
      return task.done || task.status === "complete" || task.progress >= 100;
    }).length;
    const pending = Math.max(total - complete, 0);
    const completePercent = total ? Math.round((complete / total) * 100) : 0;
    const pendingPercent = total ? Math.round((pending / total) * 100) : 0;

    if (elements.sidebarTotalWork) elements.sidebarTotalWork.textContent = total;
    if (elements.sidebarPendingWork) elements.sidebarPendingWork.textContent = pending;
    if (elements.sidebarCompleteWork) elements.sidebarCompleteWork.textContent = complete;
    if (elements.sidebarPendingBar) elements.sidebarPendingBar.style.width = pendingPercent + "%";
    if (elements.sidebarCompleteBar) elements.sidebarCompleteBar.style.width = completePercent + "%";
    if (elements.sidebarDonutLabel) elements.sidebarDonutLabel.textContent = completePercent + "%";
    if (elements.sidebarMiniDonut) {
      elements.sidebarMiniDonut.style.background = "conic-gradient(#22c55e 0deg " + (completePercent * 3.6) + "deg, rgba(255,255,255,0.18) " + (completePercent * 3.6) + "deg 360deg)";
    }
  }

  function renderCategoryChart() {
    const categories = ["Backlink", "On-page SEO", "Technical SEO", "Content Create"];
    elements.categoryChart.replaceChildren();
    categories.forEach(function (category) {
      const tasks = state.tasks.filter(function (task) { return task.category === category; });
      const height = Math.max(8, tasks.length * 18);
      const progressHeight = Math.max(8, averageProgress(tasks) * 1.2);
      const item = document.createElement("div");
      item.className = "vertical-item";
      item.innerHTML = '<div class="bar-wrap"><span class="bar green" style="height:' + height + 'px"></span><span class="bar gold" style="height:' + progressHeight + 'px"></span></div><strong>' + category + '</strong>';
      elements.categoryChart.append(item);
    });
  }

  function renderAssigneeChart() {
    const assignees = ["Me", "Sojib", "Touhid", "Team"];
    elements.assigneeChart.replaceChildren();
    assignees.forEach(function (assignee) {
      const tasks = state.tasks.filter(function (task) { return task.assignee === assignee; });
      const done = tasks.filter(function (task) { return task.done; }).length;
      const active = tasks.length - done;
      const doneWidth = tasks.length ? Math.max((done / tasks.length) * 100, done ? 8 : 0) : 0;
      const activeWidth = tasks.length ? Math.max((active / tasks.length) * 100, active ? 8 : 0) : 0;
      const item = document.createElement("div");
      item.className = "horizontal-item";
      item.innerHTML = '<span>' + assignee + '</span><div><i class="green" style="width:' + doneWidth + '%"></i><i class="red" style="width:' + activeWidth + '%"></i></div>';
      elements.assigneeChart.append(item);
    });
  }

  function renderOverdueChart() {
    const today = formatDate(new Date());
    const assignees = ["Me", "Sojib", "Touhid", "Team"];
    elements.overdueChart.replaceChildren();
    assignees.forEach(function (assignee) {
      const tasks = state.tasks.filter(function (task) { return task.assignee === assignee; });
      const overdue = tasks.filter(function (task) { return !task.done && task.date < today; }).length;
      const active = tasks.filter(function (task) { return !task.done && task.date >= today; }).length;
      const done = tasks.filter(function (task) { return task.done; }).length;
      const total = Math.max(overdue + active + done, 1);
      const item = document.createElement("div");
      item.className = "stacked-item";
      item.innerHTML = '<div><span class="green" style="height:' + ((done / total) * 100) + '%"></span><span class="gold" style="height:' + ((active / total) * 100) + '%"></span><span class="red" style="height:' + ((overdue / total) * 100) + '%"></span></div><strong>' + assignee + '</strong>';
      elements.overdueChart.append(item);
    });
  }

  function updateMemberMetric(assignee, progressElement, summaryElement) {
    const tasks = state.tasks.filter(function (task) {
      return task.assignee === assignee && task.date <= state.selectedDate;
    });
    const completed = tasks.filter(function (task) { return task.done; }).length;
    const active = tasks.filter(function (task) { return !task.done; }).length;
    progressElement.textContent = averageProgress(tasks) + "%";
    summaryElement.textContent = tasks.length + " assigned / " + active + " active / " + completed + " done";
  }

  function removeTask(id) {
    state.tasks = state.tasks.filter(function (task) { return task.id !== id; });
    saveTasks();
    render();
  }

  function clearDoneTasks() {
    const doneCount = state.tasks.filter(function (task) { return task.done; }).length;
    if (!doneCount) return;
    if (!window.confirm("Clear all completed tasks?")) return;
    state.tasks = state.tasks.filter(function (task) { return !task.done; });
    saveTasks();
    render();
  }

  function tasksForDate(date) {
    return state.tasks.filter(function (task) { return task.date === date; });
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
  }

  function saveProjects() {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(state.projects));
  }

  function saveMembers() {
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(state.members));
  }

  function saveMeetings() {
    localStorage.setItem(MEETINGS_KEY, JSON.stringify(state.meetings));
  }

  function saveReportScores() {
    localStorage.setItem(REPORT_SCORES_KEY, JSON.stringify(state.reportScores));
  }

  function loadTasks() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  function loadProjects() {
    try {
      const saved = JSON.parse(localStorage.getItem(PROJECTS_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  function loadMembers() {
    try {
      const saved = JSON.parse(localStorage.getItem(MEMBERS_KEY) || "[]");
      return Array.isArray(saved) && saved.length ? saved : defaultMembers();
    } catch (error) {
      return defaultMembers();
    }
  }

  function loadMeetings() {
    try {
      const saved = JSON.parse(localStorage.getItem(MEETINGS_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  function loadReportScores() {
    try {
      const saved = JSON.parse(localStorage.getItem(REPORT_SCORES_KEY) || "{}");
      return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch (error) {
      return {};
    }
  }

  function defaultMembers() {
    return [
      { name: "Me", email: LEAD_EMAIL, department: "SEO Department", role: "SEO Team Lead", image: "" },
      { name: "Sojib", email: "sojibats@gmail.com", department: "SEO Department", role: "SEO Team Member", image: "" },
      { name: "Touhid", email: "touhid.ahamedats@gmail.com", department: "SEO Department", role: "SEO Team Member", image: "" },
      { name: "Team", email: "sojibats@gmail.com,touhid.ahamedats@gmail.com", department: "SEO Department", role: "SEO Team Group", image: "" }
    ];
  }

  function getAssigneeEmail(name) {
    const member = state.members.find(function (item) { return item.name === name; });
    return member && member.email ? member.email : (ASSIGNEE_EMAILS[name] || LEAD_EMAIL);
  }

  function exportTasks() {
    const blob = new Blob([JSON.stringify(state.tasks, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "daily-todo-backup.json";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function importTasks(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", function () {
      try {
        const imported = JSON.parse(String(reader.result || "[]"));
        if (!Array.isArray(imported)) throw new Error("Invalid backup");
        state.tasks = normalizeTasks(imported.filter(isTaskLike));
        saveTasks();
        render();
      } catch (error) {
        window.alert("That backup file could not be imported.");
      } finally {
        elements.importInput.value = "";
      }
    });
    reader.readAsText(file);
  }

  function isTaskLike(task) {
    return task && typeof task.id === "string" && typeof task.title === "string" && typeof task.date === "string";
  }

  function priorityWeight(priority) {
    if (priority === "urgent") return 4;
    if (priority === "high") return 3;
    if (priority === "normal") return 2;
    return 1;
  }

  function normalizeTasks(tasks) {
    return tasks.map(function (task) {
      const normalized = Object.assign({
        assignee: "Me",
        projectName: "SEO Project",
        workLink: "",
        startDate: task.date || formatDate(new Date()),
        endDate: task.date || formatDate(new Date()),
        category: "Backlink",
        cadence: "daily",
        status: task.done ? "complete" : "standard",
        progress: task.done ? 100 : 0,
        priority: "normal",
        notifyChannel: "all",
        done: false,
        updatedAt: task.createdAt || new Date().toISOString(),
        completedAt: null,
        assignmentEmailSent: false,
        completionEmailSent: false
      }, task);
      normalized.progress = progressValue(normalized.progress);
      normalized.recurring = normalized.recurring || "none";
      normalized.handoverTo = normalized.handoverTo || "";
      if (normalized.status === "complete") normalized.done = true;
      if (normalized.done) normalized.status = "complete";
      if (normalized.done) normalized.progress = 100;
      if (!["standard", "medium", "complete"].includes(normalized.status)) normalized.status = "standard";
      return normalized;
    });
  }

  function averageProgress(tasks) {
    if (!tasks.length) return 0;
    const total = tasks.reduce(function (sum, task) {
      return sum + progressValue(task.progress);
    }, 0);
    return Math.round(total / tasks.length);
  }

  function completionKpi(tasks) {
    if (!tasks.length) return 0;
    const complete = tasks.filter(function (task) {
      return task.done || task.status === "complete";
    }).length;
    return Math.round((complete / tasks.length) * 100);
  }

  function reportScoreKey(member, period, date) {
    return [member, period, period === "monthly" ? monthKey(date) : weekKey(date)].join("|");
  }

  function getReportScore(member, period, date) {
    const report = state.reportScores[reportScoreKey(member, period, date)];
    return report ? progressValue(report.score) : null;
  }

  function combinedKpi(taskKpi, reportScore) {
    if (reportScore === null) return taskKpi;
    return Math.min(100, Math.round((taskKpi * 0.7) + (reportScore * 0.3)));
  }

  function monthKey(date) {
    return String(date || "").slice(0, 7);
  }

  function weekKey(date) {
    return formatDate(startOfWeek(date));
  }

  function progressValue(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return 0;
    return Math.max(0, Math.min(100, Math.round(number)));
  }

  function progressFromInput(value, status) {
    if (status === "complete") return 100;
    return progressValue(value);
  }

  function statusFromProgress(progress) {
    if (progress >= 100) return "complete";
    if (progress >= 50) return "medium";
    return "standard";
  }

  function progressTone(progress) {
    if (progress >= 100) return "complete";
    if (progress >= 50) return "medium";
    return "standard";
  }

  function openAssignmentEmail(task) {
    const to = getAssigneeEmail(task.assignee);
    const subject = "SEO task assigned: " + task.title;
    openMail(to, subject, assignmentMessage(task));
  }

  function openCompletionEmail(task) {
    const subject = "SEO task completed: " + task.title;
    const body = [
      "Task completion update",
      "",
      "Task: " + task.title,
      "Completed By: " + task.assignee,
      "Priority: " + priorityLabel(task.priority),
      "Deadline: " + readableDate(task.date),
      "Completed Date: " + readableDate((task.completedAt || new Date().toISOString()).slice(0, 10)),
      "Work Type: " + task.category,
      "Final Progress: " + task.progress + "%",
      "",
      "This task has been marked complete in the SEO task assignment app."
    ].join("\n");
    openMail(LEAD_EMAIL, subject, body);
  }

  function sendAssignmentNotification(task) {
    const channel = task.notifyChannel || "all";
    if (channel === "all" || channel === "email") openAssignmentEmail(task);
    if (channel === "all" || channel === "chat") postGoogleChat(task);
    if (channel === "whatsapp") openWhatsAppMessage(task);
  }

  function sendProjectNotification(project) {
    const channel = project.notifyChannel || "email";
    const message = projectMessage(project);
    const subject = "SEO project update: " + project.name;
    if (channel === "all" || channel === "email") {
      openMail(getAssigneeEmail(project.member), subject, message);
    }
    if (channel === "all" || channel === "whatsapp") {
      window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank", "noopener");
    }
    if (channel === "all" || channel === "chat") {
      fetch("http://127.0.0.1:8765/send-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: "*SEO project update*\n" + message })
      }).catch(function () {
        window.alert("Google Chat webhook is not configured or the local server is not running.");
      });
    }
  }

  function assignmentMessage(task) {
    return [
      "Hello " + task.assignee + ",",
      "",
      "A new SEO task has been assigned to you.",
      "",
      "Task: " + task.title,
      "Priority: " + priorityLabel(task.priority),
      "Deadline: " + readableDate(task.date),
      "Work Type: " + task.category,
      "Schedule: " + cadenceLabel(task.cadence),
      "Current Progress: " + task.progress + "%",
      "",
      "Please update the progress percentage as the work moves forward.",
      "",
      "Regards,",
      "SEO Team Lead"
    ].join("\n");
  }

  function projectMessage(project) {
    return [
      "Hello " + project.member + ",",
      "",
      "A SEO project update has been assigned/shared with you.",
      "",
      "Project: " + project.name,
      "Status: " + (project.status === "complete" ? "Complete" : "Pending"),
      "Project Link: " + (project.link || "No link added"),
      "Report: " + (project.report || "No report added"),
      "Report Link: " + (project.reportLink || "No report link added"),
      "Report File: " + (project.reportFile || "No report file selected"),
      "Problem: " + (project.problem || "No problem added"),
      "Problem Link: " + (project.problemLink || "No problem link added"),
      "Problem File: " + (project.problemFile || "No problem file selected"),
      "Plan: " + (project.plan || "No plan added"),
      "Plan Link: " + (project.planLink || "No plan link added"),
      "Plan File: " + (project.planFile || "No plan file selected"),
      "",
      "Please review and follow the project plan.",
      "",
      "Regards,",
      "SEO Team Lead"
    ].join("\n");
  }

  function openWhatsAppMessage(task) {
    const text = assignmentMessage(task);
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
  }

  function postGoogleChat(task) {
    const text = "*SEO task assigned*\n" + assignmentMessage(task);
    postTextToGoogleChat(text);
  }

  function postTextToGoogleChat(text) {
    fetch("http://127.0.0.1:8765/send-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    }).catch(function () {
      window.alert("Google Chat webhook is not configured or the local server is not running.");
    });
  }

  function channelLabel(channel) {
    if (channel === "google") return "Google Chat";
    if (channel === "telegram") return "Telegram";
    return "WhatsApp";
  }

  function openMail(to, subject, body) {
    fetch("http://127.0.0.1:8765/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, subject, body })
    }).then(function (response) {
      if (!response.ok) throw new Error("Email server failed");
    }).catch(function () {
      const mailto = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      window.location.href = mailto;
    });
  }

  function priorityLabel(priority) {
    if (priority === "urgent") return "Urgent";
    if (priority === "high") return "High";
    if (priority === "low") return "Low";
    return "Normal";
  }

  function cadenceLabel(cadence) {
    if (cadence === "monthly") return "Monthly";
    return cadence === "weekly" ? "Weekly" : "Daily";
  }

  function isSameWeek(firstDate, secondDate) {
    const first = startOfWeek(firstDate);
    const second = startOfWeek(secondDate);
    return first.getTime() === second.getTime();
  }

  function isSameMonth(firstDate, secondDate) {
    const first = dateFromString(firstDate);
    const second = dateFromString(secondDate);
    return first.getFullYear() === second.getFullYear() && first.getMonth() === second.getMonth();
  }

  function isSameIsoWeek(dateString, weekString) {
    if (!weekString) return true;
    const match = weekString.match(/^(\d{4})-W(\d{2})$/);
    if (!match) return false;
    const target = isoWeekKey(dateFromString(dateString));
    return target === weekString;
  }

  function isoWeekKey(date) {
    const working = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNumber = working.getUTCDay() || 7;
    working.setUTCDate(working.getUTCDate() + 4 - dayNumber);
    const yearStart = new Date(Date.UTC(working.getUTCFullYear(), 0, 1));
    const weekNumber = Math.ceil((((working - yearStart) / 86400000) + 1) / 7);
    return working.getUTCFullYear() + "-W" + String(weekNumber).padStart(2, "0");
  }

  function startOfWeek(dateString) {
    const date = dateFromString(dateString);
    const day = date.getDay();
    const offset = day === 0 ? -6 : 1 - day;
    date.setDate(date.getDate() + offset);
    date.setHours(0, 0, 0, 0);
    return date;
  }

  function dateFromString(dateString) {
    const parts = dateString.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function slug(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function statusLabel(status) {
    if (status === "complete") return "Complete";
    if (status === "medium") return "Medium";
    return "Standard";
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return String(Date.now()) + "-" + Math.random().toString(16).slice(2);
  }

  function readableDate(date) {
    const parts = date.split("-").map(Number);
    const localDate = new Date(parts[0], parts[1] - 1, parts[2]);
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(localDate);
  }

  function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }
}());
