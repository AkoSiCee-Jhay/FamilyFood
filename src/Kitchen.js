import React from 'react';
import KitchenView from './KitchenView';
import './styles/Kitchen.css';

const Kitchen = () => {
  return (
    <div className="kitchen-wrapper">
      <header className="view-title">
        <h1>FamilyFOOD - KITCHEN</h1>
      </header>
      <KitchenView />
    </div>
  );
};

export default Kitchen;