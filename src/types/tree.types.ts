
export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  isExpanded?: boolean;
  isLoading?: boolean;
  hasChildren?: boolean;
}

export interface TreeViewProps {
  data: TreeNode[];
  onUpdate?: (nodes: TreeNode[]) => void;
}

export interface TreeNodeProps {
  node: TreeNode;
  level: number;
  onToggle: (nodeId: string) => void;
  onAdd: (parentId: string, name: string) => void;
  onDelete: (nodeId: string) => void;
  onEdit: (nodeId: string, newName: string) => void;
  onMove: (draggedId: string, targetId: string, position: 'before' | 'after' | 'child') => void;
}