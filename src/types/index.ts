// Core data types
export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  joinDate: string;
  isActive: boolean;
  skills: string[];
  address: {
    city: string;
    state: string;
    country: string;
  };
  projects: number;
  lastReview: string;
  performanceRating: number;
}

// Filter field types
export type FieldType = 'text' | 'number' | 'date' | 'amount' | 'singleSelect' | 'multiSelect' | 'boolean';

// Operators for each field type
export type TextOperator = 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'notContains';
export type NumberOperator = 'equals' | 'greaterThan' | 'lessThan' | 'greaterThanOrEqual' | 'lessThanOrEqual';
export type DateOperator = 'between';
export type AmountOperator = 'between';
export type SingleSelectOperator = 'is' | 'isNot';
export type MultiSelectOperator = 'in' | 'notIn';
export type BooleanOperator = 'is';

export type Operator = 
  | TextOperator 
  | NumberOperator 
  | DateOperator 
  | AmountOperator 
  | SingleSelectOperator 
  | MultiSelectOperator 
  | BooleanOperator;

// Field definition
export interface FieldDefinition {
  key: string;
  label: string;
  type: FieldType;
  operators: Operator[];
  options?: string[]; // For select fields
  nested?: boolean;
  nestedPath?: string;
}

// Filter condition
export interface FilterCondition {
  id: string;
  field: string;
  operator: Operator;
  value: FilterValue;
}

export type FilterValue = 
  | string 
  | number 
  | boolean 
  | string[] 
  | { min: number; max: number }
  | { start: string; end: string };

// Filter state
export interface FilterState {
  conditions: FilterCondition[];
}
