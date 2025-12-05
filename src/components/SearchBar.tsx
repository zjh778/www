import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { useTheme } from "../contexts/ThemeContext";
import { useTask } from "../contexts/TaskContext";

const SearchContainer = styled.div<{ theme: string; focused: boolean }>`
  position: relative;
  margin-bottom: 1rem;
`;

const SearchInput = styled.input<{ theme: string; focused: boolean }>`
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  border: 1px solid
    ${(props) =>
      props.focused ? "#4285f4" : props.theme === "light" ? "#ddd" : "#666"};
  border-radius: 4px;
  background-color: ${(props) => (props.theme === "light" ? "#fff" : "#555")};
  color: ${(props) => (props.theme === "light" ? "#333" : "#fff")};
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #4285f4;
  }
`;

const SearchIcon = styled.div<{ theme: string }>`
  position: absolute;
  left: 0.75rem;
  top: 30%;
  transform: translateY(-30%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => (props.theme === "light" ? "#666" : "#aaa")};
  width: 16px;
  height: 16px;
`;

const ClearButton = styled.button<{ theme: string }>`
  position: absolute;
  right: 0.75rem;
  top: 30%;
  transform: translateY(-30%);
  background: none;
  border: none;
  cursor: pointer;
  color: ${(props) => (props.theme === "light" ? "#666" : "#aaa")};
  padding: 0.25rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: ${(props) =>
      props.theme === "light" ? "#f0f0f0" : "#666"};
  }
`;

const SearchHint = styled.div<{ theme: string }>`
  font-size: 0.8rem;
  color: ${(props) => (props.theme === "light" ? "#666" : "#aaa")};
  margin-top: 0.25rem;
`;

const SearchBar: React.FC = () => {
  const { theme } = useTheme();
  const { filter, setFilter } = useTask();
  const [searchTerm, setSearchTerm] = useState(filter.searchTerm || "");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // 当搜索词变化时，更新筛选条件
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setFilter({ searchTerm });
    }, 300); // 防抖，300ms后应用搜索

    return () => clearTimeout(timeoutId);
  }, [searchTerm, setFilter]);

  // 清除搜索
  const handleClear = () => {
    setSearchTerm("");
    inputRef.current?.focus();
  };

  return (
    <SearchContainer theme={theme} focused={focused}>
      <SearchIcon theme={theme}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
      </SearchIcon>
      <SearchInput
        id="task-search"
        ref={inputRef}
        type="text"
        theme={theme}
        focused={focused}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="搜索任务标题、描述或标签..."
      />
      {searchTerm && (
        <ClearButton theme={theme} onClick={handleClear}>
          ✕
        </ClearButton>
      )}
      <SearchHint theme={theme}>提示：按 Ctrl+K 可快速聚焦到搜索框</SearchHint>
    </SearchContainer>
  );
};

export default SearchBar;
