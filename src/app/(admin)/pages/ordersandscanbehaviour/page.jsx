import { useState } from 'react';
import { Card, Col, Row, Button, Table } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';

// Dummy data for orders, scans, and locations
const dummyOrders = [
  { id: 1, customer: 'Mohammed Taali', date: '27-04-2025', amount: 150, status: 'Success', city: 'Pune' },
  { id: 2, customer: 'Keyur Patel', date: '28-04-2025', amount: 200, status: 'Success', city: 'Mumbai' },
  { id: 3, customer: 'Aarav Sharma', date: '29-04-2025', amount: 180, status: 'Failed', city: 'Delhi' },
  { id: 4, customer: 'Priya Singh', date: '30-04-2025', amount: 220, status: 'Success', city: 'Bangalore' },
  { id: 5, customer: 'Rahul Verma', date: '01-05-2025', amount: 190, status: 'Success', city: 'Hyderabad' },
  { id: 6, customer: 'Ananya Gupta', date: '02-05-2025', amount: 210, status: 'Failed', city: 'Chennai' },
  { id: 7, customer: 'Vikram Joshi', date: '03-05-2025', amount: 230, status: 'Success', city: 'Kolkata' },
  { id: 8, customer: 'Sneha Reddy', date: '04-05-2025', amount: 240, status: 'Success', city: 'Ahmedabad' },
  { id: 9, customer: 'Aditya Menon', date: '05-05-2025', amount: 250, status: 'Success', city: 'Jaipur' },
  { id: 10, customer: 'Ishaan Kapoor', date: '06-05-2025', amount: 260, status: 'Success', city: 'Lucknow' },
];

const dummyScans = [
  { hour: '08:00', scans: 120 },
  { hour: '09:00', scans: 180 },
  { hour: '10:00', scans: 200 },
  { hour: '11:00', scans: 250 },
  { hour: '12:00', scans: 300 },
  { hour: '13:00', scans: 280 },
  { hour: '14:00', scans: 220 },
  { hour: '15:00', scans: 190 },
  { hour: '16:00', scans: 170 },
  { hour: '17:00', scans: 150 },
];

const dummyCities = [
  { city: 'Pune', orders: 150, scans: 300 },
  { city: 'Mumbai', orders: 200, scans: 400 },
  { city: 'Delhi', orders: 180, scans: 350 },
  { city: 'Bangalore', orders: 220, scans: 450 },
  { city: 'Hyderabad', orders: 190, scans: 380 },
];

const dummyCustomers = [
  { customer: 'Mohammed Taali', orders: 5, aov: 150 },
  { customer: 'Keyur Patel', orders: 3, aov: 200 },
  { customer: 'Aarav Sharma', orders: 7, aov: 180 },
  { customer: 'Priya Singh', orders: 4, aov: 220 },
  { customer: 'Rahul Verma', orders: 6, aov: 190 },
];

const dummyDropOff = [
  { stage: 'Scan', count: 1000 },
  { stage: 'Cart', count: 800 },
  { stage: 'Payment', count: 600 },
];

const OrdersAndScanBehaviour = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [timeFilter, setTimeFilter] = useState('daily');

  const cardData = [
    { title: 'Orders', value: '1,250', color: '#4682B4', type: 'orders' },
    { title: 'Peak Scanning Hours', value: '12:00 PM', color: '#2E8B57', type: 'peakHours' },
    { title: 'Order Success vs Failed', value: '85%', color: '#FF1493', type: 'orderSuccess' },
    { title: 'Average Order Value (AOV)', value: '$195', color: '#8B4513', type: 'aov' },
    { title: 'Order Frequency per Customer', value: '3.2', color: '#160969ff', type: 'orderFrequency' },
    { title: 'Most Engaged Cities', value: 'Pune', color: '#eca25cff', type: 'engagedCities' },
    { title: 'Scan → Payment Completion Rate', value: '60%', color: '#FF6347', type: 'dropOff' },
  ];

  const getTableData = (type, timeFilter) => {
    const data = {
      orders: {
        daily: dummyOrders.slice(0, 5),
        weekly: dummyOrders.slice(0, 10),
        monthly: dummyOrders,
      },
      peakHours: dummyScans,
      orderSuccess: {
        success: dummyOrders.filter((order) => order.status === 'Success').length,
        failed: dummyOrders.filter((order) => order.status === 'Failed').length,
      },
      aov: dummyCustomers,
      orderFrequency: dummyCustomers,
      engagedCities: dummyCities,
      dropOff: dummyDropOff,
    };
    return data[type][timeFilter] || data[type] || data.orders.daily;
  };

  const handleCardClick = (type) => {
    setActiveCard(type);
  };

  return (
    <>
      <PageTitle title="Orders & Scan Behaviour" />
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
            {activeCard === 'orders' && (
              <>
                <Row className="mb-3">
                  <Col>
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('daily')}>Daily</Button>{' '}
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('weekly')}>Weekly</Button>{' '}
                    <Button variant="outline-secondary" onClick={() => setTimeFilter('monthly')}>Monthly</Button>
                  </Col>
                </Row>
                <OrdersTable data={getTableData('orders', timeFilter)} />
              </>
            )}
            {activeCard === 'peakHours' && (
              <>
                <h5 className="mb-3">Peak Scanning Hours (Heatmap)</h5>
                <PeakHoursHeatmap data={getTableData('peakHours')} />
              </>
            )}
            {activeCard === 'orderSuccess' && (
              <OrderSuccessTable data={getTableData('orderSuccess')} />
            )}
            {activeCard === 'aov' && (
              <AOVTable data={getTableData('aov')} />
            )}
            {activeCard === 'orderFrequency' && (
              <OrderFrequencyTable data={getTableData('orderFrequency')} />
            )}
            {activeCard === 'engagedCities' && (
              <EngagedCitiesTable data={getTableData('engagedCities')} />
            )}
            {activeCard === 'dropOff' && (
              <DropOffAnalysisTable data={getTableData('dropOff')} />
            )}
          </Card.Body>
        </Card>
      )}
    </>
  );
};

// Table Components
const OrdersTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>ID</th>
        <th>Customer</th>
        <th>Date</th>
        <th>Amount</th>
        <th>Status</th>
        <th>City</th>
      </tr>
    </thead>
    <tbody>
      {data.map((order) => (
        <tr key={order.id}>
          <td>{order.id}</td>
          <td>{order.customer}</td>
          <td>{order.date}</td>
          <td>${order.amount}</td>
          <td>{order.status}</td>
          <td>{order.city}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const PeakHoursHeatmap = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Hour</th>
        <th>Scans</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.hour}</td>
          <td>{item.scans}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const OrderSuccessTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Status</th>
        <th>Count</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Success</td>
        <td>{data.success}</td>
      </tr>
      <tr>
        <td>Failed</td>
        <td>{data.failed}</td>
      </tr>
    </tbody>
  </Table>
);

const AOVTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Customer</th>
        <th>Orders</th>
        <th>AOV</th>
      </tr>
    </thead>
    <tbody>
      {data.map((customer, index) => (
        <tr key={index}>
          <td>{customer.customer}</td>
          <td>{customer.orders}</td>
          <td>${customer.aov}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const OrderFrequencyTable = ({ data }) => {
  // Add frequency calculation (orders per week)
  const customersWithFrequency = data.map(customer => ({
    ...customer,
    frequency: (customer.orders / 4).toFixed(1) // Assuming 4 weeks in the data period
  }));

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Customer</th>
          <th>Total Orders</th>
          <th>Orders/Week</th>
          <th>Last Order</th>
        </tr>
      </thead>
      <tbody>
        {customersWithFrequency.map((customer, index) => (
          <tr key={index}>
            <td>{customer.customer}</td>
            <td>{customer.orders}</td>
            <td>{customer.frequency}</td>
            <td>2 days ago</td> {/* This would come from your data */}
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

const EngagedCitiesTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>City</th>
        <th>Orders</th>
        <th>Scans</th>
      </tr>
    </thead>
    <tbody>
      {data.map((city, index) => (
        <tr key={index}>
          <td>{city.city}</td>
          <td>{city.orders}</td>
          <td>{city.scans}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const DropOffAnalysisTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Stage</th>
        <th>Count</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.stage}</td>
          <td>{item.count}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default OrdersAndScanBehaviour;
