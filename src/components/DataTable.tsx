import React, { useState, useMemo } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Chip,
  Box,
  Typography
} from '@mui/material';
import { Employee } from '../types';

interface DataTableProps {
  data: Employee[];
}

type SortField = keyof Employee | 'address.city' | 'address.state';
type SortDirection = 'asc' | 'desc';

/**
 * DataTable - Displays employee data in a sortable table
 * Supports sorting by any column and handles nested object display
 */
export const DataTable: React.FC<DataTableProps> = ({ data }) => {
  const [sortField, setSortField] = useState<SortField>('id');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Handle sort
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Get nested value for sorting
  const getNestedValue = (obj: any, path: string): any => {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  };

  // Sort data
  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      if (sortField.includes('.')) {
        aValue = getNestedValue(a, sortField);
        bValue = getNestedValue(b, sortField);
      } else {
        aValue = a[sortField as keyof Employee];
        bValue = b[sortField as keyof Employee];
      }

      // Handle arrays (skills)
      if (Array.isArray(aValue)) {
        aValue = aValue.join(', ');
      }
      if (Array.isArray(bValue)) {
        bValue = bValue.join(', ');
      }

      // Handle numbers
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }

      // Handle strings
      const aStr = String(aValue || '').toLowerCase();
      const bStr = String(bValue || '').toLowerCase();
      
      if (sortDirection === 'asc') {
        return aStr.localeCompare(bStr);
      } else {
        return bStr.localeCompare(aStr);
      }
    });
  }, [data, sortField, sortDirection]);

  // Format currency
  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(value);
  };

  // Format date
  // const formatDate = (dateString: string): string => {
  //   return new Date(dateString).toLocaleDateString('en-US', {
  //     year: 'numeric',
  //     month: 'short',
  //     day: 'numeric'
  //   });
  // };

  // Empty state
  if (data.length === 0) {
    return (
      <Paper
        sx={{
          p: 6,
          textAlign: 'center',
          borderRadius: 3,
          backgroundColor: 'grey.50'
        }}
      >
        <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
          No Results Found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try adjusting your filters to see more results
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer
      component={Paper}
      sx={{
        borderRadius: 3,
        boxShadow: 2,
        overflow: 'hidden'
      }}
    >
      <Table sx={{ minWidth: 1200 }}>
        <TableHead>
          <TableRow sx={{ backgroundColor: 'primary.main' }}>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>
              <TableSortLabel
                active={sortField === 'id'}
                direction={sortField === 'id' ? sortDirection : 'asc'}
                onClick={() => handleSort('id')}
                sx={{
                  color: 'white !important',
                  '&.Mui-active': { color: 'white !important' },
                  '& .MuiTableSortLabel-icon': { color: 'white !important' }
                }}
              >
                ID
              </TableSortLabel>
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>
              <TableSortLabel
                active={sortField === 'name'}
                direction={sortField === 'name' ? sortDirection : 'asc'}
                onClick={() => handleSort('name')}
                sx={{
                  color: 'white !important',
                  '&.Mui-active': { color: 'white !important' },
                  '& .MuiTableSortLabel-icon': { color: 'white !important' }
                }}
              >
                Name
              </TableSortLabel>
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Email</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>
              <TableSortLabel
                active={sortField === 'department'}
                direction={sortField === 'department' ? sortDirection : 'asc'}
                onClick={() => handleSort('department')}
                sx={{
                  color: 'white !important',
                  '&.Mui-active': { color: 'white !important' },
                  '& .MuiTableSortLabel-icon': { color: 'white !important' }
                }}
              >
                Department
              </TableSortLabel>
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Role</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>
              <TableSortLabel
                active={sortField === 'salary'}
                direction={sortField === 'salary' ? sortDirection : 'asc'}
                onClick={() => handleSort('salary')}
                sx={{
                  color: 'white !important',
                  '&.Mui-active': { color: 'white !important' },
                  '& .MuiTableSortLabel-icon': { color: 'white !important' }
                }}
              >
                Salary
              </TableSortLabel>
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Location</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Skills</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedData.map((employee) => (
            <TableRow
              key={employee.id}
              sx={{
                '&:nth-of-type(odd)': { backgroundColor: 'action.hover' },
                '&:hover': { backgroundColor: 'action.selected' },
                transition: 'background-color 0.2s'
              }}
            >
              <TableCell>{employee.id}</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>{employee.name}</TableCell>
              <TableCell sx={{ fontSize: '0.875rem' }}>{employee.email}</TableCell>
              <TableCell>
                <Chip
                  label={employee.department}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </TableCell>
              <TableCell sx={{ fontSize: '0.875rem' }}>{employee.role}</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'success.main' }}>
                {formatCurrency(employee.salary)}
              </TableCell>
              <TableCell>
                {employee.address.city}, {employee.address.state}
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                  {employee.skills.slice(0, 2).map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      size="small"
                      sx={{ fontSize: '0.75rem' }}
                    />
                  ))}
                  {employee.skills.length > 2 && (
                    <Chip
                      label={`+${employee.skills.length - 2}`}
                      size="small"
                      sx={{ fontSize: '0.75rem' }}
                    />
                  )}
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  label={employee.isActive ? 'Active' : 'Inactive'}
                  size="small"
                  color={employee.isActive ? 'success' : 'default'}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
