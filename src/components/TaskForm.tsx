import { useForm } from 'react-hook-form';
import { useTasks } from '../context/TaskContext';
import { v4 as uuidv4 } from 'uuid';

const TaskForm = ({ column }: { column: 'todo' | 'inprogress' | 'done' }) => {
  const { register, handleSubmit, reset } = useForm();
  const { addTask } = useTasks();

  const onSubmit = (data: any) => {
    addTask(column, { id: uuidv4(), ...data });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <input
        {...register('title', { required: true })}
        placeholder="Task title"
        className="w-full p-2 border rounded"
      />
      <textarea
        {...register('description')}
        placeholder="Description"
        className="w-full p-2 border rounded"
      />
      <button className="w-full bg-blue-500 hover:bg-blue-600 text-white p-2 rounded">
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;
