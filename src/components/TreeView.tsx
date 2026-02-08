import React, { useState } from 'react';
import type { TreeNode, TreeViewProps } from '../types/tree.types';
import TreeNodeComponent from './TreeNode';
import '../styles/TreeView.css';

const TreeView: React.FC<TreeViewProps> = ({ data, onUpdate }) => {
  const [nodes, setNodes] = useState<TreeNode[]>(data);

  const updateNodeInTree = (
    nodes: TreeNode[],
    nodeId: string,
    updateFn: (node: TreeNode) => TreeNode
  ): TreeNode[] => {
    return nodes.map((node) => {
      if (node.id === nodeId) {
        return updateFn(node);
      }
      if (node.children) {
        return {
          ...node,
          children: updateNodeInTree(node.children, nodeId, updateFn),
        };
      }
      return node;
    });
  };

  const handleToggle = (nodeId: string) => {
    const updatedNodes = updateNodeInTree(nodes, nodeId, (node) => {
      if (!node.isExpanded && node.hasChildren && !node.children) {
        return {
          ...node,
          isLoading: true,
        };
      }
      return {
        ...node,
        isExpanded: !node.isExpanded,
      };
    });

    setNodes(updatedNodes);

    const node = findNode(updatedNodes, nodeId);
    if (node?.isLoading) {
      setTimeout(() => {
        const loadedNodes = updateNodeInTree(updatedNodes, nodeId, (node) => ({
          ...node,
          isLoading: false,
          isExpanded: true,
          children: [
            {
              id: `${nodeId}-lazy-${Date.now()}`,
              name: 'Lazy Loaded Child',
              hasChildren: false,
            },
          ],
        }));
        setNodes(loadedNodes);
        onUpdate?.(loadedNodes);
      }, 500);
    } else {
      onUpdate?.(updatedNodes);
    }
  };

  const findNode = (nodes: TreeNode[], nodeId: string): TreeNode | null => {
    for (const node of nodes) {
      if (node.id === nodeId) return node;
      if (node.children) {
        const found = findNode(node.children, nodeId);
        if (found) return found;
      }
    }
    return null;
  };

  const handleAdd = (parentId: string, name: string) => {
    const updatedNodes = updateNodeInTree(nodes, parentId, (node) => ({
      ...node,
      children: [
        ...(node.children || []),
        {
          id: `${parentId}-${Date.now()}`,
          name,
          hasChildren: false,
        },
      ],
      isExpanded: true,
    }));
    setNodes(updatedNodes);
    onUpdate?.(updatedNodes);
  };

  const handleDelete = (nodeId: string) => {
    const deleteFromTree = (nodes: TreeNode[]): TreeNode[] => {
      return nodes
        .filter((node) => node.id !== nodeId)
        .map((node) => ({
          ...node,
          children: node.children ? deleteFromTree(node.children) : undefined,
        }));
    };


      const updatedNodes = deleteFromTree(nodes);
      setNodes(updatedNodes);
      onUpdate?.(updatedNodes);
    
  };

  const handleEdit = (nodeId: string, newName: string) => {
    const updatedNodes = updateNodeInTree(nodes, nodeId, (node) => ({
      ...node,
      name: newName,
    }));
    setNodes(updatedNodes);
    onUpdate?.(updatedNodes);
  };

  const handleMove = (draggedId: string, targetId: string, position: 'before' | 'after' | 'child') => {
    console.log(`Moving ${draggedId} ${position} ${targetId}`);
  };

  return (
    <div className="tree-view">
      <div className="tree-header">
        <h2>Tree View Component</h2>
      </div>
      <div className="tree-content">
        {nodes.map((node) => (
          <TreeNodeComponent
            key={node.id}
            node={node}
            level={0}
            onToggle={handleToggle}
            onAdd={handleAdd}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onMove={handleMove}
          />
        ))}
      </div>
    </div>
  );
};

export default TreeView;