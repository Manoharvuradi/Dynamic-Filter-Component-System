# Dynamic Filter Component System

A production-ready, type-safe React application featuring a comprehensive dynamic filter system for data tables. Built with TypeScript, Material-UI, and modern React patterns.

## 🎯 Features

### Core Functionality
- **Multi-Type Filter Support**: Text, Number, Date, Amount, Single/Multi-Select, Boolean
- **Dynamic Operator Selection**: Context-aware operators based on field type
- **Real-Time Filtering**: Instant table updates as filters are applied
- **Type-Safe Architecture**: Full TypeScript support with strict typing
- **Modular Component Design**: Reusable, extensible components
- **Advanced Data Handling**: Supports nested objects and array filtering

### Filter Types & Operators

#### Text Fields
- Operators: Equals, Contains, Starts With, Ends With, Does Not Contain
- Case-insensitive matching

#### Number Fields
- Operators: Equals, Greater Than, Less Than, Greater/Less Than or Equal
- Numeric validation

#### Date Fields
- Operator: Between (date range)
- Calendar date picker interface

#### Amount/Currency Fields
- Operator: Between (min/max range)
- Currency formatting ($)

#### Single Select
- Operators: Is, Is Not
- Dropdown with predefined options

#### Multi-Select
- Operators: In, Not In
- Checkbox-based multi-selection

#### Boolean
- Operator: Is
- Toggle switch interface

### Additional Features
- **Sortable Table**: Click column headers to sort
- **CSV Export**: Export filtered results
- **Filter Statistics**: Real-time count of filtered vs. total records
- **Nested Object Support**: Filter by nested properties (e.g., address.city)
- **Array Filtering**: Filter multi-value fields (e.g., skills)
- **Responsive Design**: Works on all screen sizes
- **Performance Optimized**: Efficient filtering with React.useMemo

## 🏗️ Architecture

### Component Structure

```
src/
├── components/
│   ├── FilterBuilder.tsx      # Main filter management component
│   ├── FilterRow.tsx          # Individual filter condition
│   ├── FilterInput.tsx        # Dynamic input rendering
│   └── DataTable.tsx          # Sortable data table
├── types/
│   └── index.ts               # TypeScript type definitions
├── utils/
│   └── filterUtils.ts         # Filtering logic and utilities
├── data/
│   └── employees.ts           # Sample data (55 records)
├── App.tsx                    # Main application
└── main.tsx                   # Entry point
```

### Key Design Patterns

#### Separation of Concerns
- **UI Components**: Pure presentation logic
- **Business Logic**: Isolated in utility functions
- **Type Definitions**: Centralized type system
- **Data Layer**: Separate data module

#### Type Safety
```typescript
// Comprehensive type definitions
interface FilterCondition {
  id: string;
  field: string;
  operator: Operator;
  value: FilterValue;
}

type FilterValue = 
  | string 
  | number 
  | boolean 
  | string[] 
  | { min: number; max: number }
  | { start: string; end: string };
```

#### Component Reusability
- `FilterInput` dynamically renders appropriate input based on field type
- `FilterRow` manages single filter condition lifecycle
- `FilterBuilder` orchestrates multiple filters
- `DataTable` displays any array of employee records

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will open at `http://localhost:3000`

## 📊 Sample Data

The system includes 55 diverse employee records with:
- **Departments**: Engineering, Product, Design, Marketing, Sales, HR, Finance, Customer Support
- **Locations**: 16 different states across the USA
- **Salary Range**: $65,000 - $165,000
- **Skills**: 30+ different technologies and competencies
- **Performance Ratings**: 4.0 - 5.0
- **Project Counts**: 2 - 18 projects

## 💡 Usage Examples

### Basic Text Filtering
1. Click "Add Filter"
2. Select "Name" field
3. Choose "Contains" operator
4. Enter "Sarah"
5. Click "Apply Filters"

### Date Range Filtering
1. Add filter → Select "Join Date"
2. Operator automatically set to "Between"
3. Select start and end dates from calendar
4. Apply filters

### Multi-Select Skills Filtering
1. Add filter → Select "Skills"
2. Choose "In" or "Not In" operator
3. Check multiple skills from dropdown
4. Apply filters to find employees with any selected skill

### Complex Multi-Filter
```
Filter 1: Department IS "Engineering"
Filter 2: Salary BETWEEN $100,000 - $150,000
Filter 3: Performance Rating GREATER THAN 4.5
```
All conditions must match (AND logic)

## 🔧 Customization

### Adding New Field Types

1. **Define Type** in `src/types/index.ts`:
```typescript
export type FieldType = 'text' | 'number' | 'yourNewType';
```

2. **Add Operators**:
```typescript
export type YourNewOperator = 'customOp1' | 'customOp2';
```

3. **Create Input Component** in `FilterInput.tsx`:
```typescript
if (field.type === 'yourNewType') {
  return <YourCustomInput />;
}
```

4. **Implement Filter Logic** in `filterUtils.ts`:
```typescript
case 'customOp1':
  return yourFilterLogic(fieldValue, value);
```

### Extending Field Definitions

Add new filterable fields in `src/data/employees.ts`:

```typescript
{
  key: 'customField',
  label: 'Custom Field',
  type: 'text',
  operators: ['equals', 'contains']
}
```

## 📈 Performance Considerations

- **Memoization**: `useMemo` prevents unnecessary re-filtering
- **Efficient Algorithms**: O(n) filtering complexity
- **Minimal Re-renders**: Optimized state management
- **Large Datasets**: Handles 50+ records smoothly
- **Lazy Evaluation**: Filters only applied on user action

## 🎨 Styling

Built with Material-UI v5:
- Modern, clean design
- Responsive layout
- Accessible components
- Customizable theme
- Smooth animations and transitions

## 🧪 Testing Recommendations

### Unit Tests
- Filter utility functions
- Type validation
- Date/number parsing
- Nested object access

### Integration Tests
- Filter application flow
- Multi-condition filtering
- CSV export functionality
- Table sorting

### E2E Tests
- Complete filter workflows
- Edge cases (empty filters, invalid inputs)
- Performance with large datasets

## 📦 Tech Stack

- **React 18**: Latest React with hooks
- **TypeScript**: Full type safety
- **Vite**: Fast build tool and dev server
- **Material-UI v5**: Component library
- **MUI X Date Pickers**: Date selection
- **Day.js**: Date manipulation
- **Lucide React**: Modern icon library

## 🌟 Advanced Features

### Filter Persistence
Extend the system to save filters to localStorage:

```typescript
useEffect(() => {
  localStorage.setItem('savedFilters', JSON.stringify(activeFilters));
}, [activeFilters]);
```

### Export Options
Current: CSV export
Potential additions: JSON, Excel, PDF

### Custom Operators
Add regex matching, custom date ranges (last 30 days, this quarter), etc.

### Accessibility
- Keyboard navigation
- ARIA labels
- Screen reader support
- Focus management

## 📝 License

MIT License - feel free to use in your projects

## 🤝 Contributing

Contributions welcome! Areas for enhancement:
- Additional filter operators
- More data types
- Filter groups (OR logic)
- Saved filter presets
- Advanced validation
- Unit test coverage

## 📧 Support

For issues or questions, please open a GitHub issue.

---

Built with ❤️ using React, TypeScript, and Material-UI
