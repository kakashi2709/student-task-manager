import React, { useState } from 'react';

const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({ title, description, dueDate });
    setTitle('');
    setDescription('');
    setDueDate('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <label htmlFor="title">Task Title</label>
        <input 
          id="title"
          className="form-input"
          type="text" 
          placeholder="What needs to be done?" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      
      <div className="input-group">
        <label htmlFor="description">Description (Optional)</label>
        <input 
          id="description"
          className="form-input"
          type="text" 
          placeholder="Add some details..." 
          value={description} 
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label htmlFor="dueDate">Due Date (Optional)</label>
        <input 
          id="dueDate"
          className="form-input"
          type="date" 
          value={dueDate} 
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Add Task <span>+</span>
      </button>
    </form>
  );
};

export default TaskForm;
