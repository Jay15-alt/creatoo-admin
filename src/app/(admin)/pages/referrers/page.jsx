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
} from 'react-bootstrap';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';

// Dummy data for referrers
const dummyReferrers = [
  { id: 1, name: 'ANDES', referralCode: 'ANDES', phoneNumber: '+1234567890' },
  { id: 2, name: 'Vivek', referralCode: 'V777', phoneNumber: '+1234567891' },
  { id: 3, name: 'Pradnya', referralCode: 'P111', phoneNumber: '+1234567892' },
  { id: 4, name: 'Shruti', referralCode: 'S123', phoneNumber: '+1234567893' },
  { id: 5, name: 'TOJO', referralCode: 'TOJO12', phoneNumber: '+1234567894' },
  { id: 6, name: 'AMAN JAIN', referralCode: 'AMJ20', phoneNumber: '+1234567895' },
  { id: 7, name: 'hp', referralCode: 'hp0001', phoneNumber: '+1234567896' },
  { id: 8, name: 'diptee', referralCode: 'diptee123', phoneNumber: '+1234567897' },
];

const Referrers = () => {
  const [referrers, setReferrers] = useState(dummyReferrers);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filteredReferrers, setFilteredReferrers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showUpsertModal, setShowUpsertModal] = useState(false);
  const [upsertMode, setUpsertMode] = useState('create');
  const [formReferrer, setFormReferrer] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewReferrer, setViewReferrer] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter referrers by search term
  const handleFilter = () => {
    let filtered = [...referrers];
    if (searchTerm) {
      filtered = filtered.filter(
        (referrer) =>
          referrer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          referrer.referralCode.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredReferrers(filtered);
    setShowFilterModal(false);
    setCurrentPage(1);
  };

  // Reset filter
  const handleResetFilter = () => {
    setFilteredReferrers([]);
    setSearchTerm('');
    setCurrentPage(1);
  };

  // Helpers
  const rows = filteredReferrers.length > 0 ? filteredReferrers : referrers;
  const getNextId = () => (referrers.length ? Math.max(...referrers.map((r) => r.id)) + 1 : 1);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = rows.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(rows.length / itemsPerPage);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // CRUD handlers
  const handleAddNew = () => {
    setUpsertMode('create');
    setFormReferrer({
      id: 0,
      name: '',
      referralCode: '',
      phoneNumber: ''
    });
    setShowUpsertModal(true);
  };

  const handleView = (referrer) => {
    setViewReferrer(referrer);
    setShowViewModal(true);
  };

  const handleEdit = (referrer) => {
    setUpsertMode('edit');
    setFormReferrer({ ...referrer });
    setShowUpsertModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this referrer?')) {
      setReferrers((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const handleUpsertSave = () => {
    if (!formReferrer) return;
    if (!formReferrer.name || !formReferrer.referralCode) return;
    if (upsertMode === 'create') {
      const newReferrer = { ...formReferrer, id: getNextId() };
      setReferrers((prev) => [newReferrer, ...prev]);
    } else {
      setReferrers((prev) => prev.map((r) => (r.id === formReferrer.id ? formReferrer : r)));
    }
    setShowUpsertModal(false);
  };

  return (
    <Card>
      <CardHeader className="d-flex justify-content-between flex-wrap align-items-center">
        <div>
          <CardTitle as="h4">Referrers</CardTitle>
          <p className="text-muted fw-semibold mb-0">List of all referrers</p>
        </div>
        <div>
          <Button variant="primary" className="me-2" onClick={handleAddNew}>
            <IconifyIcon height={20} width={20} icon="mdi:plus" className="pe-1 lh-1" />
            Add Referrer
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
                  <th>Id</th>
                  <th>Name</th>
                  <th>Referral Code</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((referrer) => (
                  <tr key={referrer.id}>
                    <td>{referrer.id}</td>
                    <td>{referrer.name}</td>
                    <td>{referrer.referralCode}</td>
                    <td className="text-center">
                      <div className="d-flex gap-2 justify-content-center">
                        <Button size="sm" variant="outline-info" onClick={() => handleView(referrer)}>
                          <IconifyIcon icon="mdi:eye-outline" height={18} width={18} />
                        </Button>
                        <Button size="sm" variant="outline-primary" onClick={() => handleEdit(referrer)}>
                          <IconifyIcon icon="mdi:pencil-outline" height={18} width={18} />
                        </Button>
                        <Button size="sm" variant="outline-danger" onClick={() => handleDelete(referrer.id)}>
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
      {/* Filter Modal */}
      <Modal show={showFilterModal} onHide={() => setShowFilterModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Filter Referrers</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Search</Form.Label>
              <Form.Control
                type="text"
                placeholder="Search by name or referral code"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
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
      <Modal show={showUpsertModal} onHide={() => setShowUpsertModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{upsertMode === 'create' ? 'Add Referrer' : 'Edit Referrer'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={formReferrer?.name ?? ''}
                onChange={(e) => setFormReferrer((prev) => (prev ? { ...prev, name: e.target.value } : prev))}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Referral Code</Form.Label>
              <Form.Control
                type="text"
                value={formReferrer?.referralCode ?? ''}
                onChange={(e) => setFormReferrer((prev) => (prev ? { ...prev, referralCode: e.target.value } : prev))}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                placeholder="+1234567890"
                value={formReferrer?.phoneNumber ?? ''}
                onChange={(e) => setFormReferrer((prev) => (prev ? { ...prev, phoneNumber: e.target.value } : prev))}
              />
              <Form.Text className="text-muted">
                Include country code (e.g., +91 for India)
              </Form.Text>
            </Form.Group>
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
          <Modal.Title>Referrer Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewReferrer && (
            <div className="vstack gap-2">
              <div><strong>ID:</strong> {viewReferrer.id}</div>
              <div><strong>Name:</strong> {viewReferrer.name}</div>
              <div><strong>Referral Code:</strong> {viewReferrer.referralCode}</div>
              <div><strong>Phone Number:</strong> {viewReferrer.phoneNumber || 'N/A'}</div>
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

Referrers.propTypes = {
  referrers: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      referralCode: PropTypes.string.isRequired,
      phoneNumber: PropTypes.string
    })
  )
};

export default Referrers;
