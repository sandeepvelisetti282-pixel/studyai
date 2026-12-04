const filterTasks = (tasks = [], criteria = () => true) => {
  if (!Array.isArray(tasks)) {
    throw new TypeError("Tasks must be an array");
  }
  if (typeof criteria !== "function") {
    throw new TypeError("Criteria must be a function");
  }
  return tasks.filter(criteria);
};

const sortTasks = (tasks = [], key = "title", order = "asc") => {
  if (!Array.isArray(tasks)) {
    throw new TypeError("Tasks must be an array");
  }

  const sorted = [...tasks];
  const isAscending = order.toLowerCase() === "asc";

  return sorted.sort((a, b) => {
    let valA = a[key];
    let valB = b[key];

    if (valA === undefined || valB === undefined) return 0;

    if (typeof valA === "string") {
      const comparison = valA.localeCompare(valB);
      return isAscending ? comparison : -comparison;
    }

    if (valA < valB) return isAscending ? -1 : 1;
    if (valA > valB) return isAscending ? 1 : -1;
    return 0;
  });
};

const createTaskIdGenerator = (prefix = "task") => {
  let count = 0;
  return () => {
    count++;
    return `${prefix}-${String(count).padStart(3, "0")}`;
  };
};

const taskStats = (tasks = []) => {
  if (!Array.isArray(tasks)) {
    throw new TypeError("Tasks must be an array");
  }

  return tasks.reduce(
    (stats, task) => {
      const status = task.status || "unknown";
      const priority = task.priority || "unknown";

      stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;
      stats.byPriority[priority] = (stats.byPriority[priority] || 0) + 1;

      return stats;
    },
    { byStatus: {}, byPriority: {} }
  );
};

const formatTaskForDisplay = (task = {}) => {
  if (typeof task !== "object" || task === null) {
    throw new TypeError("Task must be an object");
  }
  const { id = "N/A", title = "Untitled", status = "N/A", priority = "N/A", dueDate = "N/A" } = task;
  return `[${id}] ${title} | Status: ${status} | Priority: ${priority} | Due: ${dueDate}`;
};

const createTaskLogger = () => {
  const history = [];

  return {
    log: (action, task) => {
      const entry = {
        timestamp: new Date().toISOString(),
        action,
        task,
      };
      history.push(entry);
      return entry;
    },
    getHistory: () => [...history],
  };
};

module.exports = {
  filterTasks,
  sortTasks,
  createTaskIdGenerator,
  taskStats,
  formatTaskForDisplay,
  createTaskLogger,
};