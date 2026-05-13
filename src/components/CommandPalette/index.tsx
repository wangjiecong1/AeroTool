import { useState, useEffect, useRef, useMemo } from 'react';
import { StyledCommandPalette } from './styles';

interface Tool {
  id: string;
  name: string;
  icon: string;
  iconSrc?: string;
  category: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  tools: Tool[];
  onSelect: (toolId: string) => void;
}

export default function CommandPalette({ isOpen, onClose, tools, onSelect }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredTools = useMemo(() => {
    if (!query.trim()) return tools;
    const lowerQuery = query.toLowerCase();
    return tools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(lowerQuery) ||
        tool.category.toLowerCase().includes(lowerQuery)
    );
  }, [query, tools]);

  const groupedTools = useMemo(() => {
    const groups: Record<string, Tool[]> = {};
    filteredTools.forEach((tool) => {
      if (!groups[tool.category]) {
        groups[tool.category] = [];
      }
      groups[tool.category].push(tool);
    });
    return groups;
  }, [filteredTools]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSelect = (toolId: string) => {
    onSelect(toolId);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <StyledCommandPalette>
      <div className="overlay" onClick={onClose}>
        <div className="palette" onClick={(e) => e.stopPropagation()}>
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              ref={inputRef}
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索工具..."
            />
          </div>

          <div className="results">
            {Object.entries(groupedTools).map(([category, categoryTools]) => (
              <div className="result-group" key={category}>
                <div className="result-group-title">{category}</div>
                {categoryTools.map((tool) => (
                  <button
                    className="result-item"
                    key={tool.id}
                    onClick={() => handleSelect(tool.id)}
                  >
                    {tool.iconSrc ? (
                      <img className="result-icon result-icon-image" src={tool.iconSrc} alt="" />
                    ) : (
                      <span className="result-icon">{tool.icon}</span>
                    )}
                    <span className="result-name">{tool.name}</span>
                    <span className="result-category">{tool.category}</span>
                  </button>
                ))}
              </div>
            ))}
            {filteredTools.length === 0 && (
              <div className="result-group-title" style={{ textAlign: 'center', padding: '24px' }}>
                未找到相关工具
              </div>
            )}
          </div>
        </div>
      </div>
    </StyledCommandPalette>
  );
}
