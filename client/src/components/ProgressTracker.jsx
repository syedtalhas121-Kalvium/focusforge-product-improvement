export default function ProgressTracker({ tasks }) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const remainingTasks = tasks.length - completedTasks;
  const completionPercentage = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;
  const nextTask = tasks.find((task) => !task.completed);

  return (
    <section className="progress-tracker" aria-labelledby="progress-title">
      <div className="progress-tracker__heading">
        <div>
          <p className="eyebrow">Today’s momentum</p>
          <h3 id="progress-title">Progress tracker</h3>
        </div>
        <span className="progress-tracker__percentage">{completionPercentage}%</span>
      </div>

      <div
        className="progress-bar"
        role="progressbar"
        aria-label="Task completion progress"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={completionPercentage}
      >
        <span style={{ width: `${completionPercentage}%` }} />
      </div>

      <p className="progress-tracker__summary">
        {tasks.length === 0
          ? "Add your first task to start building momentum."
          : `${completedTasks} of ${tasks.length} ${tasks.length === 1 ? "task" : "tasks"} completed.`}
      </p>

      <div className="progress-tracker__next">
        <span className="progress-tracker__next-label">Next focus</span>
        <strong>{nextTask ? nextTask.title : "All tasks complete"}</strong>
        <span className="progress-tracker__next-hint">
          {nextTask
            ? `${remainingTasks} ${remainingTasks === 1 ? "task" : "tasks"} left to finish today.`
            : "Nice work. Add another task whenever you are ready."}
        </span>
      </div>
    </section>
  );
}
