import { useState } from 'react';
import { Card, Col, Row, Button, Table } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';

// Dummy data for transactions, businesses, and customers
const dummyTransactions = [
  { id: 1, business: 'Business A', customer: 'Mohammed Taali', amount: 1500, date: '27-04-2025', status: 'Completed' },
  { id: 2, business: 'Business B', customer: 'Keyur Patel', amount: 2000, date: '28-04-2025', status: 'Completed' },
  { id: 3, business: 'Business C', customer: 'Aarav Sharma', amount: 1800, date: '29-04-2025', status: 'Refunded' },
  { id: 4, business: 'Business D', customer: 'Priya Singh', amount: 2200, date: '30-04-2025', status: 'Completed' },
  { id: 5, business: 'Business E', customer: 'Rahul Verma', amount: 1900, date: '01-05-2025', status: 'Cancelled' },
  { id: 6, business: 'Business F', customer: 'Ananya Gupta', amount: 2100, date: '02-05-2025', status: 'Completed' },
  { id: 7, business: 'Business G', customer: 'Vikram Joshi', amount: 2300, date: '03-05-2025', status: 'Completed' },
  { id: 8, business: 'Business H', customer: 'Sneha Reddy', amount: 2400, date: '04-05-2025', status: 'Completed' },
  { id: 9, business: 'Business I', customer: 'Aditya Menon', amount: 2500, date: '05-05-2025', status: 'Completed' },
  { id: 10, business: 'Business J', customer: 'Ishaan Kapoor', amount: 2600, date: '06-05-2025', status: 'Completed' },
];

const dummyBusinesses = [
  { business: 'Business A', transactions: 15, totalAmount: 22500 },
  { business: 'Business B', transactions: 12, totalAmount: 24000 },
  { business: 'Business C', transactions: 10, totalAmount: 18000 },
  { business: 'Business D', transactions: 8, totalAmount: 17600 },
  { business: 'Business E', transactions: 5, totalAmount: 9500 },
];

const dummyHighValueCustomers = [
  { customer: 'Mohammed Taali', totalSpent: 15000, transactions: 10 },
  { customer: 'Keyur Patel', totalSpent: 20000, transactions: 10 },
  { customer: 'Aarav Sharma', totalSpent: 18000, transactions: 10 },
  { customer: 'Priya Singh', totalSpent: 22000, transactions: 10 },
  { customer: 'Rahul Verma', totalSpent: 19000, transactions: 10 },
];

const dummyRefunds = [
  { month: 'April 2025', refunded: 5, cancelled: 3 },
  { month: 'May 2025', refunded: 3, cancelled: 2 },
  { month: 'June 2025', refunded: 2, cancelled: 1 },
];

const TransactionInsights = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [timeFilter, setTimeFilter] = useState('daily');

  const cardData = [
    { title: 'Total Transaction Amount', value: '₹1,50,000', color: '#4682B4', type: 'totalAmount' },
    { title: 'Average Transaction Amount', value: '₹2,200', color: '#2E8B57', type: 'averageAmount' },
    { title: 'Transaction Distribution by Business', value: '5 Businesses', color: '#FF1493', type: 'distribution' },
    { title: 'High-Value Customers (₹10K+ spenders)', value: '12 Customers', color: '#8B4513', type: 'highValue' },
    { title: 'Refund/Cancelled Order Trends', value: '10% Refund Rate', color: '#eca25cff', type: 'refundTrends' },
  ];

  const getTableData = (type, timeFilter) => {
    const data = {
      totalAmount: {
        daily: dummyTransactions.slice(0, 3),
        weekly: dummyTransactions.slice(0, 6),
        monthly: dummyTransactions,
      },
      averageAmount: dummyTransactions.reduce((acc, curr) => acc + curr.amount, 0) / dummyTransactions.length,
      distribution: dummyBusinesses,
      highValue: dummyHighValueCustomers,
      refundTrends: dummyRefunds,
    };
    return data[type][timeFilter] || data[type] || data.totalAmount.daily;
  };

  const handleCardClick = (type) => {
    setActiveCard(type);
  };

  return (
    <>
      <PageTitle title="Transaction Insights" />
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
            {activeCard === 'totalAmount' && (
              <>
                <Row className="mb-3">
                  <Col>
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('daily')}>Daily</Button>{' '}
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('weekly')}>Weekly</Button>{' '}
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('monthly')}>Monthly</Button>
                  </Col>
                </Row>
                <TotalAmountTable data={getTableData('totalAmount', timeFilter)} />
              </>
            )}
            {activeCard === 'averageAmount' && (
              <AverageAmountCard value={getTableData('averageAmount')} />
            )}
            {activeCard === 'distribution' && (
              <DistributionTable data={getTableData('distribution')} />
            )}
            {activeCard === 'highValue' && (
              <HighValueCustomersTable data={getTableData('highValue')} />
            )}
            {activeCard === 'refundTrends' && (
              <RefundTrendsTable data={getTableData('refundTrends')} />
            )}
          </Card.Body>
        </Card>
      )}
    </>
  );
};

// Table Components
const TotalAmountTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>ID</th>
        <th>Business</th>
        <th>Customer</th>
        <th>Amount (₹)</th>
        <th>Date</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {data.map((transaction) => (
        <tr key={transaction.id}>
          <td>{transaction.id}</td>
          <td>{transaction.business}</td>
          <td>{transaction.customer}</td>
          <td>₹{transaction.amount}</td>
          <td>{transaction.date}</td>
          <td>{transaction.status}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const AverageAmountCard = ({ value }) => (
  <Card style={{ backgroundColor: '#f8f9fa', borderRadius: '15px' }}>
    <Card.Body className="text-center">
      <Card.Title>Average Transaction Amount</Card.Title>
      <Card.Text style={{ fontSize: '2rem', fontWeight: 'bold' }}>₹{value.toFixed(2)}</Card.Text>
    </Card.Body>
  </Card>
);

const DistributionTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business</th>
        <th>Transactions</th>
        <th>Total Amount (₹)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((business, index) => (
        <tr key={index}>
          <td>{business.business}</td>
          <td>{business.transactions}</td>
          <td>₹{business.totalAmount}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const HighValueCustomersTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Customer</th>
        <th>Total Spent (₹)</th>
        <th>Transactions</th>
      </tr>
    </thead>
    <tbody>
      {data.map((customer, index) => (
        <tr key={index}>
          <td>{customer.customer}</td>
          <td>₹{customer.totalSpent}</td>
          <td>{customer.transactions}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const RefundTrendsTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Month</th>
        <th>Refunded</th>
        <th>Cancelled</th>
      </tr>
    </thead>
    <tbody>
      {data.map((trend, index) => (
        <tr key={index}>
          <td>{trend.month}</td>
          <td>{trend.refunded}</td>
          <td>{trend.cancelled}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default TransactionInsights;
