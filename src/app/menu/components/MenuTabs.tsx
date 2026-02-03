import React, { useState } from 'react';

interface MenuTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const MenuTabs: React.FC<MenuTabsProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'all', label: 'All Items', count: null },
    { id: 'burgers', label: 'Burgers', count: 70 },
    { id: 'sides', label: 'Sides', count: 12 },
    { id: 'drinks', label: 'Drinks', count: 15 },
    { id: 'desserts', label: 'Desserts', count: 8 }
  ];

  return (
    <div className="border-b border-gray-200 mb-8">
      <div className="flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors relative ${
              activeTab === tab.id
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <span className="flex items-center gap-2">
              {tab.label}
              {tab.count && (
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activeTab === tab.id
                    ? 'bg-red-100 text-red-600'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MenuTabs;
