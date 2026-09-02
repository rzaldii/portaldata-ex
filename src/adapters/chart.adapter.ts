import type { ChartConfig } from '@/types';

export function generateChartConfig(
  columns: {
    key: string;
    label: string;
  }[]
): ChartConfig {
  const numericColumns = columns.filter((c) => c.key !== 'parameter').map((c) => c.key);

  if (numericColumns.length === 0) {
    return {
      type: 'bar',

      xKey: 'parameter',

      yKeys: [],
    };
  }

  /*
     Jika hanya satu nilai
     */

  if (numericColumns.length === 1) {
    return {
      type: 'bar',

      xKey: 'parameter',

      yKeys: [numericColumns[0]],

      seriesNames: [numericColumns[0]],

      unit: '',

      source: 'Kamasuta',
    };
  }

  /*
     Banyak indikator
     */

  return {
    type: 'grouped-bar',

    xKey: 'parameter',

    yKeys: numericColumns,

    seriesNames: numericColumns,

    unit: '',

    source: 'Kamasuta',
  };
}
