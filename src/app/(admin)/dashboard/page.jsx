import { useState, useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import RevenueChart from './components/RevenueChart';
import PageTitle from '@/components/PageTitle';
import { Card } from 'react-bootstrap';
import { fetchWithAuth } from '@/services/api';
import { useAuthContext } from '@/context/useAuthContext';

const Dashboard = () => {
  const [cardData, setCardData] = useState([
    { title: 'Business', value: '0', color: '#8B4513' },
    { title: 'Users', value: '0', color: '#4682B4' },
    { title: 'Total Orders', value: '0', color: '#2E8B57' },
    { title: "Today's Orders", value: '0', color: '#FF1493' },
  ]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthContext();

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!isAuthenticated) {
      navigate('/auth/login');
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await fetchWithAuth('/api/dashboard/data-counts');
        
        const updatedCardData = [
          { title: 'Business', value: data.businessCount?.toString() || '0', color: '#8B4513' },
          { title: 'Users', value: data.creatorCount?.toString() || '0', color: '#4682B4' },
          { title: 'Total Orders', value: data.totalOrders?.toString() || '0', color: '#2E8B57' },
          { title: "Today's Orders", value: data.todayOrders?.toString() || '0', color: '#FF1493' },
        ];
        
        setCardData(updatedCardData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        if (error.message.includes('401') || error.message.includes('token')) {
          // The fetchWithAuth will handle the redirect to login
          return;
        }
        // Handle other errors (e.g., show error message)
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate, isAuthenticated]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageTitle title="Dashboard" />
      <Row className="mb-4">
        {cardData.map((card, index) => (
          <Col md={3} key={index}>
            <Card style={{ backgroundColor: card.color, color: 'white', borderRadius: '15px' }}>
              <Card.Body>
                <Card.Title>{card.title}</Card.Title>
                <Card.Text style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                  {card.value}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <Row className="mb-4">
        <Col xs={12}>
          <Card>
            <Card.Body>
              <Card.Title>Statistics Overview</Card.Title>
              <RevenueChart data={cardData} />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default Dashboard;
