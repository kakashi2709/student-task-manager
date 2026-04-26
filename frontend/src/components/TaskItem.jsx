import React, { useState } from 'react';

const TaskItem = ({ task, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleUpdate = () => {
    onUpdate(task._id, { title: editTitle });
    setIsEditing(false);
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-checkbox-container">
        <input 
          type="checkbox" 
          className="custom-checkbox"
          checked={task.completed} 
          onChange={() => onToggle(task._id, !task.completed)} 
        />
      </div>
      
      <div className="task-content">
        {isEditing ? (
          <div className="input-group">
            <input 
              className="form-input"
              type="text" 
              value={editTitle} 
              onChange={(e) => setEditTitle(e.target.value)}
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
            />
          </div>
        ) : (
          <>
            <div className="task-title">{task.title}</div>
            {task.description && <div className="task-desc">{task.description}</div>}
            <div className="task-meta">
              {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
            </div>
          </>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <button className="btn btn-icon" onClick={handleUpdate}>💾</button>
        ) : (
          <button className="btn btn-icon" onClick={() => setIsEditing(true)}>✏️</button>
        )}
        <button className="btn btn-icon btn-delete" onClick={() => onDelete(task._id)}>🗑️</button>
      </div>
    </div>
  );
};

export default TaskItem;
