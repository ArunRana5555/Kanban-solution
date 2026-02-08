# Front-End Developer Test

React + TypeScript application with Tree View and Kanban Board components.

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Features

### Tree View Component (Question 1)
- ✅ Expand/collapse nodes
- ✅ Add child nodes
- ✅ Edit node names (double-click or click ✏️)
- ✅ Delete nodes (with confirmation)
- ✅ Lazy loading simulation
- ✅ Folder 📁 and file 📄 icons

### Kanban Board (Question 2)
- ✅ Three columns: Todo, In Progress, Done
- ✅ Add cards to any column
- ✅ Delete cards (click 🗑️)
- ✅ Edit cards (double-click or click ✏️)
- ✅ Drag & drop cards between columns
- ✅ Responsive design

## Project Structure

```
src/
├── components/
│   ├── TreeView.tsx         # Main tree container
│   ├── TreeNode.tsx         # Individual tree node
│   ├── KanbanBoard.tsx      # Main kanban board
│   ├── KanbanColumn.tsx     # Kanban column
│   └── KanbanCard.tsx       # Kanban card
├── types/
│   ├── tree.types.ts        # Tree TypeScript types
│   └── kanban.types.ts      # Kanban TypeScript types
├── data/
│   └── mockData.ts          # Sample data
├── styles/
│   ├── TreeView.css         # Tree styles
│   └── KanbanBoard.css      # Kanban styles
├── App.tsx                  # Main app component
└── main.tsx                 # Entry point
```

## Technologies Used

- React 18
- TypeScript 5
- Vite 5
- @dnd-kit (drag and drop)

## How It Works

### Tree View
- **TreeView.tsx** manages all tree data in state
- **TreeNode.tsx** displays each node recursively
- When you expand a node, it shows its children
- Each child is also a TreeNode (recursion!)

### Kanban Board
- **KanbanBoard.tsx** manages columns and drag-drop
- **KanbanColumn.tsx** is a drop zone for cards
- **KanbanCard.tsx** is draggable
- Drag a card to move it between columns

## Usage

### Tree View
- Click ▶ to expand, ▼ to collapse
- Click ➕ to add a child node
- Double-click name to edit (or click ✏️)
- Click 🗑️ to delete

### Kanban Board
- Drag cards to move them
- Click "+ Add Card" to create new cards
- Double-click card to edit (or click ✏️)
- Click 🗑️ to delete a card

## Deploy

### netlify
```bash
npm run build
# Upload dist/ folder to Vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## License

This is a test project for demonstration purposes.