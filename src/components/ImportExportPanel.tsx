import React, { useRef } from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';

const PanelContainer = styled.div<{ theme: string }>`
  background-color: ${props => props.theme === 'light' ? '#f5f5f5' : '#333333'};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
`;

const PanelTitle = styled.h3`
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const Button = styled.button<{ theme: string; variant?: 'primary' | 'secondary' }>`
  padding: 0.5rem 1rem;
  border: 1px solid ${props => props.theme === 'light' ? '#ddd' : '#555'};
  border-radius: 4px;
  background-color: ${props => {
    if (props.variant === 'primary') {
      return props.theme === 'light' ? '#4285f4' : '#5a95f5';
    }
    return props.theme === 'light' ? '#fff' : '#444';
  }};
  color: ${props => {
    if (props.variant === 'primary') {
      return '#fff';
    }
    return props.theme === 'light' ? '#333' : '#fff';
  }};
  cursor: pointer;

  &:hover {
    background-color: ${props => {
      if (props.variant === 'primary') {
        return props.theme === 'light' ? '#3367d6' : '#4a85e5';
      }
      return props.theme === 'light' ? '#f0f0f0' : '#555';
    }};
  }
`;

const FileInput = styled.input`
  display: none;
`;

const InfoText = styled.p<{ theme: string }>`
  font-size: 0.9rem;
  color: ${props => props.theme === 'light' ? '#666' : '#aaa'};
  margin: 0.5rem 0;
`;

const SuccessMessage = styled.div<{ theme: string }>`
  padding: 0.5rem;
  background-color: ${props => props.theme === 'light' ? '#e8f5e9' : '#1b5e20'};
  color: ${props => props.theme === 'light' ? '#2e7d32' : '#c8e6c9'};
  border-radius: 4px;
  margin-top: 0.5rem;
`;

const ErrorMessage = styled.div<{ theme: string }>`
  padding: 0.5rem;
  background-color: ${props => props.theme === 'light' ? '#ffebee' : '#b71c1c'};
  color: ${props => props.theme === 'light' ? '#c62828' : '#ffcdd2'};
  border-radius: 4px;
  margin-top: 0.5rem;
`;

interface ImportExportPanelProps {
  exportTasks: () => string;
  importTasks: (tasks: any[]) => void;
}

const ImportExportPanel: React.FC<ImportExportPanelProps> = ({ exportTasks, importTasks }) => {
  const { theme } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = React.useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleExport = () => {
    try {
      const tasksJson = exportTasks();
      const blob = new Blob([tasksJson], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tasks-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setMessage({ type: 'success', text: '任务已成功导出' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: '导出任务时发生错误' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const tasks = JSON.parse(event.target?.result as string);
        importTasks(tasks);
        setMessage({ type: 'success', text: '任务已成功导入' });
        setTimeout(() => setMessage(null), 3000);
      } catch (error) {
        setMessage({ type: 'error', text: '导入任务失败，请确保文件格式正确' });
        setTimeout(() => setMessage(null), 3000);
      }
    };
    reader.readAsText(file);

    // 重置文件输入，以便可以再次选择同一文件
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <PanelContainer theme={theme}>
      <PanelTitle>导入/导出任务</PanelTitle>

      <ButtonGroup>
        <Button theme={theme} variant="primary" onClick={handleExport}>
          导出任务
        </Button>
        <Button theme={theme} onClick={handleImportClick}>
          导入任务
        </Button>
        <FileInput
          type="file"
          ref={fileInputRef}
          accept=".json"
          onChange={handleFileChange}
        />
      </ButtonGroup>

      <InfoText theme={theme}>
        导出功能将当前所有任务保存为 JSON 文件，可用于备份或在其他设备上导入。
      </InfoText>

      <InfoText theme={theme}>
        导入功能将从 JSON 文件中读取任务并替换当前任务列表。请确保文件格式正确。
      </InfoText>

      {message && (
        message.type === 'success' ? (
          <SuccessMessage theme={theme}>{message.text}</SuccessMessage>
        ) : (
          <ErrorMessage theme={theme}>{message.text}</ErrorMessage>
        )
      )}
    </PanelContainer>
  );
};

export default ImportExportPanel;
