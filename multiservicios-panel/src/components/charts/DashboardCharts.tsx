import React, { useMemo, useState } from 'react';
import { Box, Card, CardContent, Chip, Typography } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import DonutLargeRoundedIcon from '@mui/icons-material/DonutLargeRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAppTranslation as useTranslation } from '../../i18n/translate';

export interface CategoryChartDatum {
  nombre: string;
  cantidad: number;
}

export interface StockStatusDatum {
  name: string;
  value: number;
  color: string;
}

export interface TopValuedDatum {
  nombre: string;
  valor: number;
}

const CATEGORY_BAR_COLORS = ['#2563eb', '#3b82f6', '#60a5fa', '#6366f1', '#818cf8'];

function truncateLabel(text: string, maxLen = 16): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}…`;
}

function formatCompactCurrency(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(value >= 10_000 ? 0 : 1)}k`;
  return `$${Math.round(value)}`;
}

function formatFullCurrency(value: number): string {
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

interface EmptyChartStateProps {
  icon: React.ReactNode;
  message: string;
}

const EmptyChartState: React.FC<EmptyChartStateProps> = ({ icon, message }) => (
  <Box
    sx={(theme) => ({
      height: 280,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 1.25,
      borderRadius: 2.5,
      bgcolor: alpha(theme.palette.text.primary, 0.025),
      border: `1px dashed ${theme.palette.divider}`,
      px: 3,
      textAlign: 'center',
    })}
  >
    <Box sx={{ color: 'text.disabled', display: 'inline-flex' }}>{icon}</Box>
    <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem', fontWeight: 500 }}>
      {message}
    </Typography>
  </Box>
);

interface ChartTooltipBoxProps {
  title: string;
  rows: { label: string; value: string; color?: string }[];
  footnote?: string;
}

const ChartTooltipBox: React.FC<ChartTooltipBoxProps> = ({ title, rows, footnote }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        minWidth: 168,
        maxWidth: 260,
        px: 1.6,
        py: 1.25,
        borderRadius: '11px',
        bgcolor: isDark ? '#0f172a' : '#ffffff',
        border: `1px solid ${isDark ? alpha('#94a3b8', 0.22) : alpha('#0f172a', 0.1)}`,
        boxShadow: isDark
          ? '0 14px 32px rgba(0, 0, 0, 0.45)'
          : '0 12px 28px rgba(15, 23, 42, 0.12)',
      }}
    >
      <Typography
        sx={{
          fontSize: '0.8rem',
          fontWeight: 700,
          color: 'text.primary',
          mb: 0.75,
          lineHeight: 1.3,
        }}
      >
        {title}
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.45 }}>
        {rows.map((row, i) => (
          <Box
            key={i}
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}
          >
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
              {row.color && (
                <Box
                  component="span"
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: row.color,
                    flexShrink: 0,
                  }}
                />
              )}
              <Typography sx={{ fontSize: '0.76rem', color: 'text.secondary', fontWeight: 500 }}>
                {row.label}
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'text.primary',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {row.value}
            </Typography>
          </Box>
        ))}
      </Box>
      {footnote && (
        <Typography
          sx={{
            mt: 0.75,
            pt: 0.65,
            borderTop: `1px solid ${theme.palette.divider}`,
            fontSize: '0.72rem',
            fontWeight: 600,
            color: 'text.secondary',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {footnote}
        </Typography>
      )}
    </Box>
  );
};

interface CategoryDistributionChartProps {
  data: CategoryChartDatum[];
  totalProducts: number;
  title?: string;
  subtitle?: string;
  emptyMessage?: string;
  countLabel?: string;
}

export const CategoryDistributionChart: React.FC<CategoryDistributionChartProps> = ({
  data,
  totalProducts,
  title,
  subtitle,
  emptyMessage,
  countLabel,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const trackFill = alpha(theme.palette.text.primary, isDark ? 0.06 : 0.045);

  const chartHeight = Math.max(255, data.length * 52 + 24);

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent sx={{ p: { xs: 2.25, sm: 2.75 }, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 1.5,
            mb: 2.5,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: '1.02rem', fontWeight: 700, color: 'text.primary', lineHeight: 1.3 }}>
              {title ?? t('dashboard.chartCategoryDist')}
            </Typography>
            <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', mt: 0.3 }}>
              {subtitle ?? t('dashboard.chartCategorySubtitle')}
            </Typography>
          </Box>
          {data.length > 0 && (
            <Chip
              size="small"
              label={`${totalProducts} ${countLabel ?? t('dashboard.chartItemsLabel')}`}
              sx={{
                fontWeight: 700,
                fontSize: '0.74rem',
                fontVariantNumeric: 'tabular-nums',
                bgcolor: alpha(theme.palette.primary.main, isDark ? 0.16 : 0.09),
                color: isDark ? '#93c5fd' : theme.palette.primary.main,
                borderRadius: '8px',
              }}
            />
          )}
        </Box>

        {data.length === 0 ? (
          <EmptyChartState
            icon={<BarChartRoundedIcon sx={{ fontSize: 34 }} />}
            message={emptyMessage ?? t('dashboard.chartNoCategories')}
          />
        ) : (
          <Box sx={{ width: '100%', height: chartHeight, my: 'auto' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                layout="vertical"
                margin={{ top: 4, right: 44, left: 4, bottom: 4 }}
                barCategoryGap="26%"
              >
                <defs>
                  {CATEGORY_BAR_COLORS.map((color, idx) => (
                    <linearGradient key={idx} id={`mit-cat-grad-${idx}`} x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={color} stopOpacity={0.82} />
                      <stop offset="100%" stopColor={color} stopOpacity={1} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid
                  horizontal={false}
                  strokeDasharray="3 4"
                  stroke={alpha(theme.palette.text.secondary, isDark ? 0.14 : 0.16)}
                />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11.5, fill: theme.palette.text.secondary }}
                />
                <YAxis
                  type="category"
                  dataKey="nombre"
                  width={122}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val: string) => truncateLabel(String(val), 16)}
                  tick={{ fontSize: 12.5, fontWeight: 600, fill: theme.palette.text.primary }}
                />
                <RechartsTooltip
                  cursor={{ fill: alpha(theme.palette.primary.main, isDark ? 0.08 : 0.05), radius: 8 }}
                  content={({ active, payload }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const datum = payload[0].payload as CategoryChartDatum;
                    const share =
                      totalProducts > 0 ? Math.round((datum.cantidad / totalProducts) * 100) : 0;
                    const idx = data.findIndex((d) => d.nombre === datum.nombre);
                    const color = CATEGORY_BAR_COLORS[Math.max(0, idx) % CATEGORY_BAR_COLORS.length];
                    return (
                      <ChartTooltipBox
                        title={datum.nombre}
                        rows={[
                          {
                            label: t('dashboard.chartProductsSeries'),
                            value: String(datum.cantidad),
                            color,
                          },
                        ]}
                        footnote={`${share}% ${t('dashboard.chartShareOfInventory')}`}
                      />
                    );
                  }}
                />
                <Bar
                  dataKey="cantidad"
                  barSize={24}
                  radius={[0, 7, 7, 0]}
                  background={{ fill: trackFill, radius: 7 }}
                  animationDuration={620}
                  animationEasing="ease-out"
                >
                  {data.map((entry, idx) => (
                    <Cell
                      key={entry.nombre}
                      fill={`url(#mit-cat-grad-${idx % CATEGORY_BAR_COLORS.length})`}
                    />
                  ))}
                  <LabelList
                    dataKey="cantidad"
                    position="right"
                    offset={10}
                    style={{
                      fontSize: 12.5,
                      fontWeight: 700,
                      fill: theme.palette.text.primary,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

interface StockStatusChartProps {
  data: StockStatusDatum[];
  title?: string;
  subtitle?: string;
  emptyMessage?: string;
}

export const StockStatusChart: React.FC<StockStatusChartProps> = ({
  data,
  title,
  subtitle,
  emptyMessage,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const totalCount = useMemo(
    () => data.reduce((sum, item) => sum + item.value, 0),
    [data],
  );

  const focusedItem = hoveredIndex !== null ? data[hoveredIndex] : null;
  const focusedPercent =
    focusedItem && totalCount > 0 ? Math.round((focusedItem.value / totalCount) * 100) : null;

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent sx={{ p: { xs: 2.25, sm: 2.75 }, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ mb: 1.5 }}>
          <Typography sx={{ fontSize: '1.02rem', fontWeight: 700, color: 'text.primary', lineHeight: 1.3 }}>
            {title ?? t('dashboard.chartStockStatus')}
          </Typography>
          <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', mt: 0.3 }}>
            {subtitle ?? t('dashboard.chartStockSubtitle')}
          </Typography>
        </Box>

        {data.length === 0 ? (
          <EmptyChartState
            icon={<DonutLargeRoundedIcon sx={{ fontSize: 34 }} />}
            message={emptyMessage ?? t('dashboard.chartNoStockData')}
          />
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
            <Box sx={{ position: 'relative', width: '100%', height: 215 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={64}
                    outerRadius={88}
                    startAngle={90}
                    endAngle={-270}
                    paddingAngle={data.length > 1 ? 3 : 0}
                    cornerRadius={6}
                    stroke="none"
                    animationDuration={620}
                    animationEasing="ease-out"
                    onMouseEnter={(_entry, index) => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    {data.map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                        fillOpacity={hoveredIndex === null || hoveredIndex === idx ? 1 : 0.32}
                        style={{
                          transition: 'fill-opacity 180ms ease',
                          cursor: 'pointer',
                        }}
                      />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    content={({ active, payload }) => {
                      if (!active || !payload || payload.length === 0) return null;
                      const datum = payload[0].payload as StockStatusDatum;
                      const pct = totalCount > 0 ? Math.round((datum.value / totalCount) * 100) : 0;
                      return (
                        <ChartTooltipBox
                          title={datum.name}
                          rows={[
                            {
                              label: t('dashboard.chartProductsSeries'),
                              value: `${datum.value} (${pct}%)`,
                              color: datum.color,
                            },
                          ]}
                        />
                      );
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                  textAlign: 'center',
                  px: 2,
                }}
              >
                <Typography
                  sx={{
                    fontSize: '1.65rem',
                    fontWeight: 800,
                    lineHeight: 1.05,
                    letterSpacing: '-0.03em',
                    color: focusedItem ? focusedItem.color : 'text.primary',
                    fontVariantNumeric: 'tabular-nums',
                    transition: 'color 180ms ease',
                  }}
                >
                  {focusedPercent !== null ? `${focusedPercent}%` : totalCount}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.73rem',
                    fontWeight: 600,
                    color: 'text.secondary',
                    mt: 0.35,
                    maxWidth: 100,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {focusedItem ? focusedItem.name : t('dashboard.chartTotalLabel')}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.85, mt: 1 }}>
              {data.map((entry, idx) => {
                const pct = totalCount > 0 ? Math.round((entry.value / totalCount) * 100) : 0;
                const isHighlighted = hoveredIndex === idx;

                return (
                  <Box
                    key={entry.name}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    sx={{
                      px: 1.25,
                      py: 0.75,
                      borderRadius: '9px',
                      bgcolor: isHighlighted
                        ? alpha(entry.color, isDark ? 0.14 : 0.08)
                        : alpha(theme.palette.text.primary, isDark ? 0.03 : 0.02),
                      transition: 'background-color 160ms ease',
                      cursor: 'default',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        mb: 0.5,
                      }}
                    >
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.9 }}>
                        <Box
                          component="span"
                          sx={{
                            width: 9,
                            height: 9,
                            borderRadius: '50%',
                            bgcolor: entry.color,
                            flexShrink: 0,
                          }}
                        />
                        <Typography sx={{ fontSize: '0.8rem', fontWeight: 600, color: 'text.primary' }}>
                          {entry.name}
                        </Typography>
                      </Box>
                      <Typography
                        sx={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: 'text.primary',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {entry.value}{' '}
                        <Box component="span" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                          ({pct}%)
                        </Box>
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        width: '100%',
                        height: 4,
                        borderRadius: 99,
                        bgcolor: alpha(theme.palette.text.primary, isDark ? 0.09 : 0.07),
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        sx={{
                          width: `${pct}%`,
                          height: '100%',
                          borderRadius: 99,
                          bgcolor: entry.color,
                          transition: 'width 320ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

interface TopValuedProductsChartProps {
  data: TopValuedDatum[];
  totalInventoryValue: number;
}

export const TopValuedProductsChart: React.FC<TopValuedProductsChartProps> = ({
  data,
  totalInventoryValue,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const trackFill = alpha(theme.palette.text.primary, isDark ? 0.06 : 0.045);

  const top5Total = useMemo(
    () => data.reduce((sum, item) => sum + item.valor, 0),
    [data],
  );

  const chartHeight = Math.max(255, data.length * 52 + 24);

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent sx={{ p: { xs: 2.25, sm: 2.75 }, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 1.5,
            mb: 2.5,
            flexWrap: 'wrap',
          }}
        >
          <Box>
            <Typography sx={{ fontSize: '1.02rem', fontWeight: 700, color: 'text.primary', lineHeight: 1.3 }}>
              {t('dashboard.chartTopValued')}
            </Typography>
            <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', mt: 0.3 }}>
              {t('dashboard.chartTopValuedSubtitle')}
            </Typography>
          </Box>
          {data.length > 0 && (
            <Chip
              size="small"
              label={`${t('dashboard.chartTop5Sum')}: ${formatCompactCurrency(top5Total)}`}
              sx={{
                fontWeight: 700,
                fontSize: '0.74rem',
                fontVariantNumeric: 'tabular-nums',
                bgcolor: alpha(theme.palette.success.main, isDark ? 0.16 : 0.1),
                color: isDark ? '#34d399' : '#059669',
                borderRadius: '8px',
              }}
            />
          )}
        </Box>

        {data.length === 0 ? (
          <EmptyChartState
            icon={<TrendingUpRoundedIcon sx={{ fontSize: 34 }} />}
            message={t('dashboard.chartNotEnoughData')}
          />
        ) : (
          <Box sx={{ width: '100%', height: chartHeight, my: 'auto' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                layout="vertical"
                margin={{ top: 4, right: 76, left: 4, bottom: 4 }}
                barCategoryGap="26%"
              >
                <defs>
                  <linearGradient id="mit-val-grad-lead" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#059669" stopOpacity={0.85} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="mit-val-grad-rest" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0d9488" stopOpacity={0.68} />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity={0.92} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  horizontal={false}
                  strokeDasharray="3 4"
                  stroke={alpha(theme.palette.text.secondary, isDark ? 0.14 : 0.16)}
                />
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val: number) => formatCompactCurrency(val)}
                  tick={{ fontSize: 11.5, fill: theme.palette.text.secondary }}
                />
                <YAxis
                  type="category"
                  dataKey="nombre"
                  width={132}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val: string) => truncateLabel(String(val), 17)}
                  tick={{ fontSize: 12.5, fontWeight: 600, fill: theme.palette.text.primary }}
                />
                <RechartsTooltip
                  cursor={{ fill: alpha('#10b981', isDark ? 0.09 : 0.06), radius: 8 }}
                  content={({ active, payload }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const datum = payload[0].payload as TopValuedDatum;
                    const share =
                      totalInventoryValue > 0
                        ? Math.round((datum.valor / totalInventoryValue) * 100)
                        : 0;
                    return (
                      <ChartTooltipBox
                        title={datum.nombre}
                        rows={[
                          {
                            label: t('dashboard.chartTotalValue'),
                            value: formatFullCurrency(datum.valor),
                            color: '#10b981',
                          },
                        ]}
                        footnote={`${share}% ${t('dashboard.chartShareOfInventory')}`}
                      />
                    );
                  }}
                />
                <Bar
                  dataKey="valor"
                  barSize={24}
                  radius={[0, 7, 7, 0]}
                  background={{ fill: trackFill, radius: 7 }}
                  animationDuration={660}
                  animationEasing="ease-out"
                >
                  {data.map((entry, idx) => (
                    <Cell
                      key={entry.nombre}
                      fill={idx === 0 ? 'url(#mit-val-grad-lead)' : 'url(#mit-val-grad-rest)'}
                    />
                  ))}
                  <LabelList
                    dataKey="valor"
                    position="right"
                    offset={10}
                    formatter={(val: unknown) => formatCompactCurrency(Number(val ?? 0))}
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      fill: theme.palette.text.primary,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};
