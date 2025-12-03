import { useState } from 'react';
import { Card, Col, Row, Table } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';

// Dummy data for deep insights
const dummyDiscountRedemption = [
  { discountPercent: 10, pointsRedeemed: 5000, orders: 500 },
  { discountPercent: 15, pointsRedeemed: 7500, orders: 500 },
  { discountPercent: 20, pointsRedeemed: 10000, orders: 500 },
  { discountPercent: 25, pointsRedeemed: 12500, orders: 500 },
  { discountPercent: 30, pointsRedeemed: 15000, orders: 500 },
];

const dummyRepeatBehaviour = [
  { business: 'Business A', repeatCustomers: 150, totalCustomers: 200, repeatRate: 75 },
  { business: 'Business B', repeatCustomers: 120, totalCustomers: 180, repeatRate: 67 },
  { business: 'Business C', repeatCustomers: 100, totalCustomers: 150, repeatRate: 67 },
  { business: 'Business D', repeatCustomers: 80, totalCustomers: 120, repeatRate: 67 },
  { business: 'Business E', repeatCustomers: 50, totalCustomers: 80, repeatRate: 63 },
];

const dummyCustomerRevenueVsDiscount = [
  { customer: 'Mohammed Taali', revenue: 15000, discountCost: 1500, netValue: 13500 },
  { customer: 'Keyur Patel', revenue: 12000, discountCost: 1200, netValue: 10800 },
  { customer: 'Aarav Sharma', revenue: 10000, discountCost: 1000, netValue: 9000 },
  { customer: 'Priya Singh', revenue: 8000, discountCost: 800, netValue: 7200 },
  { customer: 'Rahul Verma', revenue: 6000, discountCost: 600, netValue: 5400 },
];

const dummyDiscountAOVImpact = [
  { discountPercent: 0, aov: 1200 },
  { discountPercent: 10, aov: 1300 },
  { discountPercent: 20, aov: 1400 },
  { discountPercent: 30, aov: 1350 },
  { discountPercent: 40, aov: 1300 },
];

const dummyPointsOrderCorrelation = [
  { pointsEarned: 1000, orderFrequency: 5 },
  { pointsEarned: 2000, orderFrequency: 8 },
  { pointsEarned: 3000, orderFrequency: 10 },
  { pointsEarned: 4000, orderFrequency: 12 },
  { pointsEarned: 5000, orderFrequency: 15 },
];

const HighValueDeepInsights = () => {
  const [activeCard, setActiveCard] = useState(null);

  const cardData = [
    { title: 'Discounts vs Points Redemption', value: '15% Discount', color: '#4682B4', type: 'discountRedemption' },
    { title: 'Businesses Driving Repeat Behaviour', value: 'Business A', color: '#2E8B57', type: 'repeatBehaviour' },
    { title: 'Customer Revenue vs Discount Cost', value: '₹13,500', color: '#FF1493', type: 'customerRevenue' },
    { title: 'Discount Impact on AOV', value: '₹1,350', color: '#8B4513', type: 'discountAOV' },
    { title: 'Points vs Order Frequency', value: '15 Orders', color: '#eca25cff', type: 'pointsOrder' },
  ];

  const getTableData = (type) => {
    const data = {
      discountRedemption: dummyDiscountRedemption,
      repeatBehaviour: dummyRepeatBehaviour,
      customerRevenue: dummyCustomerRevenueVsDiscount,
      discountAOV: dummyDiscountAOVImpact,
      pointsOrder: dummyPointsOrderCorrelation,
    };
    return data[type];
  };

  const handleCardClick = (type) => {
    setActiveCard(type);
  };

  return (
    <>
      <PageTitle title="High-Value Deep Insights" />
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
            {activeCard === 'discountRedemption' && (
              <DiscountRedemptionTable data={getTableData('discountRedemption')} />
            )}
            {activeCard === 'repeatBehaviour' && (
              <RepeatBehaviourTable data={getTableData('repeatBehaviour')} />
            )}
            {activeCard === 'customerRevenue' && (
              <CustomerRevenueTable data={getTableData('customerRevenue')} />
            )}
            {activeCard === 'discountAOV' && (
              <DiscountAOVTable data={getTableData('discountAOV')} />
            )}
            {activeCard === 'pointsOrder' && (
              <PointsOrderTable data={getTableData('pointsOrder')} />
            )}
          </Card.Body>
        </Card>
      )}
    </>
  );
};

// Table Components
const PaginatedTable = ({ data, columns, itemsPerPage = 5 }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      <Table striped bordered hover>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index}>{column.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((item, index) => (
            <tr key={index}>
              {columns.map((column, colIndex) => (
                <td key={colIndex}>
                  {column.accessor(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-3">
          <nav>
            <ul className="pagination">
              <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                <button 
                  className="page-link" 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                >
                  Previous
                </button>
              </li>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                  <button 
                    className="page-link" 
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                </li>
              ))}
              <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                <button 
                  className="page-link" 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
};

const DiscountRedemptionTable = ({ data }) => (
  <PaginatedTable 
    data={data}
    columns={[
      { header: 'Discount %', accessor: item => `${item.discountPercent}%` },
      { header: 'Points Redeemed', accessor: item => item.pointsRedeemed },
      { header: 'Orders', accessor: item => item.orders }
    ]}
  />
);

const RepeatBehaviourTable = ({ data }) => (
  <PaginatedTable 
    data={data}
    columns={[
      { header: 'Business', accessor: item => item.business },
      { header: 'Repeat Customers', accessor: item => item.repeatCustomers },
      { header: 'Total Customers', accessor: item => item.totalCustomers },
      { header: 'Repeat Rate (%)', accessor: item => `${item.repeatRate}%` }
    ]}
  />
);

const CustomerRevenueTable = ({ data }) => (
  <PaginatedTable 
    data={data}
    columns={[
      { header: 'Customer', accessor: item => item.customer },
      { header: 'Revenue (₹)', accessor: item => `₹${item.revenue}` },
      { header: 'Discount Cost (₹)', accessor: item => `₹${item.discountCost}` },
      { header: 'Net Value (₹)', accessor: item => `₹${item.netValue}` }
    ]}
  />
);

const DiscountAOVTable = ({ data }) => (
  <PaginatedTable 
    data={data}
    columns={[
      { header: 'Discount %', accessor: item => `${item.discountPercent}%` },
      { header: 'AOV (₹)', accessor: item => `₹${item.aov}` }
    ]}
  />
);

const PointsOrderTable = ({ data }) => (
  <PaginatedTable 
    data={data}
    columns={[
      { header: 'Points Earned', accessor: item => item.pointsEarned },
      { header: 'Order Frequency', accessor: item => item.orderFrequency }
    ]}
  />
);

export default HighValueDeepInsights;
