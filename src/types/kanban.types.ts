
export type ColumnId = 'todo' | 'inProgress' | 'done';

export interface Card {
  id: string;
  title: string;
  columnId: ColumnId;
}

export interface Column {
  id: ColumnId;
  title: string;
  cards: Card[];
}

export interface KanbanBoardProps {
  initialData?: Column[];
}

export interface KanbanColumnProps {
  column: Column;
  onAddCard: (columnId: ColumnId, title: string) => void;
  onDeleteCard: (cardId: string) => void;
  onEditCard: (cardId: string, newTitle: string) => void;
  onMoveCard: (cardId: string, targetColumnId: ColumnId) => void;
}

export interface KanbanCardProps {
  card: Card;
  onDelete: (cardId: string) => void;
  onEdit: (cardId: string, newTitle: string) => void;
}