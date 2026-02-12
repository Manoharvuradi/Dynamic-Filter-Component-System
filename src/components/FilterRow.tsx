import React from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Paper,
  SelectChangeEvent
} from '@mui/material';
import { Trash2 } from 'lucide-react';
import { FilterCondition, FieldDefinition, Operator, FilterValue } from '../types';
import { FilterInput } from './FilterInput';

interface FilterRowProps {
  condition: FilterCondition;
  fieldDefinitions: FieldDefinition[];
  onUpdate: (condition: FilterCondition) => void;
  onRemove: () => void;
}

/**
 * FilterRow - Represents a single filter condition
 * Allows user to select field, operator, and input value
 */
export const FilterRow: React.FC<FilterRowProps> = ({
  condition,
  fieldDefinitions,
  onUpdate,
  onRemove
}) => {
  const selectedField = fieldDefinitions.find(f => f.key === condition.field);

  const handleFieldChange = (e: SelectChangeEvent) => {
    const newField = fieldDefinitions.find(f => f.key === e.target.value);
    if (newField) {
      // Reset operator and value when field changes
      onUpdate({
        ...condition,
        field: newField.key,
        operator: newField.operators[0],
        value: getDefaultValue(newField.type, newField.operators[0])
      });
    }
  };

  const handleOperatorChange = (e: SelectChangeEvent) => {
    const newOperator = e.target.value as Operator;
    onUpdate({
      ...condition,
      operator: newOperator,
      value: getDefaultValue(selectedField?.type || 'text', newOperator)
    });
  };

  const handleValueChange = (newValue: FilterValue) => {
    onUpdate({
      ...condition,
      value: newValue
    });
  };

  // Get default value based on field type and operator
  const getDefaultValue = (fieldType: string, operator: Operator): FilterValue => {
    if (operator === 'between') {
      if (fieldType === 'date') {
        return { start: '', end: '' };
      }
      if (fieldType === 'amount' || fieldType === 'number') {
        return { min: 0, max: 0 };
      }
    }
    if (fieldType === 'multiSelect') {
      return [];
    }
    if (fieldType === 'boolean') {
      return false;
    }
    if (fieldType === 'number') {
      return 0;
    }
    return '';
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        mb: 2,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        backgroundColor: 'background.default',
        transition: 'all 0.2s',
        '&:hover': {
          borderColor: 'primary.main',
          boxShadow: 1
        }
      }}
    >
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        {/* Field Selector */}
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Field</InputLabel>
          <Select
            value={condition.field}
            onChange={handleFieldChange}
            label="Field"
          >
            {fieldDefinitions.map((field) => (
              <MenuItem key={field.key} value={field.key}>
                {field.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Operator Selector */}
        {selectedField && (
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Operator</InputLabel>
            <Select
              value={condition.operator}
              onChange={handleOperatorChange}
              label="Operator"
            >
              {selectedField.operators.map((op) => (
                <MenuItem key={op} value={op}>
                  {formatOperatorLabel(op)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {/* Value Input */}
        {selectedField && (
          <Box sx={{ flex: 1, minWidth: 200 }}>
            <FilterInput
              field={selectedField}
              operator={condition.operator}
              value={condition.value}
              onChange={handleValueChange}
            />
          </Box>
        )}

        {/* Remove Button */}
        <IconButton
          onClick={onRemove}
          size="small"
          sx={{
            color: 'error.main',
            '&:hover': {
              backgroundColor: 'error.light',
              color: 'error.dark'
            }
          }}
        >
          <Trash2 size={18} />
        </IconButton>
      </Box>
    </Paper>
  );
};

/**
 * Formats operator string for display
 */
function formatOperatorLabel(operator: string): string {
  const labels: Record<string, string> = {
    equals: 'Equals',
    contains: 'Contains',
    startsWith: 'Starts With',
    endsWith: 'Ends With',
    notContains: 'Does Not Contain',
    greaterThan: 'Greater Than',
    lessThan: 'Less Than',
    greaterThanOrEqual: 'Greater Than or Equal',
    lessThanOrEqual: 'Less Than or Equal',
    between: 'Between',
    is: 'Is',
    isNot: 'Is Not',
    in: 'In',
    notIn: 'Not In'
  };
  return labels[operator] || operator;
}
