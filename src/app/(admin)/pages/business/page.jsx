import React, { useState, useEffect } from 'react';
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

const Business = () => {
  const [businesses, setBusinesses] = useState([]);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filteredBusinesses, setFilteredBusinesses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showUpsertModal, setShowUpsertModal] = useState(false);
  const [upsertMode, setUpsertMode] = useState('create');
  const [formBusiness, setFormBusiness] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewBusiness, setViewBusiness] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedBusinessId, setSelectedBusinessId] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const itemsPerPage = 5;

  // Fetch businesses from API
  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        const token = sessionStorage.getItem('authToken');
        if (!token) {
          throw new Error('No token found. Please log in again.');
        }

        const response = await fetch('https://api.tapbill.in/api/users/business/all', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('API Response:', result); // Log the API response

        // Map API fields to your component's state
        const mappedBusinesses = result.data.map((item) => ({
          id: item.id || 0,
          name: item.business_name || 'N/A',
          mobile: item.business_mobile || 'N/A',
          email: item.business_email || 'N/A',
          status: item.is_active ? 'Active' : 'Inactive',
          isTop: item.is_top || false,
          approval: false, // Not in API response, set default
          reject: false,   // Not in API response, set default
          ownerName: item.business_fullname || 'N/A',
          address: item.business_address || 'N/A',
          websiteUrl: item.business_site_url || 'N/A',
          designation: item.business_designation || 'N/A',
          firstTimeDiscount: item.set_first_time_discount || 0,
          regularDiscount: item.set_regular_discount || 0,
          minimumOrderValue: item.min_order || 0,
          expiryDate: item.set_expiry || 0,
          platformFee: parseFloat(item.platform_fee_percent) || 0,
          gatewayCharges: parseFloat(item.gateway_charges) || 0,
          reverseGatewayCharges: parseFloat(item.reverse_gateway_charges) || 0,
          minimumThreshold: parseFloat(item.min_threshold) || 0,
          createdAt: new Date(item.created_at).toLocaleDateString('en-GB'),
        }));

        console.log('Mapped Businesses:', mappedBusinesses); // Log mapped data
        setBusinesses(mappedBusinesses);
      } catch (error) {
        console.error('Error fetching businesses:', error);
      }
    };

    fetchBusinesses();
  }, []);

  useEffect(() => {
    console.log('Businesses State:', businesses); // Log state updates
  }, [businesses]);

  // Filter businesses by search term and status
  const handleFilter = () => {
    let filtered = [...businesses];
    if (searchTerm) {
      filtered = filtered.filter(
        (business) =>
          business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          business.mobile.includes(searchTerm)
      );
    }
    if (statusFilter !== 'All') {
      filtered = filtered.filter((business) => business.status === statusFilter);
    }
    setFilteredBusinesses(filtered);
    setShowFilterModal(false);
    setCurrentPage(1);
  };

  // Reset filter
  const handleResetFilter = () => {
    setFilteredBusinesses([]);
    setSearchTerm('');
    setStatusFilter('All');
    setCurrentPage(1);
  };

  // Helpers
  const rows = filteredBusinesses.length > 0 ? filteredBusinesses : businesses;
  const getNextId = () => (businesses.length ? Math.max(...businesses.map((b) => b.id)) + 1 : 1);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = rows.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(rows.length / itemsPerPage);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  console.log('Current Items:', currentItems); // Log currentItems

  // CRUD handlers
  const handleAddNew = () => {
    setUpsertMode('create');
    setFormBusiness({
      id: 0,
      name: '',
      mobile: '',
      email: '',
      status: 'Active',
      isTop: false,
      approval: false,
      reject: false,
      ownerName: '',
      address: '',
      websiteUrl: '',
      designation: '',
      firstTimeDiscount: 0,
      regularDiscount: 0,
      minimumOrderValue: 0,
      expiryDate: 0,
      platformFee: 0,
      gatewayCharges: 0,
      reverseGatewayCharges: 0,
      minimumThreshold: 0,
      createdAt: new Date().toLocaleDateString('en-GB'),
    });
    setShowUpsertModal(true);
  };

  const handleView = (business) => {
    setViewBusiness(business);
    setShowViewModal(true);
  };

  const handleEdit = (business) => {
    setUpsertMode('edit');
    setFormBusiness({ ...business });
    setShowUpsertModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this business?')) {
      setBusinesses((prev) => prev.filter((b) => b.id !== id));
    }
  };

  const handleUpsertSave = () => {
    if (!formBusiness) return;
    if (!formBusiness.name || !formBusiness.mobile) return;
    if (upsertMode === 'create') {
      const newBusiness = { ...formBusiness, id: getNextId() };
      setBusinesses((prev) => [newBusiness, ...prev]);
    } else {
      setBusinesses((prev) => prev.map((b) => (b.id === formBusiness.id ? formBusiness : b)));
    }
    setShowUpsertModal(false);
  };

  const handleStatusChange = (businessId, status) => {
    setSelectedBusinessId(businessId);
    setNewStatus(status);
    setShowStatusModal(true);
  };

  const confirmStatusChange = () => {
    setBusinesses((prev) =>
      prev.map((b) =>
        b.id === selectedBusinessId ? { ...b, status: newStatus } : b
      )
    );
    setShowStatusModal(false);
  };

  return (
    <Card>
      <CardHeader className="d-flex justify-content-between flex-wrap align-items-center">
        <div>
          <CardTitle as="h4">Businesses</CardTitle>
          <p className="text-muted fw-semibold mb-0">List of all businesses</p>
        </div>
        <div>
          <Button variant="primary" className="me-2" onClick={handleAddNew}>
            <IconifyIcon height={20} width={20} icon="mdi:plus" className="pe-1 lh-1" />
            Add Business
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
                  <th>Business Name</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Top</th>
                  <th>Approval</th>
                  <th>Reject</th>
                  <th>Created At</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length > 0 ? (
                  currentItems.map((business) => {
                    console.log('Rendering Business:', business); // Log each business
                    return (
                      <tr key={business.id}>
                        <td>
                          <img
                            src={business.business_image || "https://via.placeholder.com/30"}
                            alt={business.name}
                            style={{ width: '30px', height: '30px', borderRadius: '50%' }}
                          />
                        </td>
                        <td>{business.name}</td>
                        <td>{business.mobile}</td>
                        <td>
                          <OverlayTrigger
                            placement="top"
                            overlay={<Tooltip id={`tooltip-${business.id}`}>{business.email}</Tooltip>}
                          >
                            <span style={{ cursor: 'pointer', display: 'inline-block', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {business.email}
                            </span>
                          </OverlayTrigger>
                        </td>
                        <td>
                          <Button
                            variant={business.status === 'Inactive' ? 'outline-danger' : 'outline-success'}
                            size="sm"
                            onClick={() => handleStatusChange(business.id, business.status === 'Active' ? 'Inactive' : 'Active')}
                          >
                            {business.status}
                          </Button>
                        </td>
                        <td>
                          <Form.Check
                            type="checkbox"
                            checked={business.isTop}
                            onChange={() => {
                              setBusinesses((prev) =>
                                prev.map((b) =>
                                  b.id === business.id ? { ...b, isTop: !b.isTop } : b
                                )
                              );
                            }}
                          />
                        </td>
                        <td>
                          <Form.Check
                            type="checkbox"
                            checked={business.approval}
                            onChange={() => {
                              setBusinesses((prev) =>
                                prev.map((b) =>
                                  b.id === business.id ? { ...b, approval: !b.approval, reject: false } : b
                                )
                              );
                            }}
                          />
                        </td>
                        <td>
                          <Form.Check
                            type="checkbox"
                            checked={business.reject}
                            onChange={() => {
                              setBusinesses((prev) =>
                                prev.map((b) =>
                                  b.id === business.id ? { ...b, reject: !b.reject, approval: false } : b
                                )
                              );
                            }}
                          />
                        </td>
                        <td>{business.createdAt}</td>
                        <td className="text-center">
                          <div className="d-flex gap-2 justify-content-center">
                            <Button size="sm" variant="outline-info" onClick={() => handleView(business)}>
                              <IconifyIcon icon="mdi:eye-outline" height={18} width={18} />
                            </Button>
                            <Button size="sm" variant="outline-primary" onClick={() => handleEdit(business)}>
                              <IconifyIcon icon="mdi:pencil-outline" height={18} width={18} />
                            </Button>
                            <Button size="sm" variant="outline-danger" onClick={() => handleDelete(business.id)}>
                              <IconifyIcon icon="mdi:trash-can-outline" height={18} width={18} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="10" className="text-center">No businesses found.</td>
                  </tr>
                )}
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
      {/* Status Confirmation Modal */}
      <Modal show={showStatusModal} onHide={() => setShowStatusModal(false)} centered>
        <Modal.Body className="text-center p-4">
          <div className="mb-3">
            <div className="d-flex justify-content-center mb-3">
              <div className="rounded-circle bg-warning d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                <IconifyIcon icon="mdi:alert" height={30} width={30} />
              </div>
            </div>
            <h5>Are you sure?</h5>
            <p>You want to {newStatus === 'Inactive' ? 'inactivate' : 'activate'}.</p>
          </div>
          <div className="d-flex justify-content-center gap-2">
            <Button variant="success" onClick={confirmStatusChange}>
              Yes, change it!
            </Button>
            <Button variant="danger" onClick={() => setShowStatusModal(false)}>
              Cancel
            </Button>
          </div>
        </Modal.Body>
      </Modal>
      {/* Filter Modal */}
      <Modal show={showFilterModal} onHide={() => setShowFilterModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Filter Businesses</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Search</Form.Label>
              <Form.Control
                type="text"
                placeholder="Search by name or mobile"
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
        size="xl"
        dialogClassName="modal-90w"
      >
        <Modal.Header closeButton>
          <Modal.Title>{upsertMode === 'create' ? 'Add Business' : 'Edit Business'}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: 'calc(100vh - 210px)', overflowY: 'auto' }}>
          <Form>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Business Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={formBusiness?.name ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, name: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Owner Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={formBusiness?.ownerName ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, ownerName: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Mobile</Form.Label>
                  <Form.Control
                    type="text"
                    value={formBusiness?.mobile ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, mobile: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="text"
                    value={formBusiness?.email ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, email: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group>
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={formBusiness?.address ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, address: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Website URL</Form.Label>
                  <Form.Control
                    type="text"
                    value={formBusiness?.websiteUrl ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, websiteUrl: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Designation</Form.Label>
                  <Form.Control
                    type="text"
                    value={formBusiness?.designation ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, designation: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
            </Row>
            {/* Business Images and Menu Cards Section */}
            <Row className="mt-3">
              <Col md={6}>
                <h5>Business Images</h5>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Form.Group key={`business-image-${i}`} className="mb-3">
                    <Form.Label>{`Business Image ${i}`}</Form.Label>
                    <Form.Control type="file" />
                  </Form.Group>
                ))}
              </Col>
              <Col md={6}>
                <h5>Menu Cards</h5>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Form.Group key={`menu-card-${i}`} className="mb-3">
                    <Form.Label>{`Menu Card ${i}`}</Form.Label>
                    <Form.Control type="file" />
                  </Form.Group>
                ))}
              </Col>
            </Row>
            {/* Discount & Order Settings */}
            <Row className="mt-3">
              <Col md={12}>
                <h5>Discount & Order Settings</h5>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>First Time Discount (%)</Form.Label>
                  <Form.Control
                    type="number"
                    value={formBusiness?.firstTimeDiscount ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, firstTimeDiscount: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Regular Discount (%)</Form.Label>
                  <Form.Control
                    type="number"
                    value={formBusiness?.regularDiscount ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, regularDiscount: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Minimum Order Value (INR)</Form.Label>
                  <Form.Control
                    type="number"
                    value={formBusiness?.minimumOrderValue ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, minimumOrderValue: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Expiry Date (days)</Form.Label>
                  <Form.Control
                    type="number"
                    value={formBusiness?.expiryDate ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, expiryDate: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
            </Row>
            {/* Tax Settings */}
            <Row className="mt-3">
              <Col md={12}>
                <h5>Tax Settings</h5>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Platform Fee (INR)</Form.Label>
                  <Form.Control
                    type="number"
                    value={formBusiness?.platformFee ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, platformFee: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Gateway Charges (%)</Form.Label>
                  <Form.Control
                    type="number"
                    value={formBusiness?.gatewayCharges ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, gatewayCharges: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Reverse Gateway Charges (%)</Form.Label>
                  <Form.Control
                    type="number"
                    value={formBusiness?.reverseGatewayCharges ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, reverseGatewayCharges: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Minimum Threshold (INR)</Form.Label>
                  <Form.Control
                    type="number"
                    value={formBusiness?.minimumThreshold ?? ''}
                    onChange={(e) => setFormBusiness((prev) => (prev ? { ...prev, minimumThreshold: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={() => setShowUpsertModal(false)}>
            Back
          </Button>
          <Button variant="primary" onClick={handleUpsertSave}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
      {/* View Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Business Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewBusiness && (
            <div className="vstack gap-2">
              <div><strong>ID:</strong> {viewBusiness.id}</div>
              <div><strong>Business Name:</strong> {viewBusiness.name}</div>
              <div><strong>Mobile:</strong> {viewBusiness.mobile}</div>
              <div><strong>Email:</strong> {viewBusiness.email}</div>
              <div>
                <strong>Status:</strong>
                <span
                  className={clsx(
                    'badge ms-2',
                    viewBusiness.status === 'Inactive'
                      ? 'bg-danger text-white'
                      : 'bg-success text-white'
                  )}
                >
                  {viewBusiness.status}
                </span>
              </div>
              <div><strong>Top Business:</strong> {viewBusiness.isTop ? 'Yes' : 'No'}</div>
              <div><strong>Approval:</strong> {viewBusiness.approval ? 'Yes' : 'No'}</div>
              <div><strong>Reject:</strong> {viewBusiness.reject ? 'Yes' : 'No'}</div>
              <div><strong>Created At:</strong> {viewBusiness.createdAt}</div>
              <div><strong>Platform Fee:</strong> ₹{viewBusiness.platformFee}</div>
              <div><strong>Owner Name:</strong> {viewBusiness.ownerName}</div>
              <div><strong>Address:</strong> {viewBusiness.address}</div>
              <div><strong>Website URL:</strong> {viewBusiness.websiteUrl}</div>
              <div><strong>Designation:</strong> {viewBusiness.designation}</div>
              <div><strong>First Time Discount:</strong> {viewBusiness.firstTimeDiscount}%</div>
              <div><strong>Regular Discount:</strong> {viewBusiness.regularDiscount}%</div>
              <div><strong>Minimum Order Value:</strong> ₹{viewBusiness.minimumOrderValue}</div>
              <div><strong>Expiry Date:</strong> {viewBusiness.expiryDate} days</div>
              <div><strong>Gateway Charges:</strong> {viewBusiness.gatewayCharges}%</div>
              <div><strong>Reverse Gateway Charges:</strong> {viewBusiness.reverseGatewayCharges}%</div>
              <div><strong>Minimum Threshold:</strong> ₹{viewBusiness.minimumThreshold}</div>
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

Business.propTypes = {
  businesses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      mobile: PropTypes.string.isRequired,
      email: PropTypes.string,
      status: PropTypes.oneOf(['Active', 'Inactive']).isRequired,
      isTop: PropTypes.bool.isRequired,
      approval: PropTypes.bool.isRequired,
      reject: PropTypes.bool.isRequired,
      ownerName: PropTypes.string,
      address: PropTypes.string,
      websiteUrl: PropTypes.string,
      designation: PropTypes.string,
      firstTimeDiscount: PropTypes.number,
      regularDiscount: PropTypes.number,
      minimumOrderValue: PropTypes.number,
      expiryDate: PropTypes.number,
      platformFee: PropTypes.number,
      gatewayCharges: PropTypes.number,
      reverseGatewayCharges: PropTypes.number,
      minimumThreshold: PropTypes.number,
      createdAt: PropTypes.string.isRequired,
    })
  ),
};

export default Business;