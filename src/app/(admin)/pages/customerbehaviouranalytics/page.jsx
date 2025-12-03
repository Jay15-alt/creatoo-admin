import { useState } from 'react';
import { Card, Col, Row, Table } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';

// Dummy data for customer behaviour, segments, and points usage
const dummyCustomers = [
  { id: 1, name: 'Mohammed Taali', totalSpent: 15000, totalDiscounts: 1500, pointsEarned: 1500, pointsRedeemed: 500, visits: 15, lastVisit: '27-04-2025' },
  { id: 2, name: 'Keyur Patel', totalSpent: 12000, totalDiscounts: 1200, pointsEarned: 1200, pointsRedeemed: 400, visits: 12, lastVisit: '28-04-2025' },
  { id: 3, name: 'Aarav Sharma', totalSpent: 10000, totalDiscounts: 1000, pointsEarned: 1000, pointsRedeemed: 300, visits: 10, lastVisit: '29-04-2025' },
  { id: 4, name: 'Priya Singh', totalSpent: 8000, totalDiscounts: 800, pointsEarned: 800, pointsRedeemed: 200, visits: 8, lastVisit: '30-04-2025' },
  { id: 5, name: 'Rahul Verma', totalSpent: 6000, totalDiscounts: 600, pointsEarned: 600, pointsRedeemed: 100, visits: 6, lastVisit: '01-05-2025' },
  { id: 6, name: 'Ananya Gupta', totalSpent: 4000, totalDiscounts: 400, pointsEarned: 400, pointsRedeemed: 50, visits: 4, lastVisit: '02-05-2025' },
  { id: 7, name: 'Vikram Joshi', totalSpent: 3000, totalDiscounts: 300, pointsEarned: 300, pointsRedeemed: 20, visits: 3, lastVisit: '03-05-2025' },
  { id: 8, name: 'Sneha Reddy', totalSpent: 2000, totalDiscounts: 200, pointsEarned: 200, pointsRedeemed: 10, visits: 2, lastVisit: '04-05-2025' },
];

const dummySpendSegments = [
  { segment: 'Low spenders', count: 3, avgSpent: 3000 },
  { segment: 'Medium spenders', count: 3, avgSpent: 9000 },
  { segment: 'High spenders', count: 2, avgSpent: 13500 },
];

const dummyPointsSegments = [
  { segment: 'Earners', count: 8 },
  { segment: 'Redeemers', count: 6 },
  { segment: 'Non-redeemers', count: 2 },
];

const dummyRepeatVisitInterval = [
  { customer: 'Mohammed Taali', interval: 2 },
  { customer: 'Keyur Patel', interval: 3 },
  { customer: 'Aarav Sharma', interval: 4 },
  { customer: 'Priya Singh', interval: 5 },
  { customer: 'Rahul Verma', interval: 7 },
];

const CustomerBehaviourAnalytics = () => {
  const [activeCard, setActiveCard] = useState(null);

  const cardData = [
    { title: 'Customer Lifetime Value', value: '₹12,500', color: '#4682B4', type: 'lifetimeValue' },
    { title: 'Customer Segments by Spend', value: '3 Segments', color: '#2E8B57', type: 'spendSegments' },
    { title: 'Customer Segments by Points Usage', value: '3 Segments', color: '#FF1493', type: 'pointsSegments' },
    { title: 'Repeat Visit Interval', value: '4 Days', color: '#8B4513', type: 'repeatVisit' },
  ];

  const getTableData = (type) => {
    const data = {
      lifetimeValue: dummyCustomers.map(customer => ({
        ...customer,
        lifetimeValue: customer.totalSpent - customer.totalDiscounts + (customer.pointsEarned * 0.1),
      })),
      spendSegments: dummySpendSegments,
      pointsSegments: dummyPointsSegments,
      repeatVisit: dummyRepeatVisitInterval,
    };
    return data[type];
  };

  const handleCardClick = (type) => {
    setActiveCard(type);
  };

  return (
    <>
      <PageTitle title="Customer Behaviour Analytics" />
      <Row className="mb-4 g-2">
        {cardData.map((card, index) => (
          <Col key={index} xs={6} sm={4} md={3} lg={3} xl={3} className="d-flex">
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
                <Card.Title className="text-center mb-0" style={{ fontSize: '0.8rem', fontWeight: 600, lineHeight: '1.1' }}>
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
            {activeCard === 'lifetimeValue' && (
              <LifetimeValueTable data={getTableData('lifetimeValue')} />
            )}
            {activeCard === 'spendSegments' && (
              <SpendSegmentsTable data={getTableData('spendSegments')} />
            )}
            {activeCard === 'pointsSegments' && (
              <PointsSegmentsTable data={getTableData('pointsSegments')} />
            )}
            {activeCard === 'repeatVisit' && (
              <RepeatVisitTable data={getTableData('repeatVisit')} />
            )}
          </Card.Body>
        </Card>
      )}
    </>
  );
};

// Table Components
const LifetimeValueTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>ID</th>
        <th>Customer</th>
        <th>Total Spent (₹)</th>
        <th>Total Discounts (₹)</th>
        <th>Points Earned</th>
        <th>Lifetime Value (₹)</th>
        <th>Visits</th>
        <th>Last Visit</th>
      </tr>
    </thead>
    <tbody>
      {data.map((customer) => (
        <tr key={customer.id}>
          <td>{customer.id}</td>
          <td>{customer.name}</td>
          <td>₹{customer.totalSpent}</td>
          <td>₹{customer.totalDiscounts}</td>
          <td>{customer.pointsEarned}</td>
          <td>₹{customer.lifetimeValue.toFixed(2)}</td>
          <td>{customer.visits}</td>
          <td>{customer.lastVisit}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const SpendSegmentsTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Segment</th>
        <th>Count</th>
        <th>Avg. Spent (₹)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((segment, index) => (
        <tr key={index}>
          <td>{segment.segment}</td>
          <td>{segment.count}</td>
          <td>₹{segment.avgSpent}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const PointsSegmentsTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Segment</th>
        <th>Count</th>
      </tr>
    </thead>
    <tbody>
      {data.map((segment, index) => (
        <tr key={index}>
          <td>{segment.segment}</td>
          <td>{segment.count}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const RepeatVisitTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Customer</th>
        <th>Avg. Repeat Visit Interval (Days)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((customer, index) => (
        <tr key={index}>
          <td>{customer.customer}</td>
          <td>{customer.interval}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default CustomerBehaviourAnalytics;
