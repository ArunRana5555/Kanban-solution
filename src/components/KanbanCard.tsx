import React, { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { FiEdit2, FiTrash2, FiClipboard } from "react-icons/fi";
import Swal from "sweetalert2";
import type { KanbanCardProps } from "../types/kanban.types";

const KanbanCard: React.FC<KanbanCardProps> = ({
  card,
  onDelete,
  onEdit,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(card.title);

  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: card.id });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
      }
    : undefined;

  const stopDrag = (e: React.PointerEvent) => {
    e.stopPropagation();
  };

  const handleEditSubmit = () => {
    if (editValue.trim()) {
      onEdit(card.id, editValue.trim());
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleEditSubmit();
    if (e.key === "Escape") {
      setIsEditing(false);
      setEditValue(card.title);
    }
  };

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Delete card?",
      text: "Are you sure you want to delete this card?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: '#e11d48',
      cancelButtonColor: '#64748b',
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      onDelete(card.id);

      Swal.fire({
        title: "Deleted!",
        text: "Card has been removed.",
        icon: "success",
        timer: 1200,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`kanban-card ${isDragging ? "dragging" : ""}`}
    >
      {isEditing ? (
        <input
          type="text"
          className="card-edit-input"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleEditSubmit}
          onKeyDown={handleKeyDown}
          autoFocus
          onPointerDown={stopDrag}
        />
      ) : (
        <div className="card-content">
          <div style={{ flex: 1 }}>
            <p
              className="card-title"
              onDoubleClick={() => setIsEditing(true)}
            >
              {card.title}
            </p>

            <p className="card-subtitle">
              <FiClipboard />
            </p>
          </div>

          <div className="card-actions" onPointerDown={stopDrag}>
            <button
              className="card-action-btn edit"
              onClick={() => setIsEditing(true)}
              title="Edit"
            >
              <FiEdit2 />
            </button>

            <button
              className="card-action-btn delete"
              onClick={handleDelete}
              title="Delete"
            >
              <FiTrash2 />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default KanbanCard;
