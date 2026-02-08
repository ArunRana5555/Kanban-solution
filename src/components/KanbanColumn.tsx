import React, { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import type { KanbanColumnProps } from '../types/kanban.types';
import KanbanCard from './KanbanCard';

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  onAddCard,
  onDeleteCard,
  onEditCard,
}) => {
  const [showAddInput, setShowAddInput] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      onAddCard(column.id, newCardTitle.trim());
      setNewCardTitle('');
      setShowAddInput(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddCard();
    } else if (e.key === 'Escape') {
      setShowAddInput(false);
      setNewCardTitle('');
    }
  };

  return (
    <div
      ref={setNodeRef}
      className={`kanban-column ${isOver ? 'column-drag-over' : ''}`}
    >
      <div className="column-header">
        <h3>
          {column.title}
          <span className="card-count">{column.cards.length}</span>
        </h3>
        <button
          className="column-header-add"
          onClick={() => setShowAddInput(true)}
          title="Add card"
        >
          +
        </button>
      </div>

      <div className="column-cards">
        {column.cards.map((card) => (
          <KanbanCard
            key={card.id}
            card={card}
            onDelete={onDeleteCard}
            onEdit={onEditCard}
          />
        ))}
      </div>

      {showAddInput ? (
        <div className="add-card-input">
          <input
            type="text"
            placeholder="Enter card title..."
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <div className="add-card-actions">
            <button onClick={handleAddCard}>Add</button>
            <button onClick={() => setShowAddInput(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <button
          className="add-card-btn"
          onClick={() => setShowAddInput(true)}
        >
          + Add Card
        </button>
      )}
    </div>
  );
};

export default KanbanColumn;