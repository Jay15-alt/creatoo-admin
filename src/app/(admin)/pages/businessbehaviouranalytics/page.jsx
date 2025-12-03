import { useState } from 'react';
import { Card, Col, Row, Table } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';

// Dummy data for business behaviour analytics
const dummyBusinessData = [
  { id: 1, business: 'Business A', orderVolume: 150, revenue: 150000, pointsIssued: 15000, pointsRedeemed: 5000, discountCost: 15000, scans: 300, completedPayments: 250 },
  { id: 2, business: 'Business B', orderVolume: 120, revenue: 120000, pointsIssued: 12000, pointsRedeemed: 4000, discountCost: 12000, scans: 250, completedPayments: 200 },
  { id: 3, business: 'Business C', orderVolume: 100, revenue: 100000, pointsIssued: 10000, pointsRedeemed: 3000, discountCost: 10000, scans: 200, completedPayments: 150 },
  { id: 4, business: 'Business D', orderVolume: 80, revenue: 80000, pointsIssued: 8000, pointsRedeemed: 2000, discountCost: 8000, scans: 150, completedPayments: 100 },
  { id: 5, business: 'Business E', orderVolume: 50, revenue: 50000, pointsIssued: 5000, pointsRedeemed: 1000, discountCost: 5000, scans: 100, completedPayments: 50 },
];

const BusinessBehaviourAnalytics = () => {
  const [activeCard, setActiveCard] = useState(null);

  const cardData = [
    { title: 'Business-wise Order Volume', value: '600 Orders', color: '#4682B4', type: 'orderVolume' },
    { title: 'Business-wise Revenue Generated', value: '₹5,00,000', color: '#2E8B57', type: 'revenueGenerated' },
    { title: 'Business-wise Points Issued', value: '50,000 Points', color: '#FF1493', type: 'pointsIssued' },
    { title: 'Business-wise Points Redeemed', value: '15,000 Points', color: '#8B4513', type: 'pointsRedeemed' },
    { title: 'Discount Cost Per Business', value: '₹50,000', color: '#160969ff', type: 'discountCost' },
    { title: 'Conversion Rate: Scans → Completed Payments', value: '70%', color: '#eca25cff', type: 'conversionRate' },
  ];

  const getTableData = (type) => {
    const data = {
      orderVolume: dummyBusinessData.map(business => ({ business: business.business, orderVolume: business.orderVolume })),
      revenueGenerated: dummyBusinessData.map(business => ({ business: business.business, revenue: business.revenue })),
      pointsIssued: dummyBusinessData.map(business => ({ business: business.business, pointsIssued: business.pointsIssued })),
      pointsRedeemed: dummyBusinessData.map(business => ({ business: business.business, pointsRedeemed: business.pointsRedeemed })),
      discountCost: dummyBusinessData.map(business => ({ business: business.business, discountCost: business.discountCost })),
      conversionRate: dummyBusinessData.map(business => ({
        business: business.business,
        scans: business.scans,
        completedPayments: business.completedPayments,
        conversionRate: ((business.completedPayments / business.scans) * 100).toFixed(2) + '%'
      })),
    };
    return data[type];
  };

  const handleCardClick = (type) => {
    setActiveCard(type);
  };

  return (
    <>
      <PageTitle title="Business Behaviour Analytics" />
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
                <Card.Text className="text-center mb-0" style={{ fontSize: '1rem', fontWeight: 'bold' }}>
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
            {activeCard === 'orderVolume' && (
              <OrderVolumeTable data={getTableData('orderVolume')} />
            )}
            {activeCard === 'revenueGenerated' && (
              <RevenueGeneratedTable data={getTableData('revenueGenerated')} />
            )}
            {activeCard === 'pointsIssued' && (
              <PointsIssuedTable data={getTableData('pointsIssued')} />
            )}
            {activeCard === 'pointsRedeemed' && (
              <PointsRedeemedTable data={getTableData('pointsRedeemed')} />
            )}
            {activeCard === 'discountCost' && (
              <DiscountCostTable data={getTableData('discountCost')} />
            )}
            {activeCard === 'conversionRate' && (
              <ConversionRateTable data={getTableData('conversionRate')} />
            )}
          </Card.Body>
        </Card>
      )}
    </>
  );
};

// Table Components
const OrderVolumeTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business</th>
        <th>Order Volume</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.business}</td>
          <td>{item.orderVolume}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const RevenueGeneratedTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business</th>
        <th>Revenue Generated (₹)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.business}</td>
          <td>₹{item.revenue}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const PointsIssuedTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business</th>
        <th>Points Issued</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.business}</td>
          <td>{item.pointsIssued}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const PointsRedeemedTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business</th>
        <th>Points Redeemed</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.business}</td>
          <td>{item.pointsRedeemed}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const DiscountCostTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business</th>
        <th>Discount Cost (₹)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.business}</td>
          <td>₹{item.discountCost}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

const ConversionRateTable = ({ data }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Business</th>
        <th>Scans</th>
        <th>Completed Payments</th>
        <th>Conversion Rate</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          <td>{item.business}</td>
          <td>{item.scans}</td>
          <td>{item.completedPayments}</td>
          <td>{item.conversionRate}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default BusinessBehaviourAnalytics;
