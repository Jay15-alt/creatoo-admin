import { useState } from 'react';
import { Card, Col, Row, Table } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';

// Dummy data for KPIs and ratios
const dummyAOVTrend = [
  { month: 'Jan 2025', aov: 1200 },
  { month: 'Feb 2025', aov: 1300 },
  { month: 'Mar 2025', aov: 1400 },
  { month: 'Apr 2025', aov: 1500 },
  { month: 'May 2025', aov: 1600 },
];

const dummyDiscountToRevenueRatio = [
  { month: 'Jan 2025', discount: 12000, revenue: 120000, ratio: 10 },
  { month: 'Feb 2025', discount: 13000, revenue: 130000, ratio: 10 },
  { month: 'Mar 2025', discount: 14000, revenue: 140000, ratio: 10 },
  { month: 'Apr 2025', discount: 15000, revenue: 150000, ratio: 10 },
  { month: 'May 2025', discount: 16000, revenue: 160000, ratio: 10 },
];

const dummyPointsToOrderRatio = [
  { month: 'Jan 2025', pointsIssued: 12000, orders: 1200, ratio: 10 },
  { month: 'Feb 2025', pointsIssued: 13000, orders: 1300, ratio: 10 },
  { month: 'Mar 2025', pointsIssued: 14000, orders: 1400, ratio: 10 },
  { month: 'Apr 2025', pointsIssued: 15000, orders: 1500, ratio: 10 },
  { month: 'May 2025', pointsIssued: 16000, orders: 1600, ratio: 10 },
];

const dummyRedemptionSaturation = [
  { month: 'Jan 2025', pointsEarned: 12000, pointsRedeemed: 2400, saturation: 20 },
  { month: 'Feb 2025', pointsEarned: 13000, pointsRedeemed: 2600, saturation: 20 },
  { month: 'Mar 2025', pointsEarned: 14000, pointsRedeemed: 2800, saturation: 20 },
  { month: 'Apr 2025', pointsEarned: 15000, pointsRedeemed: 3000, saturation: 20 },
  { month: 'May 2025', pointsEarned: 16000, pointsRedeemed: 3200, saturation: 20 },
];

const dummyCustomerRetentionRate = [
  { month: 'Jan 2025', returningCustomers: 800, totalCustomers: 1000, retentionRate: 80 },
  { month: 'Feb 2025', returningCustomers: 850, totalCustomers: 1050, retentionRate: 81 },
  { month: 'Mar 2025', returningCustomers: 900, totalCustomers: 1100, retentionRate: 82 },
  { month: 'Apr 2025', returningCustomers: 950, totalCustomers: 1150, retentionRate: 83 },
  { month: 'May 2025', returningCustomers: 1000, totalCustomers: 1200, retentionRate: 83 },
];

const InsightfulRatiosAndKPIs = () => {
  const [activeCard, setActiveCard] = useState(null);

  const cardData = [
    { title: 'AOV Trend', value: '₹1,400', color: '#4682B4', type: 'aovTrend' },
    { title: 'Discount-to-Revenue Ratio', value: '10%', color: '#2E8B57', type: 'discountToRevenue' },
    { title: 'Points-to-Order Ratio', value: '10', color: '#FF1493', type: 'pointsToOrder' },
    { title: 'Redemption Saturation', value: '20%', color: '#8B4513', type: 'redemptionSaturation' },
    { title: 'Customer Retention Rate', value: '82%', color: '#eca25cff', type: 'customerRetention' },
  ];

  const getTableData = (type) => {
    const data = {
      aovTrend: dummyAOVTrend,
      discountToRevenue: dummyDiscountToRevenueRatio,
      pointsToOrder: dummyPointsToOrderRatio,
      redemptionSaturation: dummyRedemptionSaturation,
      customerRetention: dummyCustomerRetentionRate,
    };
    return data[type];
  };

  const handleCardClick = (type) => {
    setActiveCard(type);
  };

  return (
    <>
      <PageTitle title="Insightful Ratios & KPIs" />
      <Row className="mb-4 g-2">
        {cardData.map((card, index) => (
          <Col key={index} xs={6} sm={4} md={3} lg={2} xl={2} className="d-flex">
            <Card 
              className="flex-fill shadow-sm" 
              style={{ 
                backgroundColor: card.color, 
                color: 'white', 
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                border: 'none',
                minHeight: '100px',
                margin: '0.15rem'
              }}
              onClick={() => handleCardClick(card.type)}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Card.Body className="d-flex flex-column justify-content-center p-1">
                <Card.Title className="text-center mb-0" style={{ fontSize: '0.7rem', fontWeight: 600, lineHeight: '1.1' }}>
                  {card.title}
                </Card.Title>
                <Card.Text className="text-center mb-0" style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
                  {card.value}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {activeCard && (
        <Card>
          <Card.Body>
            {activeCard === 'aovTrend' && (
              <AOVTrendTable data={getTableData('aovTrend')} />
            )}
            {activeCard === 'discountToRevenue' && (
              <DiscountToRevenueTable data={getTableData('discountToRevenue')} />
            )}
            {activeCard === 'pointsToOrder' && (
              <PointsToOrderTable data={getTableData('pointsToOrder')} />
            )}
            {activeCard === 'redemptionSaturation' && (
              <RedemptionSaturationTable data={getTableData('redemptionSaturation')} />
            )}
            {activeCard === 'customerRetention' && (
              <CustomerRetentionTable data={getTableData('customerRetention')} />
            )}
          </Card.Body>
        </Card>
      )}
    </>
  );
};

// Table Components
const AOVTrendTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Month</th>
        <th>AOV (₹)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.month}</td>
          <td>₹{item.aov}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const DiscountToRevenueTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Month</th>
        <th>Discount (₹)</th>
        <th>Revenue (₹)</th>
        <th>Ratio (%)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.month}</td>
          <td>₹{item.discount}</td>
          <td>₹{item.revenue}</td>
          <td>{item.ratio}%</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const PointsToOrderTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Month</th>
        <th>Points Issued</th>
        <th>Orders</th>
        <th>Ratio</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.month}</td>
          <td>{item.pointsIssued}</td>
          <td>{item.orders}</td>
          <td>{item.ratio}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const RedemptionSaturationTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Month</th>
        <th>Points Earned</th>
        <th>Points Redeemed</th>
        <th>Saturation (%)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.month}</td>
          <td>{item.pointsEarned}</td>
          <td>{item.pointsRedeemed}</td>
          <td>{item.saturation}%</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const CustomerRetentionTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Month</th>
        <th>Returning Customers</th>
        <th>Total Customers</th>
        <th>Retention Rate (%)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.month}</td>
          <td>{item.returningCustomers}</td>
          <td>{item.totalCustomers}</td>
          <td>{item.retentionRate}%</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default InsightfulRatiosAndKPIs;
