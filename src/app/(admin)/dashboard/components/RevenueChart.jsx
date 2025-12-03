import ReactApexChart from 'react-apexcharts';
import { Card, CardBody, CardHeader, CardTitle, Col, Row } from 'react-bootstrap';

const darkenColor = (color, percent) => {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) - amt;
  const G = (num >> 8 & 0x00FF) - amt;
  const B = (num & 0x0000FF) - amt;
  return `#${(
    0x1000000 +
    (R < 0 ? 0 : R) * 0x10000 +
    (G < 0 ? 0 : G) * 0x100 +
    (B < 0 ? 0 : B)
  ).toString(16).slice(1)}`;
};

const RevenueChart = ({ data = [] }) => {
  const labels = data.map(item => item.title);
  const values = data.map(item => parseInt(item.value) || 0);
  const colors = data.map(item => darkenColor(item.color, 30)); // Darken by 30%

  const chartOptions = {
    chart: {
      type: 'bar',
      height: 350,
      toolbar: {
        show: false
      }
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        endingShape: 'rounded',
        distributed: true,
      },
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent']
    },
    xaxis: {
      categories: labels,
      labels: {
        style: {
          colors: colors,
          fontSize: '12px'
        }
      }
    },
    yaxis: {
      title: {
        text: 'Count'
      }
    },
    fill: {
      opacity: 1
    },
    colors: colors,
    tooltip: {
      y: {
        formatter: function (val) {
          return val;
        }
      }
    },
    legend: {
      show: false
    }
  };

  const series = [{
    name: 'Count',
    data: values
  }];

  const total = values.reduce((sum, value) => sum + value, 0);
  const average = values.length > 0 ? Math.round(total / values.length) : 0;
  const maxValue = Math.max(...values);
  const minValue = Math.min(...values);

  const stats = [
    { title: 'Total', value: total },
    { title: 'Average', value: average },
    { title: 'Max', value: maxValue },
    { title: 'Min', value: minValue }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle as="h4">Dashboard Statistics</CardTitle>
        <p className="text-muted fw-semibold mb-0">Overview of your dashboard metrics</p>
      </CardHeader>
      <CardBody>
        <div className="pt-3 show">
          <ReactApexChart
            options={chartOptions}
            series={series}
            type="bar"
            height={350}
          />
          <Row className="text-center mt-4">
            {stats.map((stat, idx) => (
              <Col key={idx} md={3} sm={6}>
                <div className="p-3 border rounded">
                  <p className="text-muted mb-1">{stat.title}</p>
                  <h3 className="mb-0">{stat.value}</h3>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </CardBody>
    </Card>
  );
};

export default RevenueChart;
