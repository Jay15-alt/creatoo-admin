import { useState } from 'react';
import { Card, Col, Row, Button, Table } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';

// Dummy data for points, businesses, and customers
const dummyPointsEarned = [
  { id: 1, business: 'Business A', customer: 'Mohammed Taali', pointsEarned: 150, date: '27-04-2025' },
  { id: 2, business: 'Business B', customer: 'Keyur Patel', pointsEarned: 200, date: '28-04-2025' },
  { id: 3, business: 'Business C', customer: 'Aarav Sharma', pointsEarned: 180, date: '29-04-2025' },
  { id: 4, business: 'Business D', customer: 'Priya Singh', pointsEarned: 220, date: '30-04-2025' },
  { id: 5, business: 'Business E', customer: 'Rahul Verma', pointsEarned: 190, date: '01-05-2025' },
  { id: 6, business: 'Business F', customer: 'Ananya Gupta', pointsEarned: 210, date: '02-05-2025' },
  { id: 7, business: 'Business G', customer: 'Vikram Joshi', pointsEarned: 230, date: '03-05-2025' },
  { id: 8, business: 'Business H', customer: 'Sneha Reddy', pointsEarned: 240, date: '04-05-2025' },
  { id: 9, business: 'Business I', customer: 'Aditya Menon', pointsEarned: 250, date: '05-05-2025' },
  { id: 10, business: 'Business J', customer: 'Ishaan Kapoor', pointsEarned: 260, date: '06-05-2025' },
];

const dummyPointsRedeemed = [
  { id: 1, business: 'Business A', customer: 'Mohammed Taali', pointsRedeemed: 50, date: '27-04-2025' },
  { id: 2, business: 'Business B', customer: 'Keyur Patel', pointsRedeemed: 70, date: '28-04-2025' },
  { id: 3, business: 'Business C', customer: 'Aarav Sharma', pointsRedeemed: 60, date: '29-04-2025' },
  { id: 4, business: 'Business D', customer: 'Priya Singh', pointsRedeemed: 80, date: '30-04-2025' },
  { id: 5, business: 'Business E', customer: 'Rahul Verma', pointsRedeemed: 40, date: '01-05-2025' },
];

const dummyPointsBreakdownEarned = [
  { business: 'Business A', pointsEarned: 1500, customers: 15 },
  { business: 'Business B', pointsEarned: 2000, customers: 12 },
  { business: 'Business C', pointsEarned: 1800, customers: 10 },
  { business: 'Business D', pointsEarned: 2200, customers: 8 },
  { business: 'Business E', pointsEarned: 1900, customers: 5 },
];

const dummyPointsBreakdownRedeemed = [
  { business: 'Business A', pointsRedeemed: 500, customers: 10 },
  { business: 'Business B', pointsRedeemed: 700, customers: 8 },
  { business: 'Business C', pointsRedeemed: 600, customers: 6 },
  { business: 'Business D', pointsRedeemed: 800, customers: 4 },
  { business: 'Business E', pointsRedeemed: 400, customers: 2 },
];

const dummyTopCustomersEarned = [
  { customer: 'Mohammed Taali', pointsEarned: 1500, transactions: 15 },
  { customer: 'Keyur Patel', pointsEarned: 1200, transactions: 12 },
  { customer: 'Aarav Sharma', pointsEarned: 1000, transactions: 10 },
  { customer: 'Priya Singh', pointsEarned: 800, transactions: 8 },
  { customer: 'Rahul Verma', pointsEarned: 600, transactions: 6 },
];

const dummyTopCustomersRedeemed = [
  { customer: 'Mohammed Taali', pointsRedeemed: 500, transactions: 10 },
  { customer: 'Keyur Patel', pointsRedeemed: 400, transactions: 8 },
  { customer: 'Aarav Sharma', pointsRedeemed: 300, transactions: 6 },
  { customer: 'Priya Singh', pointsRedeemed: 200, transactions: 4 },
  { customer: 'Rahul Verma', pointsRedeemed: 100, transactions: 2 },
];

const dummyUnredeemedPoints = [
  { totalPending: 5000, customers: 50 },
];

const CreatooPointsInsights = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [timeFilter, setTimeFilter] = useState('daily');

  const cardData = [
    { title: 'Total Points Earned', value: '12,500', color: '#4682B4', type: 'totalPointsEarned' },
    { title: 'Total Points Redeemed', value: '3,500', color: '#2E8B57', type: 'totalPointsRedeemed' },
    { title: 'Points Redemption Rate', value: '28%', color: '#FF1493', type: 'redemptionRate' },
    { title: 'Breakdown: Points Earned per Business', value: '5 Businesses', color: '#8B4513', type: 'pointsEarnedBreakdown' },
    { title: 'Breakdown: Points Redeemed per Business', value: '5 Businesses', color: '#160969ff', type: 'pointsRedeemedBreakdown' },
    { title: 'Top Customers by Points Earned', value: '5 Customers', color: '#eca25cff', type: 'topCustomersEarned' },
    { title: 'Top Customers by Points Redeemed', value: '5 Customers', color: '#FF6347', type: 'topCustomersRedeemed' },
    { title: 'Unredeemed Points Liability', value: '₹5,000', color: '#9370DB', type: 'unredeemedPoints' },
  ];

  const getTableData = (type, timeFilter) => {
    const data = {
      totalPointsEarned: {
        daily: dummyPointsEarned.slice(0, 3),
        weekly: dummyPointsEarned.slice(0, 6),
        monthly: dummyPointsEarned,
      },
      totalPointsRedeemed: dummyPointsRedeemed,
      redemptionRate: { earned: 12500, redeemed: 3500, rate: 28 },
      pointsEarnedBreakdown: dummyPointsBreakdownEarned,
      pointsRedeemedBreakdown: dummyPointsBreakdownRedeemed,
      topCustomersEarned: dummyTopCustomersEarned,
      topCustomersRedeemed: dummyTopCustomersRedeemed,
      unredeemedPoints: dummyUnredeemedPoints,
    };
    return data[type][timeFilter] || data[type] || data.totalPointsEarned.daily;
  };

  const handleCardClick = (type) => {
    setActiveCard(type);
  };

  return (
    <>
      <PageTitle title="Creatoo Points Insights" />
      <Row className="mb-4 g-2">
        {cardData.map((card, index) => (
          <Col key={index} xs={6} sm={4} md={3} lg={3} xl={2} className="d-flex">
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
            {activeCard === 'totalPointsEarned' && (
              <>
                <Row className="mb-3">
                  <Col>
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('daily')}>Daily</Button>{' '}
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('weekly')}>Weekly</Button>{' '}
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('monthly')}>Monthly</Button>
                  </Col>
                </Row>
                <TotalPointsEarnedTable data={getTableData('totalPointsEarned', timeFilter)} />
              </>
            )}
            {activeCard === 'totalPointsRedeemed' && (
              <TotalPointsRedeemedTable data={getTableData('totalPointsRedeemed')} />
            )}
            {activeCard === 'redemptionRate' && (
              <RedemptionRateCard data={getTableData('redemptionRate')} />
            )}
            {activeCard === 'pointsEarnedBreakdown' && (
              <PointsEarnedBreakdownTable data={getTableData('pointsEarnedBreakdown')} />
            )}
            {activeCard === 'pointsRedeemedBreakdown' && (
              <PointsRedeemedBreakdownTable data={getTableData('pointsRedeemedBreakdown')} />
            )}
            {activeCard === 'topCustomersEarned' && (
              <TopCustomersEarnedTable data={getTableData('topCustomersEarned')} />
            )}
            {activeCard === 'topCustomersRedeemed' && (
              <TopCustomersRedeemedTable data={getTableData('topCustomersRedeemed')} />
            )}
            {activeCard === 'unredeemedPoints' && (
              <UnredeemedPointsCard data={getTableData('unredeemedPoints')} />
            )}
          </Card.Body>
        </Card>
      )}
    </>
  );
};

// Table Components
const TotalPointsEarnedTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>ID</th>
        <th>Business</th>
        <th>Customer</th>
        <th>Points Earned</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item) => (
        <tr key={item.id}>
          <td>{item.id}</td>
          <td>{item.business}</td>
          <td>{item.customer}</td>
          <td>{item.pointsEarned}</td>
          <td>{item.date}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const TotalPointsRedeemedTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>ID</th>
        <th>Business</th>
        <th>Customer</th>
        <th>Points Redeemed</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item) => (
        <tr key={item.id}>
          <td>{item.id}</td>
          <td>{item.business}</td>
          <td>{item.customer}</td>
          <td>{item.pointsRedeemed}</td>
          <td>{item.date}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const RedemptionRateCard = ({ data }) => (
  <Card style={{ backgroundColor: '#f8f9fa', borderRadius: '15px' }}>
    <Card.Body className="text-center">
      <Card.Title>Points Redemption Rate</Card.Title>
      <Card.Text style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
        {data.rate}% (Redeemed: {data.redeemed} / Earned: {data.earned})
      </Card.Text>
    </Card.Body>
  </Card>
);

const PointsEarnedBreakdownTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business</th>
        <th>Points Earned</th>
        <th>Customers</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.business}</td>
          <td>{item.pointsEarned}</td>
          <td>{item.customers}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const PointsRedeemedBreakdownTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business</th>
        <th>Points Redeemed</th>
        <th>Customers</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.business}</td>
          <td>{item.pointsRedeemed}</td>
          <td>{item.customers}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const TopCustomersEarnedTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Customer</th>
        <th>Points Earned</th>
        <th>Transactions</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.customer}</td>
          <td>{item.pointsEarned}</td>
          <td>{item.transactions}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const TopCustomersRedeemedTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Customer</th>
        <th>Points Redeemed</th>
        <th>Transactions</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.customer}</td>
          <td>{item.pointsRedeemed}</td>
          <td>{item.transactions}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const UnredeemedPointsCard = ({ data }) => (
  <Card style={{ backgroundColor: '#f8f9fa', borderRadius: '15px' }}>
    <Card.Body className="text-center">
      <Card.Title>Unredeemed Points Liability</Card.Title>
      <Card.Text style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
        ₹{data[0].totalPending} (Customers: {data[0].customers})
      </Card.Text>
    </Card.Body>
  </Card>
);

export default CreatooPointsInsights;
