import React from 'react';
import TaskForm from './TaskForm';
import TaskCard from './TaskCard';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useTasks } from '../context/TaskContext';
import { ColumnType } from '../types';

const Column: React.FC<{ column: ColumnType; title: string }> = ({ column, title }) => {
  const { tasks } = useTasks();

  return (
    <div className="bg-gray-100 p-4 rounded w-full min-h-[300px]">
      <h2 className="text-lg font-bold mb-4">{title}</h2>
      <TaskForm column={column} />
      <Droppable droppableId={column}>
        {provided => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="mt-4 space-y-2"
          >
            {tasks[column].map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {provided => (
                  <div
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    ref={provided.innerRef}
                  >
                    <TaskCard task={task} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default Column;
