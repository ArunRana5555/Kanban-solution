import React from 'react';
import TreeView from './components/TreeView';
import KanbanBoard from './components/KanbanBoard';
import { mockTreeData, mockKanbanData } from './data/mockData';

import './App.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Front-End Developer Test</h1>
      </header>

      <div className="components-container">
        <section className="component-section">
          <h2 className="section-title">Question 1: Tree View Component</h2>
          <p className="section-description">
          </p>
          <TreeView data={mockTreeData} />
        </section>

        <section className="component-section">
          <h2 className="section-title">Question 2: Kanban Board Component</h2>
          <p className="section-description">

          </p>
          <KanbanBoard initialData={mockKanbanData} />
        </section>
      </div>
    </div>
  );
};

export default App;