import React from 'react';
import { TaskProvider, useTasks } from './context/TaskContext';
import Column from './components/Column';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';


const AppContent = () => {
  const { moveTask } = useTasks();

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    if (!destination) return;
    moveTask(
      source.droppableId as any,
      destination.droppableId as any,
      source.index,
      destination.index
    );
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Task Manager</h1>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Column column="todo" title="To Do" />
          <Column column="inprogress" title="In Progress" />
          <Column column="done" title="Done" />
        </div>
      </DragDropContext>
    </div>
  );
};

const App = () => (
  <TaskProvider>
    <AppContent />
  </TaskProvider>
);

export default App;
