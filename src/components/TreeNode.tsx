import React, { useState } from 'react';
import Swal from 'sweetalert2';

import {
  FiChevronRight,
  FiChevronDown,
  FiFolder,
  FiFile,
  FiEdit2,
  FiPlus,
  FiTrash2,
  FiLoader,
} from 'react-icons/fi';

import type { TreeNodeProps } from '../types/tree.types';

const TreeNode: React.FC<TreeNodeProps> = ({
  node,
  level,
  onToggle,
  onAdd,
  onDelete,
  onEdit,
  onMove,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.name);
  const [showAddInput, setShowAddInput] = useState(false);
  const [newNodeName, setNewNodeName] = useState('');

  const hasChildren = node.children && node.children.length > 0;
  const canExpand = hasChildren || node.hasChildren;

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditValue(node.name);
  };

  const handleEditSubmit = () => {
    if (editValue.trim()) {
      onEdit(node.id, editValue.trim());
    }
    setIsEditing(false);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleEditSubmit();
    if (e.key === 'Escape') {
      setIsEditing(false);
      setEditValue(node.name);
    }
  };

  const handleAddNode = () => {
    if (newNodeName.trim()) {
      onAdd(node.id, newNodeName.trim());
      setNewNodeName('');
      setShowAddInput(false);
    }
  };

  const handleAddKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAddNode();
    if (e.key === 'Escape') {
      setShowAddInput(false);
      setNewNodeName('');
    }
  };

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: 'Delete node?',
      text: 'Are you sure you want to delete this node and all its children?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e11d48',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, delete',
    });

    if (result.isConfirmed) {
      onDelete(node.id);

      Swal.fire({
        title: 'Deleted!',
        text: 'Node has been removed.',
        icon: 'success',
        timer: 1200,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="tree-node">
      <div className="node-row" style={{ paddingLeft: `${level * 24}px` }}>
        <div className="node-content">
          {canExpand ? (
            <button
              className="expand-btn"
              onClick={() => onToggle(node.id)}
              disabled={node.isLoading}
            >
              {node.isLoading ? (
                <FiLoader className="spin" />
              ) : node.isExpanded ? (
                <FiChevronDown />
              ) : (
                <FiChevronRight />
              )}
            </button>
          ) : (
            <span className="expand-placeholder" />
          )}

          {isEditing ? (
            <input
              type="text"
              className="node-edit-input"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleEditSubmit}
              onKeyDown={handleEditKeyDown}
              autoFocus
            />
          ) : (
            <span className="node-name" onDoubleClick={handleDoubleClick}>
              {canExpand ? (
                <span className="folder-icon">
                  <FiFolder />
                </span>
              ) : (
                <span className="file-icon">
                  <FiFile />
                </span>
              )}
              {node.name}
            </span>
          )}
        </div>

        <div className="node-actions">
          <button
            className="action-btn edit-btn"
            onClick={() => setIsEditing(true)}
            title="Edit"
          >
            <FiEdit2 />
          </button>

          <button
            className="action-btn add-btn"
            onClick={() => setShowAddInput(!showAddInput)}
            title="Add Child"
          >
            <FiPlus />
          </button>

          <button
            className="action-btn delete-btn"
            onClick={handleDelete}
            title="Delete"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>

      {showAddInput && (
        <div
          className="add-node-input"
          style={{ paddingLeft: `${(level + 1) * 24}px` }}
        >
          <input
            type="text"
            placeholder="Enter node name..."
            value={newNodeName}
            onChange={(e) => setNewNodeName(e.target.value)}
            onKeyDown={handleAddKeyDown}
            autoFocus
          />
          <button onClick={handleAddNode}>Add</button>
          <button onClick={() => setShowAddInput(false)}>Cancel</button>
        </div>
      )}

      {node.isExpanded && node.children && (
        <div className="node-children">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              onToggle={onToggle}
              onAdd={onAdd}
              onDelete={onDelete}
              onEdit={onEdit}
              onMove={onMove}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeNode;
