import React from 'react';
import { Task } from '../types';

const TaskCard: React.FC<{ task: Task }> = ({ task }) => {
  return (
    <div className="bg-white rounded p-4 shadow-md">
      <h4 className="font-bold">{task.title}</h4>
      <p className="text-sm">{task.description}</p>
    </div>
  );
};

export default TaskCard;
