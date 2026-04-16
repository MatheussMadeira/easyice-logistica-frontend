export interface FilterOption {
  label: string;
  value: string;
}

export type FilterGroupType = "daterange" | "multiselect";

export interface FilterGroupConfig {
  key: string;
  label: string;
  type: FilterGroupType;
  options?: FilterOption[];
}

export type FilterValues = Record<string, any>;

export interface AdvancedFilterProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  groups: FilterGroupConfig[];
  values: FilterValues;
  onChange: (values: FilterValues) => void;
  onClear: () => void;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
}
