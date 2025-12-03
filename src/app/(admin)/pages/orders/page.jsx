import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Modal,
  Form,
  Row,
  Col,
  Pagination,
  InputGroup,
} from 'react-bootstrap';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';
// Simple date input components

// Dummy data for orders
const dummyOrders = [
  {
    orderId: 'MT67f8b543289f9',
    businessName: 'NA',
    originalAmount: 10.0,
    loyaltyPointsUsed: 2.0,
    finalAmount: 14.23,
    pointsEarned: 3,
    status: 'Completed',
    referrer: 'N/A',
    discountPercentage: 20.0,
  },
  {
    orderId: 'MT67f8b6927918e',
    businessName: 'NA',
    originalAmount: 5.0,
    loyaltyPointsUsed: 1.0,
    finalAmount: 10.13,
    pointsEarned: 2,
    status: 'Completed',
    referrer: 'N/A',
    discountPercentage: 20.0,
  },
  {
    orderId: 'MT67f8b738b46e7',
    businessName: 'NA',
    originalAmount: 5.0,
    loyaltyPointsUsed: 0.0,
    finalAmount: 11.16,
    pointsEarned: 0,
    status: 'Completed',
    referrer: 'N/A',
    discountPercentage: 0.0,
  },
  {
    orderId: 'MT67f8bf6d7d59a',
    businessName: 'NA',
    originalAmount: 10.0,
    loyaltyPointsUsed: 1.0,
    finalAmount: 15.25,
    pointsEarned: 2,
    status: 'Completed',
    referrer: 'N/A',
    discountPercentage: 10.0,
  },
  {
    orderId: 'M16f8btdc17b9',
    businessName: 'NA',
    originalAmount: 10.0,
    loyaltyPointsUsed: 1.0,
    finalAmount: 15.25,
    pointsEarned: 2,
    status: 'Completed',
    referrer: 'N/A',
    discountPercentage: 10.0,
  },
  {
    orderId: 'MT67f8c480705a0',
    businessName: 'NA',
    originalAmount: 10.0,
    loyaltyPointsUsed: 1.0,
    finalAmount: 15.25,
    pointsEarned: 2,
    status: 'Completed',
    referrer: 'N/A',
    discountPercentage: 10.0,
  },
  {
    orderId: 'MT67f8c5130858d',
    businessName: 'NA',
    originalAmount: 10.0,
    loyaltyPointsUsed: 1.0,
    finalAmount: 15.25,
    pointsEarned: 2,
    status: 'Completed',
    referrer: 'N/A',
    discountPercentage: 10.0,
  },
  {
    orderId: 'MT67f8c91c9ea1d',
    businessName: 'NA',
    originalAmount: 5.0,
    loyaltyPointsUsed: 0.5,
    finalAmount: 10.65,
    pointsEarned: 1,
    status: 'Completed',
    referrer: 'N/A',
    discountPercentage: 10.0,
  },
  {
    orderId: 'MT67f8c9b8add66',
    businessName: 'NA',
    originalAmount: 5.0,
    loyaltyPointsUsed: 0.5,
    finalAmount: 10.65,
    pointsEarned: 1,
    status: 'Completed',
    referrer: 'N/A',
    discountPercentage: 10.0,
  },
  {
    orderId: 'MT67f8e1962643',
    businessName: 'NA',
    originalAmount: 5.0,
    loyaltyPointsUsed: 0.5,
    finalAmount: 10.65,
    pointsEarned: 1,
    status: 'Completed',
    referrer: 'N/A',
    discountPercentage: 10.0,
  },
];

const Orders = () => {
  const [orders, setOrders] = useState(dummyOrders);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Calculate total orders and final amount
  const totalOrders = orders.length;
  const totalFinalAmount = orders.reduce((sum, order) => sum + order.finalAmount, 0).toFixed(2);

  // Filter orders by date range and search term
  const handleFilter = () => {
    let filtered = [...orders];
    if (searchTerm) {
      filtered = filtered.filter(
        (order) =>
          order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.businessName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (fromDate && toDate) {
      filtered = filtered.filter((order) => {
        // Assuming order has a date property, replace with actual date logic
        return true; // Placeholder for date filtering logic
      });
    }
    setFilteredOrders(filtered);
    setCurrentPage(1);
  };

  // Reset filter
  const handleResetFilter = () => {
    setFilteredOrders([]);
    setSearchTerm('');
    setFromDate(null);
    setToDate(null);
    setCurrentPage(1);
  };

  // Helpers
  const rows = filteredOrders.length > 0 ? filteredOrders : orders;

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = rows.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(rows.length / itemsPerPage);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <Card>
      <CardHeader className="d-flex justify-content-between flex-wrap align-items-center">
        <div>
          <CardTitle as="h4">Order List</CardTitle>
          <p className="text-muted fw-semibold mb-0">List of all orders</p>
        </div>
      </CardHeader>
      <CardBody>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h5>Total Orders: {totalOrders}</h5>
            <h5>Total Final Amount: ₹{totalFinalAmount}</h5>
          </div>
          <div className="d-flex gap-3">
            <div>
              <Form.Label>From Date</Form.Label>
              <Form.Control
                type="date"
                value={fromDate || ''}
                onChange={(e) => setFromDate(e.target.value)}
                className="form-control"
              />
            </div>
            <div>
              <Form.Label>To Date</Form.Label>
              <Form.Control
                type="date"
                value={toDate || ''}
                onChange={(e) => setToDate(e.target.value)}
                min={fromDate}
                className="form-control"
              />
            </div>
          </div>
        </div>
        <InputGroup className="mb-3">
          <Form.Control
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button variant="outline-secondary" onClick={handleFilter}>
            <IconifyIcon icon="mdi:magnify" height={20} width={20} />
          </Button>
          <Button variant="outline-danger" onClick={handleResetFilter}>
            Reset
          </Button>
        </InputGroup>
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
          <SimpleBar style={{ maxHeight: '400px' }}>
            <table className="table align-middle mb-0">
              <thead className="table-light text-capitalize">
                <tr>
                  <th>Order ID</th>
                  <th>Business Name</th>
                  <th>Original Amount</th>
                  <th>Loyalty Points Used</th>
                  <th>Final Amount</th>
                  <th>Points Earned</th>
                  <th>Status</th>
                  <th>Referrer</th>
                  <th>Discount %</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((order) => (
                  <tr key={order.orderId}>
                    <td>{order.orderId}</td>
                    <td>{order.businessName}</td>
                    <td>₹{order.originalAmount.toFixed(2)}</td>
                    <td>{order.loyaltyPointsUsed}</td>
                    <td>₹{order.finalAmount.toFixed(2)}</td>
                    <td>{order.pointsEarned}</td>
                    <td>
                      <span className={`badge ${order.status === 'Completed' ? 'bg-success' : 'bg-warning'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{order.referrer}</td>
                    <td>{order.discountPercentage}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SimpleBar>
        </div>
      </CardBody>
      {/* Pagination */}
      <div className="card-footer d-flex justify-content-center p-3">
        <Pagination>
          <Pagination.Prev onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1} />
          {[...Array(totalPages)].map((_, index) => (
            <Pagination.Item
              key={index + 1}
              active={index + 1 === currentPage}
              onClick={() => paginate(index + 1)}
            >
              {index + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages} />
        </Pagination>
      </div>
    </Card>
  );
};

Orders.propTypes = {
  orders: PropTypes.arrayOf(
    PropTypes.shape({
      orderId: PropTypes.string.isRequired,
      businessName: PropTypes.string,
      originalAmount: PropTypes.number.isRequired,
      loyaltyPointsUsed: PropTypes.number.isRequired,
      finalAmount: PropTypes.number.isRequired,
      pointsEarned: PropTypes.number.isRequired,
      status: PropTypes.string.isRequired,
      referrer: PropTypes.string,
      discountPercentage: PropTypes.number.isRequired,
    })
  ),
};

export default Orders;
