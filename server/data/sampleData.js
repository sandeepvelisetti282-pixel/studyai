const student = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    enrolledSubjects: ["JavaScript", "React", "Node.js"],
    createdAt: new Date()
};

const tasks = [
    {
        id: 101,
        title: "Complete JS Fundamentals",
        subject: "JavaScript",
        status: "completed",
        priority: "high",
        dueDate: "2026-12-01"
    },
    {
        id: 102,
        title: "Build Data Model",
        subject: "Node.js",
        status: "in-progress",
        priority: "high",
        dueDate: "2026-12-03"
    },
    {
        id: 103,
        title: "Read React Docs",
        subject: "React",
        status: "pending",
        priority: "medium",
        dueDate: "2026-12-05"
    }
];

function getTasksByStatus(tasks, status) {
    return tasks.filter(tasks => tasks.status === status)
}

function getStudentSummary(student, tasks) {
    const totalTasks = tasks.length;
    const pendingTasks = getTasksByStatus(tasks, "pending").length
    const inProgressTasks = getTasksByStatus(tasks, "in-progress").length
    const completedTasks = getTasksByStatus(tasks, "completed").length
    return `Student: ${student.name} (${student.email})\n` +
        `Enrolled in: ${student.enrolledSubjects.join(", ")}\n` +
        `Total Tasks: ${totalTasks} | Pending: ${pendingTasks} | Completed: ${completedTasks} | In-Progress: ${inProgressTasks}`;
}
function getOverdueTasks(tasks) {
  const today = new Date();
  return tasks.filter(task => {
    const taskDueDate = new Date(task.dueDate);
    return taskDueDate < today && task.status !== "completed";
  });
}

