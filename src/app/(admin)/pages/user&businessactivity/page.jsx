import { useState } from 'react';
import { Card, Col, Row, Button, Table } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';

// Dummy data for users and businesses
const dummyUsers = [
  { id: 1, name: 'Mohammed Taali', mobile: '8797009826', email: 'taali@example.com', address: 'Pune', wallet: '0', creatooPoints: '0', status: 'Active', isTop: false, createdAt: '27-04-2025', image: 'https://via.placeholder.com/50', businessTransactions: [] },
  { id: 2, name: 'Keyur Patel', mobile: '9112234567', email: 'keyur@example.com', address: 'Mumbai', wallet: '0', creatooPoints: '0', status: 'Active', isTop: false, createdAt: '11-06-2025', image: 'https://via.placeholder.com/50', businessTransactions: [] },
  { id: 3, name: 'Aarav Sharma', mobile: '9876543210', email: 'aarav@example.com', address: 'Delhi', wallet: '0', creatooPoints: '0', status: 'Active', isTop: false, createdAt: '15-06-2025', image: 'https://via.placeholder.com/50', businessTransactions: [] },
  { id: 4, name: 'Priya Singh', mobile: '9876543211', email: 'priya@example.com', address: 'Bangalore', wallet: '0', creatooPoints: '0', status: 'Active', isTop: false, createdAt: '16-06-2025', image: 'https://via.placeholder.com/50', businessTransactions: [] },
  { id: 5, name: 'Rahul Verma', mobile: '9876543212', email: 'rahul@example.com', address: 'Hyderabad', wallet: '0', creatooPoints: '0', status: 'Active', isTop: false, createdAt: '17-06-2025', image: 'https://via.placeholder.com/50', businessTransactions: [] },
  { id: 6, name: 'Ananya Gupta', mobile: '9876543213', email: 'ananya@example.com', address: 'Chennai', wallet: '0', creatooPoints: '0', status: 'Active', isTop: false, createdAt: '18-06-2025', image: 'https://via.placeholder.com/50', businessTransactions: [] },
  { id: 7, name: 'Vikram Joshi', mobile: '9876543214', email: 'vikram@example.com', address: 'Kolkata', wallet: '0', creatooPoints: '0', status: 'Active', isTop: false, createdAt: '19-06-2025', image: 'https://via.placeholder.com/50', businessTransactions: [] },
  { id: 8, name: 'Sneha Reddy', mobile: '9876543215', email: 'sneha@example.com', address: 'Ahmedabad', wallet: '0', creatooPoints: '0', status: 'Active', isTop: false, createdAt: '20-06-2025', image: 'https://via.placeholder.com/50', businessTransactions: [] },
  { id: 9, name: 'Aditya Menon', mobile: '9876543216', email: 'aditya@example.com', address: 'Jaipur', wallet: '0', creatooPoints: '0', status: 'Active', isTop: false, createdAt: '21-06-2025', image: 'https://via.placeholder.com/50', businessTransactions: [] },
  { id: 10, name: 'Ishaan Kapoor', mobile: '9876543217', email: 'ishaan@example.com', address: 'Lucknow', wallet: '0', creatooPoints: '0', status: 'Active', isTop: false, createdAt: '22-06-2025', image: 'https://via.placeholder.com/50', businessTransactions: [] },
];

const dummyBusinesses = [
  { id: 1, name: 'Business A', scans: 150, address: 'Pune', status: 'Active', createdAt: '27-04-2025' },
  { id: 2, name: 'Business B', scans: 130, address: 'Mumbai', status: 'Active', createdAt: '11-06-2025' },
  { id: 3, name: 'Business C', scans: 120, address: 'Delhi', status: 'Active', createdAt: '12-06-2025' },
  { id: 4, name: 'Business D', scans: 110, address: 'Bangalore', status: 'Active', createdAt: '13-06-2025' },
  { id: 5, name: 'Business E', scans: 100, address: 'Hyderabad', status: 'Active', createdAt: '14-06-2025' },
  { id: 6, name: 'Business F', scans: 90, address: 'Chennai', status: 'Active', createdAt: '15-06-2025' },
  { id: 7, name: 'Business G', scans: 80, address: 'Kolkata', status: 'Active', createdAt: '16-06-2025' },
  { id: 8, name: 'Business H', scans: 70, address: 'Ahmedabad', status: 'Active', createdAt: '17-06-2025' },
  { id: 9, name: 'Business I', scans: 60, address: 'Jaipur', status: 'Active', createdAt: '18-06-2025' },
  { id: 10, name: 'Business J', scans: 50, address: 'Lucknow', status: 'Active', createdAt: '19-06-2025' },
];

const UserAndBusinessActivity = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [timeFilter, setTimeFilter] = useState('daily');

  // Sample data for cards
  const cardData = [
    { title: 'Customer Signups', value: '45', color: '#4682B4', type: 'customerSignups' },
    { title: 'Business Signups', value: '5', color: '#2E8B57', type: 'businessSignups' },
    { title: 'Active Customers', value: '120', color: '#FF1493', type: 'activeCustomers' },
    { title: 'Active Businesses', value: '22', color: '#8B4513', type: 'activeBusinesses' },
    { title: 'Top 10 Businesses', value: '10', color: '#160969ff', type: 'topBusinesses' },
    { title: 'New VS Returning Customers', value: '48', color: '#eca25cff', type: 'newVsReturning' },
  ];

  // Dummy data for tables
  const getTableData = (type, timeFilter) => {
    const data = {
      customerSignups: {
        daily: dummyUsers.slice(0, 5),
        weekly: dummyUsers.slice(0, 10),
        monthly: dummyUsers,
      },
      businessSignups: {
        daily: dummyBusinesses.slice(0, 5),
        weekly: dummyBusinesses.slice(0, 10),
        monthly: dummyBusinesses,
      },
      activeCustomers: dummyUsers.filter(user => user.status === 'Active'),
      activeBusinesses: dummyBusinesses.filter(business => business.status === 'Active'),
      topBusinesses: [...dummyBusinesses].sort((a, b) => b.scans - a.scans).slice(0, 10),
      newVsReturning: [
        { type: 'New Customers', count: 180 },
        { type: 'Returning Customers', count: 220 },
      ],
    };
    return data[type][timeFilter] || data[type] || data.customerSignups.daily;
  };

  // Handle card click
  const handleCardClick = (type) => {
    setActiveCard(type);
  };

  return (
    <>
      <PageTitle title="User & Business Activity" />
      {/* Summary Cards */}
      <Row className="mb-4 g-3">
        {cardData.map((card, index) => (
          <Col key={index} xs={6} sm={4} md={4} lg={2} className="d-flex">
            <Card 
              className="flex-fill shadow-sm" 
              style={{ 
                backgroundColor: card.color, 
                color: 'white', 
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                border: 'none'
              }}
              onClick={() => handleCardClick(card.type)}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Card.Body className="d-flex flex-column justify-content-center p-3">
                <Card.Title className="text-center mb-1" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  {card.title}
                </Card.Title>
                <Card.Text className="text-center mb-0" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {card.value}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {/* Table for Active Card */}
      {activeCard && (
        <Card>
          <Card.Body>
            {activeCard === 'customerSignups' || activeCard === 'businessSignups' ? (
              <Row className="mb-3">
                <Col>
                  <Button variant="outline-secondary" onClick={() => setTimeFilter('daily')}>Daily</Button>{' '}
                  <Button variant="outline-secondary" onClick={() => setTimeFilter('weekly')}>Weekly</Button>{' '}
                  <Button variant="outline-secondary" onClick={() => setTimeFilter('monthly')}>Monthly</Button>
                </Col>
              </Row>
            ) : null}
            {activeCard === 'customerSignups' && (
              <UserTable data={getTableData('customerSignups', timeFilter)} />
            )}
            {activeCard === 'businessSignups' && (
              <BusinessTable data={getTableData('businessSignups', timeFilter)} />
            )}
            {activeCard === 'activeCustomers' && (
              <UserTable data={getTableData('activeCustomers')} />
            )}
            {activeCard === 'activeBusinesses' && (
              <BusinessTable data={getTableData('activeBusinesses')} />
            )}
            {activeCard === 'topBusinesses' && (
              <BusinessTable data={getTableData('topBusinesses')} />
            )}
            {activeCard === 'newVsReturning' && (
              <NewVsReturningTable data={getTableData('newVsReturning')} />
            )}
          </Card.Body>
        </Card>
      )}
    </>
  );
};

// Reusable Table Components
const UserTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Name</th>
        <th>Mobile</th>
        <th>Email</th>
        <th>Status</th>
        <th>Created At</th>
      </tr>
    </thead>
    <tbody>
      {data.map((user) => (
        <tr key={user.id}>
          <td>{user.name}</td>
          <td>{user.mobile}</td>
          <td>{user.email}</td>
          <td>{user.status}</td>
          <td>{user.createdAt}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const BusinessTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business Name</th>
        <th>Scans</th>
        <th>Address</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {data.map((business) => (
        <tr key={business.id}>
          <td>{business.name}</td>
          <td>{business.scans}</td>
          <td>{business.address}</td>
          <td>{business.status}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const NewVsReturningTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Type</th>
        <th>Count</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.type}</td>
          <td>{item.count}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default UserAndBusinessActivity;
