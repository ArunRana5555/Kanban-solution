import React, { useState } from "react";
import {
  DndContext,
  DragOverlay,
  type DragEndEvent,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import type {
  Column,
  Card,
  KanbanBoardProps,
  ColumnId,
} from "../types/kanban.types";

import KanbanColumn from "./KanbanColumn";
import "../styles/KanbanBoard.css";

const KanbanBoard: React.FC<KanbanBoardProps> = ({ initialData }) => {
  // ✅ Hooks must be inside component
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const [columns, setColumns] = useState<Column[]>(
    initialData || [
      { id: "todo", title: "Todo", cards: [] },
      { id: "inProgress", title: "In Progress", cards: [] },
      { id: "done", title: "Done", cards: [] },
    ]
  );

  const [activeCard, setActiveCard] = useState<Card | null>(null);

  const handleAddCard = (columnId: ColumnId, title: string) => {
    const newCard: Card = {
      id: `card-${Date.now()}`,
      title,
      columnId,
    };

    setColumns((prevColumns) =>
      prevColumns.map((col) =>
        col.id === columnId
          ? { ...col, cards: [...col.cards, newCard] }
          : col
      )
    );
  };

  const handleDeleteCard = (cardId: string) => {
    setColumns((prevColumns) =>
      prevColumns.map((col) => ({
        ...col,
        cards: col.cards.filter((card) => card.id !== cardId),
      }))
    );
  };

  const handleEditCard = (cardId: string, newTitle: string) => {
    setColumns((prevColumns) =>
      prevColumns.map((col) => ({
        ...col,
        cards: col.cards.map((card) =>
          card.id === cardId ? { ...card, title: newTitle } : card
        ),
      }))
    );
  };

  const handleMoveCard = (cardId: string, targetColumnId: ColumnId) => {
    setColumns((prevColumns) => {
      let cardToMove: Card | null = null;

      const columnsWithoutCard = prevColumns.map((col) => {
        const foundCard = col.cards.find((c) => c.id === cardId);
        if (foundCard) {
          cardToMove = { ...foundCard, columnId: targetColumnId };
          return {
            ...col,
            cards: col.cards.filter((card) => card.id !== cardId),
          };
        }
        return col;
      });

      if (cardToMove) {
        return columnsWithoutCard.map((col) =>
          col.id === targetColumnId
            ? { ...col, cards: [...col.cards, cardToMove!] }
            : col
        );
      }

      return columnsWithoutCard;
    });
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const cardId = active.id as string;

    for (const column of columns) {
      const card = column.cards.find((c) => c.id === cardId);
      if (card) {
        setActiveCard(card);
        break;
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveCard(null);
    if (!over) return;

    const cardId = active.id as string;
    const targetColumnId = over.id as ColumnId;

    if (["todo", "inProgress", "done"].includes(targetColumnId)) {
      handleMoveCard(cardId, targetColumnId);
    }
  };

  return (
    <div className="kanban-board">
      <div className="kanban-header">
        <h2>Kanban Board</h2>
      </div>

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-columns">
          {columns.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              onAddCard={handleAddCard}
              onDeleteCard={handleDeleteCard}
              onEditCard={handleEditCard}
              onMoveCard={handleMoveCard}
            />
          ))}
        </div>

        <DragOverlay>
          {activeCard ? (
            <div className="card-overlay">{activeCard.title}</div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default KanbanBoard;
