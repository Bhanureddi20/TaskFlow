
import { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm.jsx';

function App() {

  // 1. STATE MANAGEMENT

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [editingTask, setEditingTask] = useState(null);
  const [activePage, setActivePage] = useState('Dashboard');


  // 2. SAVE TASKS TO LOCAL STORAGE

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);


  // 3. ADD TASK

  const addTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };


  // 4. COMPLETE TASK

  const completeTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, status: 'Completed' }
          : task
      )
    );
  };


  // 5. DELETE TASK

  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };


  // 6. UPDATE TASK

  const updateTask = (updatedTask) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );

    setEditingTask(null);
  };


  // 7. CLOSE FORM

  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };


  // 8. TASK STATISTICS

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === 'Pending'
  ).length;


  // 9. SEARCH AND FILTER TASKS

  const filteredTasks = tasks.filter((task) => {

    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      activePage === 'Pending'
        ? task.status === 'Pending'
        : activePage === 'Completed'
        ? task.status === 'Completed'
        : filterStatus === 'All' ||
          task.status === filterStatus;

    const matchesPriority =
      filterPriority === 'All' ||
      task.priority === filterPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  });


  // 10. SIDEBAR NAVIGATION

  const handleNavigation = (page) => {
    setActivePage(page);
    setFilterStatus('All');
    setFilterPriority('All');
    setSearchTerm('');
  };


  // 11. USER INTERFACE

  return (

    <div className="dashboard">

      {/* SIDEBAR */}

      <div className="sidebar">

        <h2>TaskFlow</h2>

        <ul>

          <li
            className={activePage === 'Dashboard' ? 'active' : ''}
            onClick={() => handleNavigation('Dashboard')}
          >
            🏠 Dashboard
          </li>

          <li
            className={activePage === 'My Tasks' ? 'active' : ''}
            onClick={() => handleNavigation('My Tasks')}
          >
            📋 My Tasks
          </li>

          <li
            className={activePage === 'Pending' ? 'active' : ''}
            onClick={() => handleNavigation('Pending')}
          >
            ⏳ Pending
          </li>

          <li
            className={activePage === 'Completed' ? 'active' : ''}
            onClick={() => handleNavigation('Completed')}
          >
            ✅ Completed
          </li>

        </ul>

      </div>


      {/* MAIN CONTENT */}

      <div className="main-content">

        <h2>
          {activePage === 'Dashboard'
            ? 'Dashboard'
            : activePage}
        </h2>

        <p>Welcome back! Manage your tasks here.</p>


        {/* TASK STATISTICS */}

        <div className="row mt-4">

          <div className="col-md-4 mb-3">

            <div className="card stat-card">

              <h5>Total Tasks</h5>
              <h2>{totalTasks}</h2>

            </div>

          </div>


          <div className="col-md-4 mb-3">

            <div className="card stat-card">

              <h5>Pending Tasks</h5>
              <h2>{pendingTasks}</h2>

            </div>

          </div>


          <div className="col-md-4 mb-3">

            <div className="card stat-card">

              <h5>Completed Tasks</h5>
              <h2>{completedTasks}</h2>

            </div>

          </div>

        </div>


        {/* TASK HEADER */}

        <div className="task-header">

          <h3>
            {activePage === 'Dashboard'
              ? 'My Tasks'
              : activePage}
          </h3>

          <button
            className="btn btn-primary"
            onClick={() => {
              setEditingTask(null);
              setShowForm(true);
            }}
          >
            + Add New Task
          </button>

        </div>


        {/* ADD OR EDIT TASK FORM */}

        {showForm && (

          <TaskForm
            onAddTask={addTask}
            onUpdateTask={updateTask}
            editingTask={editingTask}
            onClose={closeForm}
          />

        )}


        {/* SEARCH TASKS */}

        <div className="mt-4 mb-3">

          <input
            type="text"
            className="form-control"
            placeholder="Search tasks by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

        </div>


        {/* STATUS FILTERS */}

        <div className="mt-3 mb-3">

          <button
            className="btn btn-outline-primary me-2"
            onClick={() => setFilterStatus('All')}
          >
            All Tasks
          </button>

          <button
            className="btn btn-outline-warning me-2"
            onClick={() => setFilterStatus('Pending')}
          >
            Pending
          </button>

          <button
            className="btn btn-outline-success"
            onClick={() => setFilterStatus('Completed')}
          >
            Completed
          </button>

        </div>


        {/* PRIORITY FILTERS */}

        <div className="mt-3 mb-3">

          <button
            className="btn btn-outline-danger me-2"
            onClick={() => setFilterPriority('High')}
          >
            High
          </button>

          <button
            className="btn btn-outline-warning me-2"
            onClick={() => setFilterPriority('Medium')}
          >
            Medium
          </button>

          <button
            className="btn btn-outline-success me-2"
            onClick={() => setFilterPriority('Low')}
          >
            Low
          </button>

          <button
            className="btn btn-outline-secondary"
            onClick={() => setFilterPriority('All')}
          >
            All Priorities
          </button>

        </div>


        {/* TASK LIST */}

        <div className="mt-3">

          {filteredTasks.length === 0 ? (

            <div className="card p-4 text-center">

              <p className="text-muted mb-0">
                No tasks match your search or filter.
              </p>

            </div>

          ) : (

            filteredTasks.map((task) => (

              <div className="task-card mb-3" key={task.id}>

                {/* TASK HEADER */}

                <div className="task-card-header">

                  <h5>{task.title}</h5>

                  <span
                    className={`status-badge ${
                      task.status === 'Completed'
                        ? 'completed'
                        : 'pending'
                    }`}
                  >
                    {task.status}
                  </span>

                </div>


                {/* TASK DESCRIPTION */}

                <p className="task-description">
                  {task.description || 'No description provided'}
                </p>


                {/* TASK INFORMATION */}

                <div className="task-info">

                  <span
                    className={`priority-badge ${(task.priority || 'Medium').toLowerCase()}`}
                  >
                    {task.priority || 'Medium'} Priority
                  </span>

                 <span className="due-date">
  📅 {task.dueDate
    ? new Date(task.dueDate + 'T00:00:00').toLocaleDateString()
    : 'No due date'}
</span>

{task.dueDate && (
  <span className={`due-badge ${
    task.status === 'Completed'
      ? 'upcoming'
      : task.dueDate < new Date().toLocaleDateString('en-CA')
      ? 'overdue'
      : task.dueDate === new Date().toLocaleDateString('en-CA')
      ? 'today'
      : 'upcoming'
  }`}>
    {task.status === 'Completed'
      ? 'Completed'
      : task.dueDate < new Date().toLocaleDateString('en-CA')
      ? 'Overdue'
      : task.dueDate === new Date().toLocaleDateString('en-CA')
      ? 'Due Today'
      : 'Upcoming'}
  </span>
)}

                </div>


                {/* TASK ACTIONS */}

                <div className="task-actions">

                  {task.status !== 'Completed' && (

                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => completeTask(task.id)}
                    >
                      ✓ Complete
                    </button>

                  )}

                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setEditingTask(task);
                      setShowForm(true);
                    }}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteTask(task.id)}
                  >
                    🗑 Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>

  );
}

export default App;
