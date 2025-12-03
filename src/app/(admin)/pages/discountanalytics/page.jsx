import { useState } from 'react';
import { Card, Col, Row, Button, Table } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';

// Dummy data for discounts, businesses, and trends
const dummyDiscounts = [
  { id: 1, business: 'Business A', orderId: 'ORD1001', customer: 'Mohammed Taali', discountAmount: 150, discountPercent: 10, orderAmount: 1500, date: '27-04-2025', status: 'Completed' },
  { id: 2, business: 'Business B', orderId: 'ORD1002', customer: 'Keyur Patel', discountAmount: 200, discountPercent: 15, orderAmount: 1333, date: '28-04-2025', status: 'Completed' },
  { id: 3, business: 'Business C', orderId: 'ORD1003', customer: 'Aarav Sharma', discountAmount: 180, discountPercent: 12, orderAmount: 1500, date: '29-04-2025', status: 'Completed' },
  { id: 4, business: 'Business D', orderId: 'ORD1004', customer: 'Priya Singh', discountAmount: 220, discountPercent: 10, orderAmount: 2200, date: '30-04-2025', status: 'Completed' },
  { id: 5, business: 'Business E', orderId: 'ORD1005', customer: 'Rahul Verma', discountAmount: 190, discountPercent: 10, orderAmount: 1900, date: '01-05-2025', status: 'Completed' },
  { id: 6, business: 'Business F', orderId: 'ORD1006', customer: 'Ananya Gupta', discountAmount: 210, discountPercent: 10, orderAmount: 2100, date: '02-05-2025', status: 'Completed' },
  { id: 7, business: 'Business G', orderId: 'ORD1007', customer: 'Vikram Joshi', discountAmount: 230, discountPercent: 10, orderAmount: 2300, date: '03-05-2025', status: 'Completed' },
  { id: 8, business: 'Business H', orderId: 'ORD1008', customer: 'Sneha Reddy', discountAmount: 240, discountPercent: 10, orderAmount: 2400, date: '04-05-2025', status: 'Completed' },
  { id: 9, business: 'Business I', orderId: 'ORD1009', customer: 'Aditya Menon', discountAmount: 250, discountPercent: 10, orderAmount: 2500, date: '05-05-2025', status: 'Completed' },
  { id: 10, business: 'Business J', orderId: 'ORD1010', customer: 'Ishaan Kapoor', discountAmount: 260, discountPercent: 10, orderAmount: 2600, date: '06-05-2025', status: 'Completed' },
];

const dummyTopBusinesses = [
  { business: 'Business A', totalDiscounts: 1500, discountPercent: 10, orders: 15 },
  { business: 'Business B', totalDiscounts: 2000, discountPercent: 15, orders: 12 },
  { business: 'Business C', totalDiscounts: 1800, discountPercent: 12, orders: 10 },
  { business: 'Business D', totalDiscounts: 2200, discountPercent: 10, orders: 8 },
  { business: 'Business E', totalDiscounts: 1900, discountPercent: 10, orders: 5 },
];

const dummyDiscountTrends = [
  { month: 'April 2025', totalDiscounts: 5000, orders: 50 },
  { month: 'May 2025', totalDiscounts: 6000, orders: 60 },
  { month: 'June 2025', totalDiscounts: 7000, orders: 70 },
];

const dummyDiscountCorrelation = [
  { discountPercent: 0, completionRate: 0.6 },
  { discountPercent: 5, completionRate: 0.7 },
  { discountPercent: 10, completionRate: 0.85 },
  { discountPercent: 15, completionRate: 0.9 },
  { discountPercent: 20, completionRate: 0.95 },
];

const DiscountAnalytics = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [timeFilter, setTimeFilter] = useState('daily');

  const cardData = [
    { title: 'Total Discount Availed', value: '₹12,500', color: '#4682B4', type: 'totalDiscount' },
    { title: 'Average Discount Per Order', value: '₹210', color: '#2E8B57', type: 'averageDiscount' },
    { title: 'Discount % vs Order Completion', value: '85%', color: '#FF1493', type: 'discountCorrelation' },
    { title: 'Top Businesses Giving Maximum Discounts', value: '5 Businesses', color: '#8B4513', type: 'topBusinesses' },
    { title: 'Discount Usage Trend Over Time', value: 'Trending Up', color: '#eca25cff', type: 'discountTrends' },
  ];

  const getTableData = (type, timeFilter) => {
    const data = {
      totalDiscount: {
        daily: dummyDiscounts.slice(0, 3),
        weekly: dummyDiscounts.slice(0, 6),
        monthly: dummyDiscounts,
      },
      averageDiscount: dummyDiscounts.reduce((acc, curr) => acc + curr.discountAmount, 0) / dummyDiscounts.length,
      discountCorrelation: dummyDiscountCorrelation,
      topBusinesses: dummyTopBusinesses,
      discountTrends: dummyDiscountTrends,
    };
    return data[type][timeFilter] || data[type] || data.totalDiscount.daily;
  };

  const handleCardClick = (type) => {
    setActiveCard(type);
  };

  return (
    <>
      <PageTitle title="Discount Analytics" />
      <Row className="mb-4 g-2">
        {cardData.map((card, index) => (
          <Col key={index} xs={6} sm={4} md={3} lg={2} xl={2} className="d-flex">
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
                <Card.Title className="text-center mb-1" style={{ fontSize: '0.8rem', fontWeight: 600, lineHeight: '1.1' }}>
                  {card.title}
                </Card.Title>
                <Card.Text className="text-center mb-0" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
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
            {activeCard === 'totalDiscount' && (
              <>
                <Row className="mb-3">
                  <Col>
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('daily')}>Daily</Button>{' '}
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('weekly')}>Weekly</Button>{' '}
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('monthly')}>Monthly</Button>
                  </Col>
                </Row>
                <TotalDiscountTable data={getTableData('totalDiscount', timeFilter)} />
              </>
            )}
            {activeCard === 'averageDiscount' && (
              <AverageDiscountCard value={getTableData('averageDiscount')} />
            )}
            {activeCard === 'discountCorrelation' && (
              <DiscountCorrelationTable data={getTableData('discountCorrelation')} />
            )}
            {activeCard === 'topBusinesses' && (
              <TopBusinessesTable data={getTableData('topBusinesses')} />
            )}
            {activeCard === 'discountTrends' && (
              <DiscountTrendsTable data={getTableData('discountTrends')} />
            )}
          </Card.Body>
        </Card>
      )}
    </>
  );
};

// Table Components
const TotalDiscountTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>ID</th>
        <th>Business</th>
        <th>Customer</th>
        <th>Discount Amount (₹)</th>
        <th>Discount %</th>
        <th>Order Amount (₹)</th>
        <th>Date</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {data.map((discount) => (
        <tr key={discount.id}>
          <td>{discount.id}</td>
          <td>{discount.business}</td>
          <td>{discount.customer}</td>
          <td>₹{discount.discountAmount}</td>
          <td>{discount.discountPercent}%</td>
          <td>₹{discount.orderAmount}</td>
          <td>{discount.date}</td>
          <td>{discount.status}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const AverageDiscountCard = ({ value }) => (
  <Card style={{ backgroundColor: '#f8f9fa', borderRadius: '15px' }}>
    <Card.Body className="text-center">
      <Card.Title>Average Discount Per Order</Card.Title>
      <Card.Text style={{ fontSize: '2rem', fontWeight: 'bold' }}>₹{value.toFixed(2)}</Card.Text>
    </Card.Body>
  </Card>
);

const DiscountCorrelationTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Discount %</th>
        <th>Order Completion Rate</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.discountPercent}%</td>
          <td>{(item.completionRate * 100).toFixed(0)}%</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const TopBusinessesTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business</th>
        <th>Total Discounts (₹)</th>
        <th>Discount %</th>
        <th>Orders</th>
      </tr>
    </thead>
    <tbody>
      {data.map((business, index) => (
        <tr key={index}>
          <td>{business.business}</td>
          <td>₹{business.totalDiscounts}</td>
          <td>{business.discountPercent}%</td>
          <td>{business.orders}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const DiscountTrendsTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Month</th>
        <th>Total Discounts (₹)</th>
        <th>Orders</th>
      </tr>
    </thead>
    <tbody>
      {data.map((trend, index) => (
        <tr key={index}>
          <td>{trend.month}</td>
          <td>₹{trend.totalDiscounts}</td>
          <td>{trend.orders}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default DiscountAnalytics;
