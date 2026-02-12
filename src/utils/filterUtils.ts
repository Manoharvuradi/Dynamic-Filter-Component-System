import { Employee, FilterCondition, FilterValue } from '../types';

/**
 * Gets nested value from object using dot notation
 * e.g., getNestedValue(employee, 'address.city')
 */
function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => current?.[key], obj);
}

/**
 * Applies a single filter condition to an employee record
 */
function matchesCondition(employee: Employee, condition: FilterCondition): boolean {
  const { field, operator, value } = condition;
  
  // Get the field value (handle nested fields)
  const fieldValue = field.includes('.') 
    ? getNestedValue(employee, field)
    : (employee as any)[field];

  // Handle different operators based on type
  switch (operator) {
    // Text operators
    case 'equals':
      return String(fieldValue).toLowerCase() === String(value).toLowerCase();
    
    case 'contains':
      return String(fieldValue).toLowerCase().includes(String(value).toLowerCase());
    
    case 'startsWith':
      return String(fieldValue).toLowerCase().startsWith(String(value).toLowerCase());
    
    case 'endsWith':
      return String(fieldValue).toLowerCase().endsWith(String(value).toLowerCase());
    
    case 'notContains':
      return !String(fieldValue).toLowerCase().includes(String(value).toLowerCase());
    
    // Number operators
    case 'greaterThan':
      return Number(fieldValue) > Number(value);
    
    case 'lessThan':
      return Number(fieldValue) < Number(value);
    
    case 'greaterThanOrEqual':
      return Number(fieldValue) >= Number(value);
    
    case 'lessThanOrEqual':
      return Number(fieldValue) <= Number(value);
    
    // Range operators (date and amount)
    case 'between':
      if (typeof value === 'object' && 'min' in value && 'max' in value) {
        // Amount range
        const numValue = Number(fieldValue);
        return numValue >= value.min && numValue <= value.max;
      } else if (typeof value === 'object' && 'start' in value && 'end' in value) {
        // Date range
        const dateValue = new Date(fieldValue as string);
        const startDate = new Date(value.start);
        const endDate = new Date(value.end);
        return dateValue >= startDate && dateValue <= endDate;
      }
      return false;
    
    // Select operators
    case 'is':
      if (typeof fieldValue === 'boolean') {
        return fieldValue === value;
      }
      return String(fieldValue) === String(value);
    
    case 'isNot':
      if (typeof fieldValue === 'boolean') {
        return fieldValue !== value;
      }
      return String(fieldValue) !== String(value);
    
    // Multi-select operators
    case 'in':
      if (Array.isArray(fieldValue) && Array.isArray(value)) {
        // Check if field array contains any of the selected values
        return value.some(v => fieldValue.includes(v));
      }
      return false;
    
    case 'notIn':
      if (Array.isArray(fieldValue) && Array.isArray(value)) {
        // Check if field array doesn't contain any of the selected values
        return !value.some(v => fieldValue.includes(v));
      }
      return false;
    
    default:
      return false;
  }
}

/**
 * Filters employee data based on multiple filter conditions
 * Uses AND logic between different fields
 */
export function filterEmployees(
  employees: Employee[],
  conditions: FilterCondition[]
): Employee[] {
  if (conditions.length === 0) {
    return employees;
  }

  return employees.filter(employee => {
    // All conditions must match (AND logic)
    return conditions.every(condition => matchesCondition(employee, condition));
  });
}

/**
 * Validates a filter value based on the operator type
 */
export function validateFilterValue(operator: string, value: FilterValue): boolean {
  if (value === null || value === undefined || value === '') {
    return false;
  }

  switch (operator) {
    case 'between':
      if (typeof value === 'object') {
        if ('min' in value && 'max' in value) {
          return value.min !== null && value.max !== null && value.min <= value.max;
        }
        if ('start' in value && 'end' in value) {
          return value.start !== '' && value.end !== '';
        }
      }
      return false;
    
    case 'in':
    case 'notIn':
      return Array.isArray(value) && value.length > 0;
    
    default:
      return true;
  }
}

/**
 * Generates a unique ID for filter conditions
 */
export function generateFilterId(): string {
  return `filter_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Exports filtered data to CSV format
 */
export function exportToCSV(employees: Employee[]): string {
  if (employees.length === 0) {
    return '';
  }

  // Define headers
  const headers = [
    'ID', 'Name', 'Email', 'Department', 'Role', 'Salary', 'Join Date',
    'Active', 'Skills', 'City', 'State', 'Projects', 'Performance Rating'
  ];

  // Convert data to CSV rows
  const rows = employees.map(emp => [
    emp.id,
    emp.name,
    emp.email,
    emp.department,
    emp.role,
    emp.salary,
    emp.joinDate,
    emp.isActive ? 'Yes' : 'No',
    emp.skills.join('; '),
    emp.address.city,
    emp.address.state,
    emp.projects,
    emp.performanceRating
  ]);

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  return csvContent;
}

/**
 * Downloads data as a file
 */
export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
