import type { TreeNode } from '../types/tree.types';
import type { Column } from '../types/kanban.types';

export const mockTreeData: TreeNode[] = [
  {
    id: 'root-1',
    name: 'Documents',
    isExpanded: false,
    hasChildren: true,
    children: [
      {
        id: 'root-1-1',
        name: 'Work',
        isExpanded: false,
        hasChildren: false,
        children: [
          { id: 'root-1-1-1', name: 'Project A.docx', hasChildren: false },
          { id: 'root-1-1-2', name: 'Project B.pdf', hasChildren: false },
        ],
      },
      {
        id: 'root-1-2',
        name: 'Personal',
        isExpanded: false,
        hasChildren: false,
        children: [
          { id: 'root-1-2-1', name: 'Resume.pdf', hasChildren: false },
          { id: 'root-1-2-2', name: 'Cover Letter.docx', hasChildren: false },
        ],
      },
    ],
  },
  {
    id: 'root-2',
    name: 'Images',
    isExpanded: false,
    hasChildren: true,
    children: [
      { id: 'root-2-1', name: 'Vacation 2024', hasChildren: false },
      { id: 'root-2-2', name: 'Screenshots', hasChildren: false },
    ],
  },
  {
    id: 'root-3',
    name: 'Projects',
    isExpanded: false,
    hasChildren: true,
  },
];

export const mockKanbanData: Column[] = [
  {
    id: 'todo',
    title: 'Todo',
    cards: [
      { id: 'card-1', title: 'Create initial project plan', columnId: 'todo' },
      { id: 'card-2', title: 'Design landing page', columnId: 'todo' },
      { id: 'card-3', title: 'Review codebase structure', columnId: 'todo' },
    ],
  },
  {
    id: 'inProgress',
    title: 'In Progress',
    cards: [
      { id: 'card-4', title: 'Implement authentication', columnId: 'inProgress' },
      { id: 'card-5', title: 'Set up database schema', columnId: 'inProgress' },
      { id: 'card-6', title: 'Fix navbar bugs', columnId: 'inProgress' },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [
      { id: 'card-7', title: 'Organize project repository', columnId: 'done' },
      { id: 'card-8', title: 'Write API documentation', columnId: 'done' },
    ],
  },
];