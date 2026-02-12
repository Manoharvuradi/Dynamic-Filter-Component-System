import React from 'react';
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  ListItemText,
  Switch,
  FormControlLabel,
  Box,
  OutlinedInput,
  SelectChangeEvent
} from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import { FieldDefinition, FilterValue, Operator } from '../types';

interface FilterInputProps {
  field: FieldDefinition;
  operator: Operator;
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

/**
 * FilterInput - Renders the appropriate input component based on field type and operator
 * Supports: text, number, date ranges, amount ranges, single/multi select, and boolean
 */
export const FilterInput: React.FC<FilterInputProps> = ({ field, operator, value, onChange }) => {
  
  // Text input for text fields
  if (field.type === 'text') {
    return (
      <TextField
        fullWidth
        size="small"
        placeholder="Enter value..."
        value={value as string || ''}
        onChange={(e) => onChange(e.target.value)}
        sx={{ minWidth: 200 }}
      />
    );
  }

  // Number input for number fields
  if (field.type === 'number') {
    return (
      <TextField
        fullWidth
        size="small"
        type="number"
        placeholder="Enter number..."
        value={value as number || ''}
        onChange={(e) => onChange(Number(e.target.value))}
        sx={{ minWidth: 200 }}
      />
    );
  }

  // Date range picker for date fields
  if (field.type === 'date' && operator === 'between') {
    const dateValue = (value as { start: string; end: string }) || { start: '', end: '' };
    
    return (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <DatePicker
            label="Start Date"
            value={dateValue.start ? dayjs(dateValue.start) : null}
            onChange={(newValue: Dayjs | null) => {
              onChange({
                start: newValue ? newValue.format('YYYY-MM-DD') : '',
                end: dateValue.end
              });
            }}
            slotProps={{ 
              textField: { 
                size: 'small',
                sx: { minWidth: 150 }
              } 
            }}
          />
          <DatePicker
            label="End Date"
            value={dateValue.end ? dayjs(dateValue.end) : null}
            onChange={(newValue: Dayjs | null) => {
              onChange({
                start: dateValue.start,
                end: newValue ? newValue.format('YYYY-MM-DD') : ''
              });
            }}
            slotProps={{ 
              textField: { 
                size: 'small',
                sx: { minWidth: 150 }
              } 
            }}
          />
        </Box>
      </LocalizationProvider>
    );
  }

  // Amount range inputs
  if (field.type === 'amount' && operator === 'between') {
    const amountValue = (value as { min: number; max: number }) || { min: 0, max: 0 };
    
    return (
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <TextField
          size="small"
          type="number"
          label="Min"
          value={amountValue.min || ''}
          onChange={(e) => onChange({
            min: Number(e.target.value),
            max: amountValue.max
          })}
          sx={{ minWidth: 120 }}
          InputProps={{
            startAdornment: '$'
          }}
        />
        <span>to</span>
        <TextField
          size="small"
          type="number"
          label="Max"
          value={amountValue.max || ''}
          onChange={(e) => onChange({
            min: amountValue.min,
            max: Number(e.target.value)
          })}
          sx={{ minWidth: 120 }}
          InputProps={{
            startAdornment: '$'
          }}
        />
      </Box>
    );
  }

  // Single select dropdown
  if (field.type === 'singleSelect') {
    return (
      <FormControl fullWidth size="small" sx={{ minWidth: 200 }}>
        <InputLabel>Select value</InputLabel>
        <Select
          value={value as string || ''}
          onChange={(e: SelectChangeEvent) => onChange(e.target.value)}
          label="Select value"
        >
          {field.options?.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }

  // Multi-select dropdown with checkboxes
  if (field.type === 'multiSelect') {
    const selectedValues = (value as string[]) || [];
    
    return (
      <FormControl fullWidth size="small" sx={{ minWidth: 200 }}>
        <InputLabel>Select values</InputLabel>
        <Select
          multiple
          value={selectedValues}
          onChange={(e: SelectChangeEvent<string[]>) => {
            const newValue = typeof e.target.value === 'string' 
              ? e.target.value.split(',') 
              : e.target.value;
            onChange(newValue);
          }}
          input={<OutlinedInput label="Select values" />}
          renderValue={(selected) => (selected as string[]).join(', ')}
        >
          {field.options?.map((option) => (
            <MenuItem key={option} value={option}>
              <Checkbox checked={selectedValues.includes(option)} />
              <ListItemText primary={option} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }

  // Boolean toggle switch
  if (field.type === 'boolean') {
    return (
      <FormControlLabel
        control={
          <Switch
            checked={value as boolean || false}
            onChange={(e) => onChange(e.target.checked)}
          />
        }
        label={(value as boolean) ? 'Active' : 'Inactive'}
      />
    );
  }

  return null;
};
