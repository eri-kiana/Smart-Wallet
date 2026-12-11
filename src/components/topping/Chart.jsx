
import { useLayoutEffect, useRef } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";

export default function BalanceLineChart() {
  const chartRef = useRef(null);

  useLayoutEffect(() => {
    const root = am5.Root.new(chartRef.current);

    const chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        panX: true,
        wheelX: "panX",
        wheelY: "zoomX",
        paddingLeft: 0
      })
    );

    // محور تاریخ
    const xAxis = chart.xAxes.push(
      am5xy.DateAxis.new(root, {
        baseInterval: {
          timeUnit: "day",
          count: 1
        },
        renderer: am5xy.AxisRendererX.new(root, {})
      })
    );

    // محور موجودی
    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: am5xy.AxisRendererY.new(root, {})
      })
    );

    // ساخت خط نمودار
    const series = chart.series.push(
      am5xy.LineSeries.new(root, {
        name: "موجودی کیف پول",
        xAxis,
        yAxis,
        valueXField: "date",
        valueYField: "balance",
        tooltip: am5.Tooltip.new(root, {
          labelText: "{valueY}"
        })
      })
    );

    // رنگ خط
    series.strokes.template.setAll({
      stroke: am5.color(0x38BDF8),
      strokeWidth: 3
    });

    // داده نمونه
    const data = [
      { date: new Date(2026, 10, 28).getTime(), balance: 100000000 },
      { date: new Date(2026, 10, 29).getTime(), balance: 95000000 },
      { date: new Date(2026, 10, 30).getTime(), balance: 110000000 },
      { date: new Date(2026, 11, 1).getTime(), balance: 105000000 },
      { date: new Date(2026, 11, 2).getTime(), balance: 120000000 }
    ];

    series.data.setAll(data);

    series.appear(1000);
    chart.appear(1000, 100);

    return () => {
      root.dispose();
    };
  }, []);

  return (
    <div
      ref={chartRef}
      className="w-full h-[300px]"
    />
  );
}
