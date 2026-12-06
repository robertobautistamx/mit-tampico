import React, { useState, useMemo } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Checkbox,
  Typography,
  TableSortLabel,
  InputAdornment,
  OutlinedInput,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  Collapse,
  Badge,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import FormatLineSpacingIcon from '@mui/icons-material/FormatLineSpacing';
import CloseIcon from '@mui/icons-material/Close';
import { useAppTranslation as useTranslation } from '../../i18n/translate';

export type TableColumn<T> = {
  key: string;
  label: string;
  render: (row: T) => React.ReactNode;
  width?: number | string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
};

type RowData = {
  id: number;
};

type SimpleDataTableProps<T extends RowData> = {
  rows: T[];
  columns: TableColumn<T>[];
  page: number;
  rowsPerPage: number;
  totalRows?: number;
  onPageChange: (event: unknown, newPage: number) => void;
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  selected?: number[];
  onToggleRow?: (id: number) => void;
  onToggleAll?: () => void;
  showSelection?: boolean;
  showFilters?: boolean;
  renderActions?: (row: T) => React.ReactNode;
  emptyMessage?: string;
};

function getFieldValue<T extends RowData>(row: T, key: string): unknown {
  return (row as Record<string, unknown>)[key];
}

function SimpleDataTable<T extends RowData>({
  rows,
  columns,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  selected,
  onToggleRow,
  onToggleAll,
  showSelection = true,
  showFilters = true,
  renderActions,
  emptyMessage,
}: SimpleDataTableProps<T>) {
  const { t } = useTranslation();
  const safeSelected = selected ?? [];
  const allSelected = showSelection && rows.length > 0 && safeSelected.length === rows.length;
  const someSelected = showSelection && safeSelected.length > 0 && safeSelected.length < rows.length;

  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [orderBy, setOrderBy] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [density, setDensity] = useState<'small' | 'medium' | 'large'>('medium');
  const [anchorElDensity, setAnchorElDensity] = useState<null | HTMLElement>(null);

  const handleDensityClose = (newDensity?: 'small' | 'medium' | 'large') => {
    setAnchorElDensity(null);
    if (newDensity) {
      setDensity(newDensity);
    }
  };

  const handleRequestSort = (property: string) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const filteredRows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return rows;
    return rows.filter((row) =>
      columns.some((column) => {
        const rawValue = getFieldValue(row, column.key);
        if (rawValue != null && String(rawValue).toLowerCase().includes(query)) {
          return true;
        }
        const renderedValue = column.render(row);
        if (typeof renderedValue === 'string' || typeof renderedValue === 'number') {
          return String(renderedValue).toLowerCase().includes(query);
        }
        return false;
      }),
    );
  }, [rows, columns, searchQuery]);

  const sortedRows = useMemo(() => {
    if (!orderBy) return filteredRows;
    return [...filteredRows].sort((a, b) => {
      const valueA = getFieldValue(a, orderBy);
      const valueB = getFieldValue(b, orderBy);
      if (valueA == null && valueB == null) return 0;
      if (valueA == null) return order === 'asc' ? -1 : 1;
      if (valueB == null) return order === 'asc' ? 1 : -1;

      if (typeof valueA === 'number' && typeof valueB === 'number') {
        return order === 'asc' ? valueA - valueB : valueB - valueA;
      }

      const cmp = String(valueA).localeCompare(String(valueB), undefined, { numeric: true });
      return order === 'asc' ? cmp : -cmp;
    });
  }, [filteredRows, order, orderBy]);

  const visibleRows = useMemo(
    () => sortedRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [sortedRows, page, rowsPerPage],
  );

  return (
    <Box sx={{ width: '100%' }}>
      <Paper
        elevation={0}
        sx={(theme) => ({
          backgroundColor: 'background.paper',
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 3,
          overflow: 'hidden',
        })}
      >
        <Collapse in={showFilters && filterPanelOpen}>
          <Box
            sx={(theme) => ({
              px: 2,
              py: 1.5,
              borderBottom: `1px solid ${theme.palette.divider}`,
              display: 'flex',
              alignItems: 'center',
              bgcolor: alpha(theme.palette.text.primary, 0.02),
              gap: 2,
              flexWrap: 'wrap',
            })}
          >
            <OutlinedInput
              size="small"
              placeholder={t('common.searchAllFields')}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                onPageChange(null, 0);
              }}
              startAdornment={
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              }
              endAdornment={
                searchQuery ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => {
                        setSearchQuery('');
                        onPageChange(null, 0);
                      }}
                      edge="end"
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ) : null
              }
              sx={{
                width: { xs: '100%', sm: 380 },
                borderRadius: 2,
                bgcolor: 'background.paper',
              }}
            />
            {searchQuery && (
              <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', fontWeight: 500 }}>
                {filteredRows.length}{' '}
                {filteredRows.length === 1 ? t('common.result') : t('common.results')}
              </Typography>
            )}
          </Box>
        </Collapse>

        <Box
          sx={(theme) => ({
            px: 2,
            py: 1,
            borderBottom: `1px solid ${theme.palette.divider}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 2,
          })}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {showFilters && (
              <Tooltip title={t('common.filters')}>
                <IconButton
                  size="small"
                  color={filterPanelOpen ? 'primary' : 'default'}
                  onClick={() => setFilterPanelOpen((prev) => !prev)}
                >
                  <Badge color="error" variant="dot" invisible={searchQuery.trim() === ''}>
                    <FilterListIcon fontSize="small" />
                  </Badge>
                </IconButton>
              </Tooltip>
            )}

            <Tooltip title={t('common.density')}>
              <IconButton
                size="small"
                color={anchorElDensity ? 'primary' : 'default'}
                onClick={(e) => setAnchorElDensity(e.currentTarget)}
              >
                <FormatLineSpacingIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={anchorElDensity}
              open={Boolean(anchorElDensity)}
              onClose={() => handleDensityClose()}
            >
              <MenuItem onClick={() => handleDensityClose('small')} selected={density === 'small'}>
                {t('common.densityCompact')}
              </MenuItem>
              <MenuItem onClick={() => handleDensityClose('medium')} selected={density === 'medium'}>
                {t('common.densityStandard')}
              </MenuItem>
              <MenuItem onClick={() => handleDensityClose('large')} selected={density === 'large'}>
                {t('common.densityComfortable')}
              </MenuItem>
            </Menu>
          </Box>

          <TablePagination
            component="div"
            count={filteredRows.length}
            page={page}
            onPageChange={onPageChange}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={onRowsPerPageChange}
            rowsPerPageOptions={[10, 25, 50, 100]}
            labelRowsPerPage={t('common.rowsPerPage')}
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} ${t('common.of')} ${count}`}
            sx={{
              borderBottom: 'none',
              '.MuiTablePagination-toolbar': { minHeight: 40, p: 0 },
            }}
          />
        </Box>

        <TableContainer
          sx={{
            maxHeight: filterPanelOpen ? 'calc(100vh - 300px)' : 'calc(100vh - 240px)',
            minHeight: 360,
            overflow: 'auto',
          }}
        >
          <Table
            stickyHeader
            sx={{
              minWidth: 680,
              ...(density === 'large' && {
                '& .MuiTableCell-root': { py: 2.25 },
              }),
            }}
            size={density === 'small' ? 'small' : 'medium'}
          >
            <TableHead>
              <TableRow
                sx={(theme) => ({
                  '& th': {
                    color: 'text.secondary',
                    fontWeight: 700,
                    backgroundColor: theme.palette.background.paper,
                    borderBottom: `1px solid ${theme.palette.divider}`,
                  },
                })}
              >
                {showSelection && (
                  <TableCell padding="checkbox">
                    <Checkbox checked={allSelected} indeterminate={someSelected} onChange={onToggleAll} />
                  </TableCell>
                )}
                {renderActions && (
                  <TableCell align="center" sx={{ width: 120, whiteSpace: 'nowrap' }}>
                    {t('common.actions')}
                  </TableCell>
                )}
                {columns.map((column) => (
                  <TableCell
                    key={column.key}
                    align={column.align ?? 'left'}
                    sx={column.width ? { width: column.width, whiteSpace: 'nowrap' } : undefined}
                    sortDirection={orderBy === column.key ? order : false}
                  >
                    {column.sortable ? (
                      <TableSortLabel
                        active={orderBy === column.key}
                        direction={orderBy === column.key ? order : 'asc'}
                        onClick={() => handleRequestSort(column.key)}
                      >
                        {column.label}
                      </TableSortLabel>
                    ) : (
                      column.label
                    )}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.map((row) => {
                const isSelected = safeSelected.includes(row.id);

                return (
                  <TableRow key={row.id} hover selected={isSelected}>
                    {showSelection && (
                      <TableCell padding="checkbox">
                        <Checkbox checked={isSelected} onChange={() => onToggleRow?.(row.id)} />
                      </TableCell>
                    )}
                    {renderActions && (
                      <TableCell align="center" sx={{ whiteSpace: 'nowrap', py: 0.5 }}>
                        {renderActions(row)}
                      </TableCell>
                    )}
                    {columns.map((column) => (
                      <TableCell
                        key={column.key}
                        align={column.align ?? 'left'}
                        sx={column.width ? { width: column.width, whiteSpace: 'nowrap' } : undefined}
                      >
                        {column.render(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
              {visibleRows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={(showSelection ? 1 : 0) + columns.length + (renderActions ? 1 : 0)}>
                    <Typography sx={{ py: 4, textAlign: 'center', color: 'text.secondary' }}>
                      {emptyMessage ?? t('common.noRecords')}
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}

export default SimpleDataTable;
