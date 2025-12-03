import { useState } from 'react';
import { Card, Col, Row, Button, Table } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';

// Dummy data for pricing, discounts, and trends
const dummyPricing = [
  { id: 1, orderId: 'ORD1001', customer: 'Mohammed Taali', orderAmount: 1500, discountAmount: 150, finalPrice: 1350, date: '27-04-2025' },
  { id: 2, orderId: 'ORD1002', customer: 'Keyur Patel', orderAmount: 1333, discountAmount: 200, finalPrice: 1133, date: '28-04-2025' },
  { id: 3, orderId: 'ORD1003', customer: 'Aarav Sharma', orderAmount: 1500, discountAmount: 180, finalPrice: 1320, date: '29-04-2025' },
  { id: 4, orderId: 'ORD1004', customer: 'Priya Singh', orderAmount: 2200, discountAmount: 220, finalPrice: 1980, date: '30-04-2025' },
  { id: 5, orderId: 'ORD1005', customer: 'Rahul Verma', orderAmount: 1900, discountAmount: 190, finalPrice: 1710, date: '01-05-2025' },
  { id: 6, orderId: 'ORD1006', customer: 'Ananya Gupta', orderAmount: 2100, discountAmount: 210, finalPrice: 1890, date: '02-05-2025' },
  { id: 7, orderId: 'ORD1007', customer: 'Vikram Joshi', orderAmount: 2300, discountAmount: 230, finalPrice: 2070, date: '03-05-2025' },
  { id: 8, orderId: 'ORD1008', customer: 'Sneha Reddy', orderAmount: 2400, discountAmount: 240, finalPrice: 2160, date: '04-05-2025' },
  { id: 9, orderId: 'ORD1009', customer: 'Aditya Menon', orderAmount: 2500, discountAmount: 250, finalPrice: 2250, date: '05-05-2025' },
  { id: 10, orderId: 'ORD1010', customer: 'Ishaan Kapoor', orderAmount: 2600, discountAmount: 260, finalPrice: 2340, date: '06-05-2025' },
];

const dummyAvgPriceTrend = [
  { month: 'April 2025', avgPrice: 1400 },
  { month: 'May 2025', avgPrice: 1500 },
  { month: 'June 2025', avgPrice: 1600 },
];

const dummyDiscountShare = [
  { month: 'April 2025', totalRevenue: 50000, totalDiscount: 5000, discountShare: 10 },
  { month: 'May 2025', totalRevenue: 60000, totalDiscount: 6000, discountShare: 10 },
  { month: 'June 2025', totalRevenue: 70000, totalDiscount: 7000, discountShare: 10 },
];

const PricingInsights = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [timeFilter, setTimeFilter] = useState('daily');

  const cardData = [
    { title: 'Order Amount vs Final Price After Discount', value: '₹1,25,000', color: '#4682B4', type: 'orderVsFinal' },
    { title: 'Avg. Price After Discount (Trend)', value: '₹1,450', color: '#2E8B57', type: 'avgPriceTrend' },
    { title: 'Discount Share of Total Revenue', value: '10%', color: '#FF1493', type: 'discountShare' },
  ];

  const getTableData = (type, timeFilter) => {
    const data = {
      orderVsFinal: {
        daily: dummyPricing.slice(0, 3),
        weekly: dummyPricing.slice(0, 6),
        monthly: dummyPricing,
      },
      avgPriceTrend: dummyAvgPriceTrend,
      discountShare: dummyDiscountShare,
    };
    return data[type][timeFilter] || data[type] || data.orderVsFinal.daily;
  };

  const handleCardClick = (type) => {
    setActiveCard(type);
  };

  return (
    <>
      <PageTitle title="Pricing Insights" />
      <Row className="mb-4 g-2">
        {cardData.map((card, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={4} xl={4} className="d-flex">
            <Card 
              className="flex-fill shadow-sm" 
              style={{ 
                backgroundColor: card.color, 
                color: 'white', 
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                border: 'none',
                minHeight: '120px'
              }}
              onClick={() => handleCardClick(card.type)}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Card.Body className="d-flex flex-column justify-content-center p-2">
                <Card.Title className="text-center mb-1" style={{ fontSize: '0.9rem', fontWeight: 600, lineHeight: '1.1' }}>
                  {card.title}
                </Card.Title>
                <Card.Text className="text-center mb-0" style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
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
            {activeCard === 'orderVsFinal' && (
              <>
                <Row className="mb-3">
                  <Col>
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('daily')}>Daily</Button>{' '}
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('weekly')}>Weekly</Button>{' '}
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('monthly')}>Monthly</Button>
                  </Col>
                </Row>
                <OrderVsFinalTable data={getTableData('orderVsFinal', timeFilter)} />
              </>
            )}
            {activeCard === 'avgPriceTrend' && (
              <AvgPriceTrendTable data={getTableData('avgPriceTrend')} />
            )}
            {activeCard === 'discountShare' && (
              <DiscountShareTable data={getTableData('discountShare')} />
            )}
          </Card.Body>
        </Card>
      )}
    </>
  );
};

// Table Components
const OrderVsFinalTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>ID</th>
        <th>Order ID</th>
        <th>Customer</th>
        <th>Order Amount (₹)</th>
        <th>Discount Amount (₹)</th>
        <th>Final Price (₹)</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item) => (
        <tr key={item.id}>
          <td>{item.id}</td>
          <td>{item.orderId}</td>
          <td>{item.customer}</td>
          <td>₹{item.orderAmount}</td>
          <td>₹{item.discountAmount}</td>
          <td>₹{item.finalPrice}</td>
          <td>{item.date}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const AvgPriceTrendTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Month</th>
        <th>Avg. Price After Discount (₹)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.month}</td>
          <td>₹{item.avgPrice}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const DiscountShareTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Month</th>
        <th>Total Revenue (₹)</th>
        <th>Total Discount (₹)</th>
        <th>Discount Share (%)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.month}</td>
          <td>₹{item.totalRevenue}</td>
          <td>₹{item.totalDiscount}</td>
          <td>{item.discountShare}%</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default PricingInsights;
