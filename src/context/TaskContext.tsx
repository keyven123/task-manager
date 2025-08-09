import React, { createContext, useContext, useState } from 'react';
import { Task, TaskContextType, ColumnType } from '../types';

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Record<ColumnType, Task[]>>({
    todo: [],
    inprogress: [],
    done: [],
  });

  const addTask = (column: ColumnType, task: Task) => {
    setTasks(prev => ({
      ...prev,
      [column]: [...prev[column], task],
    }));
  };

  const moveTask = (
    sourceColumn: ColumnType,
    destColumn: ColumnType,
    sourceIndex: number,
    destIndex: number
  ) => {
    const taskList = Array.from(tasks[sourceColumn]);
    const [removed] = taskList.splice(sourceIndex, 1);
    const newDestList = Array.from(tasks[destColumn]);
    newDestList.splice(destIndex, 0, removed);

    setTasks(prev => ({
      ...prev,
      [sourceColumn]: taskList,
      [destColumn]: newDestList,
    }));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, moveTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within TaskProvider');
  return context;
};
