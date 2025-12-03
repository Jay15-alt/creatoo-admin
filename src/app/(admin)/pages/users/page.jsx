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
  OverlayTrigger,
  Tooltip,
  Pagination,
} from 'react-bootstrap';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';
import clsx from 'clsx';

// Dummy data for users with 10-digit phone numbers
const dummyUsers = [
  {
    id: 1,
    name: 'Mohammed Taali',
    mobile: '8797009826',
    email: 'taali@example.com',
    address: 'Pune',
    wallet: '0',
    creatooPoints: '0',
    status: 'Active',
    isTop: false,
    createdAt: '27-04-2025',
    image: 'https://via.placeholder.com/50',
    businessTransactions: [],
  },
  {
    id: 2,
    name: 'Keyur Patel',
    mobile: '9112234567',
    email: 'keyur@example.com',
    address: 'Mumbai',
    wallet: '0',
    creatooPoints: '0',
    status: 'Active',
    isTop: false,
    createdAt: '11-06-2025',
    image: 'https://via.placeholder.com/50',
    businessTransactions: [],
  },
  {
    id: 3,
    name: 'Yugandhar Reddy',
    mobile: '8767654321',
    email: 'yugandhar@example.com',
    address: 'Hyderabad',
    wallet: '0',
    creatooPoints: '0',
    status: 'Active',
    isTop: false,
    createdAt: '28-04-2025',
    image: 'https://via.placeholder.com/50',
    businessTransactions: [],
  },
  {
    id: 4,
    name: 'Trupti Desai',
    mobile: '8208198765',
    email: 'trupti@example.com',
    address: 'Delhi',
    wallet: '0',
    creatooPoints: '0',
    status: 'Active',
    isTop: false,
    createdAt: '10-05-2025',
    image: 'https://via.placeholder.com/50',
    businessTransactions: [],
  },
  {
    id: 5,
    name: 'Ronan Desouza',
    mobile: '8870123456',
    email: 'ronan@example.com',
    address: 'Goa',
    wallet: '0',
    creatooPoints: '0',
    status: 'Active',
    isTop: false,
    createdAt: '20-02-2025',
    image: 'https://via.placeholder.com/50',
    businessTransactions: [],
  },
  {
    id: 6,
    name: 'Aman Jain',
    mobile: '7222298765',
    email: 'aman@example.com',
    address: 'Bangalore',
    wallet: '0',
    creatooPoints: '0',
    status: 'Active',
    isTop: false,
    createdAt: '10-04-2025',
    image: 'https://via.placeholder.com/50',
    businessTransactions: [],
  },
  {
    id: 7,
    name: 'Sachin Tendulkar',
    mobile: '8263098765',
    email: 'sachin@example.com',
    address: 'Mumbai',
    wallet: '0',
    creatooPoints: '0',
    status: 'Active',
    isTop: false,
    createdAt: '16-04-2025',
    image: 'https://via.placeholder.com/50',
    businessTransactions: [],
  },
];

const Users = () => {
  const [users, setUsers] = useState(dummyUsers);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showUpsertModal, setShowUpsertModal] = useState(false);
  const [upsertMode, setUpsertMode] = useState('create');
  const [formUser, setFormUser] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter users by search term and status
  const handleFilter = () => {
    let filtered = [...users];
    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.mobile.includes(searchTerm) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (statusFilter !== 'All') {
      filtered = filtered.filter((user) => user.status === statusFilter);
    }
    setFilteredUsers(filtered);
    setShowFilterModal(false);
    setCurrentPage(1);
  };

  // Reset filter
  const handleResetFilter = () => {
    setFilteredUsers([]);
    setSearchTerm('');
    setStatusFilter('All');
    setCurrentPage(1);
  };

  // Helpers
  const rows = filteredUsers.length > 0 ? filteredUsers : users;

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = rows.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(rows.length / itemsPerPage);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // CRUD handlers
  const handleAddNew = () => {
    setUpsertMode('create');
    setFormUser({
      id: 0,
      name: '',
      mobile: '',
      email: '',
      address: '',
      wallet: '0',
      creatooPoints: '0',
      status: 'Active',
      isTop: false,
      createdAt: new Date().toLocaleDateString('en-GB'),
      image: 'https://via.placeholder.com/50',
      businessTransactions: [],
    });
    setShowUpsertModal(true);
  };

  const handleView = (user) => {
    setViewUser(user);
    setShowViewModal(true);
  };

  const handleEdit = (user) => {
    setUpsertMode('edit');
    setFormUser({ ...user });
    setShowUpsertModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  const handleUpsertSave = () => {
    if (!formUser) return;
    if (!formUser.name || !formUser.mobile || formUser.mobile.length !== 10) {
      alert('Mobile number must be 10 digits.');
      return;
    }
    if (upsertMode === 'create') {
      const newUser = { ...formUser, id: users.length + 1 };
      setUsers((prev) => [newUser, ...prev]);
    } else {
      setUsers((prev) => prev.map((u) => (u.id === formUser.id ? formUser : u)));
    }
    setShowUpsertModal(false);
  };

  return (
    <Card>
      <CardHeader className="d-flex justify-content-between flex-wrap align-items-center">
        <div>
          <CardTitle as="h4">Users</CardTitle>
          <p className="text-muted fw-semibold mb-0">List of all Users</p>
        </div>
        <div>
          <Button variant="primary" className="me-2" onClick={handleAddNew}>
            <IconifyIcon height={20} width={20} icon="mdi:plus" className="pe-1 lh-1" />
            Add User
          </Button>
          <Button variant="outline-secondary" className="me-2" onClick={() => setShowFilterModal(true)}>
            <IconifyIcon height={20} width={20} icon="mdi:filter-outline" className="pe-1 lh-1" />
            Filter
          </Button>
        </div>
      </CardHeader>
      <CardBody className="p-0">
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
          <SimpleBar style={{ maxHeight: '400px' }}>
            <table className="table align-middle mb-0">
              <thead className="table-light text-capitalize">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Top</th>
                  <th>Created At</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <img
                        src={user.image}
                        alt={user.name}
                        style={{ width: '30px', height: '30px', borderRadius: '50%' }}
                      />
                    </td>
                    <td>
                      <OverlayTrigger
                        placement="top"
                        overlay={<Tooltip id={`tooltip-name-${user.id}`}>{user.name}</Tooltip>}
                      >
                        <span style={{ cursor: 'pointer', display: 'inline-block', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {user.name}
                        </span>
                      </OverlayTrigger>
                    </td>
                    <td>{user.mobile}</td>
                    <td>
                      <OverlayTrigger
                        placement="top"
                        overlay={<Tooltip id={`tooltip-email-${user.id}`}>{user.email}</Tooltip>}
                      >
                        <span style={{ cursor: 'pointer', display: 'inline-block', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {user.email}
                        </span>
                      </OverlayTrigger>
                    </td>
                    <td>
                      <span
                        className={clsx(
                          'badge',
                          user.status === 'Inactive'
                            ? 'bg-danger text-white'
                            : 'bg-success text-white'
                        )}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <Form.Check
                        type="checkbox"
                        checked={user.isTop}
                        onChange={() => {
                          setUsers((prev) =>
                            prev.map((u) =>
                              u.id === user.id ? { ...u, isTop: !u.isTop } : u
                            )
                          );
                        }}
                      />
                    </td>
                    <td>{user.createdAt}</td>
                    <td className="text-center">
                      <div className="d-flex gap-2 justify-content-center">
                        <Button size="sm" variant="outline-info" onClick={() => handleView(user)}>
                          <IconifyIcon icon="mdi:eye-outline" height={18} width={18} />
                        </Button>
                        <Button size="sm" variant="outline-primary" onClick={() => handleEdit(user)}>
                          <IconifyIcon icon="mdi:pencil-outline" height={18} width={18} />
                        </Button>
                        <Button size="sm" variant="outline-danger" onClick={() => handleDelete(user.id)}>
                          <IconifyIcon icon="mdi:trash-can-outline" height={18} width={18} />
                        </Button>
                      </div>
                    </td>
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
          <Pagination.Prev
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
          />
          {[...Array(totalPages)].map((_, index) => (
            <Pagination.Item
              key={index + 1}
              active={index + 1 === currentPage}
              onClick={() => paginate(index + 1)}
            >
              {index + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
          />
        </Pagination>
      </div>
      {/* Filter Modal */}
      <Modal show={showFilterModal} onHide={() => setShowFilterModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Filter Users</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Search</Form.Label>
              <Form.Control
                type="text"
                placeholder="Search by name, mobile, or email"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={handleResetFilter}>
            Reset
          </Button>
          <Button variant="primary" onClick={handleFilter}>
            Apply
          </Button>
        </Modal.Footer>
      </Modal>
      {/* Create/Edit Modal */}
      <Modal
        show={showUpsertModal}
        onHide={() => setShowUpsertModal(false)}
        centered
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>{upsertMode === 'create' ? 'Add User' : 'Edit User'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={formUser?.name ?? ''}
                    onChange={(e) => setFormUser((prev) => (prev ? { ...prev, name: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Mobile (10 digits)</Form.Label>
                  <Form.Control
                    type="text"
                    value={formUser?.mobile ?? ''}
                    onChange={(e) => setFormUser((prev) => (prev ? { ...prev, mobile: e.target.value } : prev))}
                    maxLength={10}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="text"
                    value={formUser?.email ?? ''}
                    onChange={(e) => setFormUser((prev) => (prev ? { ...prev, email: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    type="text"
                    value={formUser?.address ?? ''}
                    onChange={(e) => setFormUser((prev) => (prev ? { ...prev, address: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Wallet</Form.Label>
                  <Form.Control
                    type="text"
                    value={formUser?.wallet ?? ''}
                    onChange={(e) => setFormUser((prev) => (prev ? { ...prev, wallet: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Creatoo Points</Form.Label>
                  <Form.Control
                    type="text"
                    value={formUser?.creatooPoints ?? ''}
                    onChange={(e) => setFormUser((prev) => (prev ? { ...prev, creatooPoints: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    value={formUser?.status ?? 'Active'}
                    onChange={(e) =>
                      setFormUser((prev) =>
                        prev ? { ...prev, status: e.target.value } : prev
                      )
                    }
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Top User</Form.Label>
                  <Form.Check
                    type="checkbox"
                    checked={formUser?.isTop ?? false}
                    onChange={(e) =>
                      setFormUser((prev) => (prev ? { ...prev, isTop: e.target.checked } : prev))
                    }
                  />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group>
                  <Form.Label>Image</Form.Label>
                  <Form.Control
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          setFormUser((prev) => (prev ? { ...prev, image: event.target.result } : prev));
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </Form.Group>
              </Col>
              {formUser?.image && (
                <Col md={12}>
                  <img
                    src={formUser.image}
                    alt="Preview"
                    style={{ maxWidth: '100%', maxHeight: '200px', marginTop: '10px' }}
                  />
                </Col>
              )}
            </Row>

            {/* Business Transactions Section */}
            <Row className="mt-4">
              <Col md={12}>
                <Card>
                  <CardHeader>
                    <CardTitle as="h5">Business Transactions</CardTitle>
                  </CardHeader>
                  <CardBody>
                    <div className="mb-3">
                      <Form.Control
                        type="text"
                        placeholder="Search by Business Name"
                      />
                    </div>
                    <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                      <table className="table table-bordered">
                        <thead>
                          <tr>
                            <th>Business Name</th>
                            <th>Total Points</th>
                          </tr>
                        </thead>
                        <tbody>
                          {formUser?.businessTransactions?.length > 0 ? (
                            formUser.businessTransactions.map((transaction, index) => (
                              <tr key={index}>
                                <td>{transaction.businessName}</td>
                                <td>{transaction.totalPoints}</td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan="2" className="text-center">
                                No data available in table
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-2">
                      <span>Showing 0 to 0 of 0 entries</span>
                      <div>
                        <Button variant="outline-secondary" size="sm" disabled>
                          Previous
                        </Button>
                        <Button variant="outline-secondary" size="sm" className="ms-2" disabled>
                          Next
                        </Button>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={() => setShowUpsertModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpsertSave}>
            {upsertMode === 'create' ? 'Create' : 'Update'}
          </Button>
        </Modal.Footer>
      </Modal>
      {/* View Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>User Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewUser && (
            <div className="vstack gap-2">
              <div><strong>ID:</strong> {viewUser.id}</div>
              <div><strong>Name:</strong> {viewUser.name}</div>
              <div><strong>Mobile:</strong> {viewUser.mobile}</div>
              <div><strong>Email:</strong> {viewUser.email}</div>
              <div><strong>Address:</strong> {viewUser.address}</div>
              <div><strong>Wallet:</strong> {viewUser.wallet}</div>
              <div><strong>Creatoo Points:</strong> {viewUser.creatooPoints}</div>
              <div>
                <strong>Status:</strong>
                <span
                  className={clsx(
                    'badge ms-2',
                    viewUser.status === 'Inactive'
                      ? 'bg-danger text-white'
                      : 'bg-success text-white'
                  )}
                >
                  {viewUser.status}
                </span>
              </div>
              <div><strong>Top User:</strong> {viewUser.isTop ? 'Yes' : 'No'}</div>
              <div><strong>Created At:</strong> {viewUser.createdAt}</div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => setShowViewModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Card>
  );
};

Users.propTypes = {
  users: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      mobile: PropTypes.string.isRequired,
      email: PropTypes.string,
      address: PropTypes.string,
      wallet: PropTypes.string,
      creatooPoints: PropTypes.string,
      status: PropTypes.oneOf(['Active', 'Inactive']).isRequired,
      isTop: PropTypes.bool.isRequired,
      createdAt: PropTypes.string.isRequired,
      image: PropTypes.string,
      businessTransactions: PropTypes.arrayOf(
        PropTypes.shape({
          businessName: PropTypes.string,
          totalPoints: PropTypes.string,
        })
      ),
    })
  ),
};

export default Users;
