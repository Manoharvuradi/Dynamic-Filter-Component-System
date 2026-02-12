import React, { useState } from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import { Plus, Filter, Trash2, Download } from 'lucide-react';
import { FilterCondition, FieldDefinition } from '../types';
import { FilterRow } from './FilterRow';
import { generateFilterId, validateFilterValue, exportToCSV, downloadFile } from '../utils/filterUtils';

interface FilterBuilderProps {
  fieldDefinitions: FieldDefinition[];
  onFiltersChange: (conditions: FilterCondition[]) => void;
  filteredCount: number;
  totalCount: number;
  filteredData?: any[];
}

/**
 * FilterBuilder - Main component for managing multiple filter conditions
 * Provides add, remove, clear functionality and displays filter statistics
 */
export const FilterBuilder: React.FC<FilterBuilderProps> = ({
  fieldDefinitions,
  onFiltersChange,
  filteredCount,
  totalCount,
  filteredData = []
}) => {
  const [conditions, setConditions] = useState<FilterCondition[]>([]);

  // Add a new filter condition
  const handleAddFilter = () => {
    const firstField = fieldDefinitions[0];
    const newCondition: FilterCondition = {
      id: generateFilterId(),
      field: firstField.key,
      operator: firstField.operators[0],
      value: firstField.type === 'multiSelect' ? [] : firstField.type === 'boolean' ? false : ''
    };
    
    const newConditions = [...conditions, newCondition];
    setConditions(newConditions);
  };

  // Update an existing filter condition
  const handleUpdateFilter = (updatedCondition: FilterCondition) => {
    const newConditions = conditions.map(c =>
      c.id === updatedCondition.id ? updatedCondition : c
    );
    setConditions(newConditions);
  };

  // Remove a filter condition
  const handleRemoveFilter = (id: string) => {
    const newConditions = conditions.filter(c => c.id !== id);
    setConditions(newConditions);
    onFiltersChange(newConditions);
  };

  // Clear all filters
  const handleClearAll = () => {
    setConditions([]);
    onFiltersChange([]);
  };

  // Apply filters (validate and update parent)
  const handleApplyFilters = () => {
    // Validate all conditions
    const validConditions = conditions.filter(condition => {
      const field = fieldDefinitions.find(f => f.key === condition.field);
      if (!field) return false;
      return validateFilterValue(condition.operator, condition.value);
    });

    onFiltersChange(validConditions);
  };

  // Export filtered data
  const handleExport = () => {
    const csv = exportToCSV(filteredData);
    downloadFile(csv, 'filtered-employees.csv', 'text/csv');
  };

  const hasFilters = conditions.length > 0;
  const isFiltering = filteredCount !== totalCount;

  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        mb: 3,
        borderRadius: 3,
        background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)'
      }}
    >
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Filter size={24} color="#1976d2" />
          <Typography variant="h5" sx={{ fontWeight: 600, color: 'text.primary' }}>
            Dynamic Filters
          </Typography>
        </Box>
        
        {/* Stats Badge */}
        <Box
          sx={{
            px: 2,
            py: 0.5,
            borderRadius: 2,
            backgroundColor: isFiltering ? 'primary.main' : 'grey.200',
            color: isFiltering ? 'white' : 'text.secondary',
            fontWeight: 600,
            fontSize: '0.875rem',
            transition: 'all 0.3s'
          }}
        >
          {filteredCount} of {totalCount} records
        </Box>
      </Box>

      {/* Filter Rows */}
      {conditions.map((condition) => (
        <FilterRow
          key={condition.id}
          condition={condition}
          fieldDefinitions={fieldDefinitions}
          onUpdate={handleUpdateFilter}
          onRemove={() => handleRemoveFilter(condition.id)}
        />
      ))}

      {/* Empty State */}
      {!hasFilters && (
        <Box
          sx={{
            py: 4,
            textAlign: 'center',
            color: 'text.secondary',
            backgroundColor: 'grey.50',
            borderRadius: 2,
            border: '2px dashed',
            borderColor: 'grey.300'
          }}
        >
          <Typography variant="body1" sx={{ mb: 1 }}>
            No filters applied
          </Typography>
          <Typography variant="body2">
            Click "Add Filter" to start filtering data
          </Typography>
        </Box>
      )}

      {/* Action Buttons */}
      <Box sx={{ display: 'flex', gap: 2, mt: 3, flexWrap: 'wrap' }}>
        <Button
          variant="outlined"
          startIcon={<Plus size={18} />}
          onClick={handleAddFilter}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600
          }}
        >
          Add Filter
        </Button>

        {hasFilters && (
          <>
            <Button
              variant="contained"
              onClick={handleApplyFilters}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: 2
              }}
            >
              Apply Filters
            </Button>

            <Button
              variant="outlined"
              color="error"
              startIcon={<Trash2 size={18} />}
              onClick={handleClearAll}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              Clear All
            </Button>
          </>
        )}

        {isFiltering && (
          <Button
            variant="outlined"
            startIcon={<Download size={18} />}
            onClick={handleExport}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 600,
              marginLeft: 'auto'
            }}
          >
            Export CSV
          </Button>
        )}
      </Box>
    </Paper>
  );
};
