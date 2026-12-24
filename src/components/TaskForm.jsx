
import { useState } from 'react';

function TaskForm({
  onAddTask,
  onUpdateTask,
  onClose,
  editingTask
}) {

  // =================================
  // 1. FORM STATE
  // =================================

  const [title, setTitle] = useState(editingTask?.title || '');

  const [description, setDescription] = useState(
    editingTask?.description || ''
  );

  const [priority, setPriority] = useState(
    editingTask?.priority || 'Medium'
  );

  const [dueDate, setDueDate] = useState(
    editingTask?.dueDate || ''
  );


  // =================================
  // 2. FORM SUBMIT FUNCTION
  // =================================

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!title.trim()) {
      alert('Please enter a task title');
      return;
    }


    // UPDATE EXISTING TASK

    if (editingTask) {

      const updatedTask = {
        ...editingTask,
        title,
        description,
        priority,
        dueDate
      };

      onUpdateTask(updatedTask);

    }

    // ADD NEW TASK

    else {

      const newTask = {
        id: Date.now(),
        title,
        description,
        priority,
        dueDate,
        status: 'Pending'
      };

      onAddTask(newTask);

    }

    onClose();

  };


  // =================================
  // 3. FORM USER INTERFACE
  // =================================

  return (

    <div className="card p-4 mt-3">

      <h4>
        {editingTask ? 'Edit Task' : 'Add New Task'}
      </h4>

      <form onSubmit={handleSubmit}>


        {/* TASK TITLE */}

        <div className="mb-3">

          <label className="form-label">
            Task Title
          </label>

          <input
            type="text"
            className="form-control"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

        </div>


        {/* DESCRIPTION */}

        <div className="mb-3">

          <label className="form-label">
            Description
          </label>

          <textarea
            className="form-control"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

        </div>


        {/* PRIORITY */}

        <div className="mb-3">

          <label className="form-label">
            Priority
          </label>

          <select
            className="form-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >

            <option>High</option>
            <option>Medium</option>
            <option>Low</option>

          </select>

        </div>


        {/* DUE DATE */}

        <div className="mb-3">

          <label className="form-label">
            Due Date
          </label>

          <input
            type="date"
            className="form-control"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

        </div>


        {/* FORM BUTTONS */}

        <button
          type="submit"
          className="btn btn-primary me-2"
        >
          {editingTask ? 'Update Task' : 'Save Task'}
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onClose}
        >
          Cancel
        </button>

      </form>

    </div>

  );

}

export default TaskForm;
