export interface Task {
    id: string;
    title: string;
    description: string;
  }
  
  export type ColumnType = 'todo' | 'inprogress' | 'done';
  
  export interface TaskContextType {
    tasks: Record<ColumnType, Task[]>;
    addTask: (column: ColumnType, task: Task) => void;
    moveTask: (
      sourceColumn: ColumnType,
      destColumn: ColumnType,
      sourceIndex: number,
      destIndex: number
    ) => void;
  }
  