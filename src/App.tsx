import React, { useState, useMemo } from 'react';
import { Container, CssBaseline, ThemeProvider, createTheme, Box, Typography } from '@mui/material';
import { FilterBuilder } from './components/FilterBuilder';
import { DataTable } from './components/DataTable';
import { employeeData, fieldDefinitions } from './data/employees';
import { FilterCondition } from './types';
import { filterEmployees } from './utils/filterUtils';

// Create a modern theme
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f7fa',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", "Helvetica", sans-serif',
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

/**
 * Main Application Component
 * Manages filter state and applies filtering to employee data
 */
function App() {
  const [activeFilters, setActiveFilters] = useState<FilterCondition[]>([]);

  // Apply filters to data using useMemo for performance
  const filteredData = useMemo(() => {
    return filterEmployees(employeeData, activeFilters);
  }, [activeFilters]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          backgroundColor: 'background.default',
          py: 4
        }}
      >
        <Container maxWidth="xl">
          {/* Header */}
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography
              variant="h4"
              sx={{
                mb: 1,
                background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Dynamic Filter System
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Advanced filtering for employee data with real-time updates
            </Typography>
          </Box>

          {/* Filter Builder */}
          <FilterBuilder
            fieldDefinitions={fieldDefinitions}
            onFiltersChange={setActiveFilters}
            filteredCount={filteredData.length}
            totalCount={employeeData.length}
            filteredData={filteredData}
          />

          {/* Data Table */}
          <DataTable data={filteredData} />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
