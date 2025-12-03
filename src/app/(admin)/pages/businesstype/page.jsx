import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { fetchWithAuth } from '@/services/api';
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Modal,
  Form,
  Pagination,
} from 'react-bootstrap';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';
import clsx from 'clsx';

const BusinessTypes = () => {
  const [businessTypes, setBusinessTypes] = useState([]);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filteredBusinessTypes, setFilteredBusinessTypes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showUpsertModal, setShowUpsertModal] = useState(false);
  const [upsertMode, setUpsertMode] = useState('create');
  const [formBusinessType, setFormBusinessType] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewBusinessType, setViewBusinessType] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedBusinessTypeId, setSelectedBusinessTypeId] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const itemsPerPage = 10;

  // Function to extract image URL from HTML string
  const extractImageUrl = (imageHtml) => {
    if (!imageHtml || imageHtml === 'No Image') {
      return null;
    }
    const match = imageHtml.match(/src="([^"]+)"/);
    return match ? match[1] : null;
  };

  // Function to extract status from HTML string
  const extractStatus = (statusHtml) => {
    const match = statusHtml.match(/>(Active|Inactive)</);
    return match ? match[1] : 'Inactive';
  };

  // Fetch business types from API
  useEffect(() => {
    const fetchBusinessTypes = async () => {
      try {
        const result = await fetchWithAuth('/api/businessType/all');
        const mappedBusinessTypes = result.data.map((type) => {
          const imageUrl = extractImageUrl(type.image);
          const status = extractStatus(type.is_active);
          return {
            id: type.id,
            title: type.title,
            image: imageUrl,
            status: status,
          };
        });
        setBusinessTypes(mappedBusinessTypes);
        setFilteredBusinessTypes(mappedBusinessTypes);
      } catch (error) {
        console.error('Error fetching business types:', error);
      }
    };
    fetchBusinessTypes();
  }, []);

  // Filter business types by search term and status
  const handleFilter = () => {
    let filtered = [...businessTypes];
    if (searchTerm) {
      filtered = filtered.filter((type) =>
        type.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (statusFilter !== 'All') {
      filtered = filtered.filter((type) => type.status === statusFilter);
    }
    setFilteredBusinessTypes(filtered);
    setShowFilterModal(false);
    setCurrentPage(1);
  };

  // Reset filter
  const handleResetFilter = () => {
    setFilteredBusinessTypes([]);
    setSearchTerm('');
    setStatusFilter('All');
    setCurrentPage(1);
  };

  // Helpers
  const rows = filteredBusinessTypes.length > 0 ? filteredBusinessTypes : businessTypes;
  const getNextId = () => (businessTypes.length ? Math.max(...businessTypes.map((t) => t.id)) + 1 : 1);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = rows.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(rows.length / itemsPerPage);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // CRUD handlers
  const handleAddNew = () => {
    setUpsertMode('create');
    setFormBusinessType({
      id: 0,
      title: '',
      image: null,
      imageFile: null,
      status: 'Active',
    });
    setShowUpsertModal(true);
  };

  const handleView = (businessType) => {
    setViewBusinessType(businessType);
    setShowViewModal(true);
  };

  const handleEdit = (businessType) => {
    setUpsertMode('edit');
    setFormBusinessType({ ...businessType });
    setShowUpsertModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this business type?')) {
      try {
        const formData = new FormData();
        // Append the image if needed
        // formData.append('image', imageFile);

        const response = await fetchWithAuth(`/api/businessType/delete/${id}`, {
          method: 'POST',
          body: formData,
        });

        if (response.status) {
          // Update the local state to remove the deleted business type
          setBusinessTypes((prev) => prev.filter((t) => t.id !== id));
          alert(response.message || 'Business Type deleted successfully');
        } else {
          console.error('Failed to delete business type:', response.message);
          alert(response.message || 'Failed to delete business type');
        }
      } catch (error) {
        console.error('Error deleting business type:', error);
        alert(error.message || 'Failed to delete business type');
      }
    }
  };

  const handleUpsertSave = async () => {
    if (!formBusinessType) return;
    if (!formBusinessType.title) return;
    try {
      const formData = new FormData();
      if (formBusinessType.imageFile) {
        formData.append('image', formBusinessType.imageFile);
      }
      formData.append('title', formBusinessType.title);
      formData.append('is_active', formBusinessType.status === 'Active' ? '1' : '0');
      let result;
      if (upsertMode === 'create') {
        result = await fetchWithAuth('/api/businessType/add', {
          method: 'POST',
          body: formData,
        });
      } else {
        result = await fetchWithAuth(`/api/businessType/edit/${formBusinessType.id}`, {
          method: 'POST',
          body: formData,
        });
      }
      if (result.status) {
        const updatedData = {
          id: result.data.id,
          title: result.data.title,
          image: result.data.image ? extractImageUrl(`<img src="${result.data.image}" width="40" height="40" style="border-radius:5px;">`) : null,
          status: result.data.is_active ? 'Active' : 'Inactive',
        };
        if (upsertMode === 'create') {
          setBusinessTypes((prev) => [updatedData, ...prev]);
        } else {
          setBusinessTypes((prev) =>
            prev.map((t) => (t.id === updatedData.id ? updatedData : t))
          );
        }
        setShowUpsertModal(false);
      } else {
        console.error(`Failed to ${upsertMode} business type:`, result.message);
        alert(result.message || `Failed to ${upsertMode} business type`);
      }
    } catch (error) {
      console.error('Error saving business type:', error);
      alert(error.message || 'Failed to save business type');
    }
  };

  const handleStatusChange = (businessTypeId, status) => {
    console.log("Selected ID:", businessTypeId, "New Status:", status);
    setSelectedBusinessTypeId(businessTypeId);
    setNewStatus(status);
    setShowStatusModal(true);
  };

  const confirmStatusChange = async () => {
    try {
      // Optimistically update the UI for both states
      setBusinessTypes((prev) => {
        const updated = prev.map((t) =>
          t.id === selectedBusinessTypeId ? { ...t, status: newStatus } : t
        );
        return updated;
      });

      setFilteredBusinessTypes((prev) => {
        const updated = prev.map((t) =>
          t.id === selectedBusinessTypeId ? { ...t, status: newStatus } : t
        );
        return updated;
      });

      setShowStatusModal(false);

      // Then call the API
      const statusValue = newStatus === 'Active' ? 1 : 0;
      const response = await fetchWithAuth('/api/businessType/change-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: selectedBusinessTypeId,
          status: statusValue,
        }),
      });

      if (!response.status) {
        // Revert the UI if the API call fails
        const revertedStatus = newStatus === 'Active' ? 'Inactive' : 'Active';

        setBusinessTypes((prev) =>
          prev.map((t) =>
            t.id === selectedBusinessTypeId ? { ...t, status: revertedStatus } : t
          )
        );

        setFilteredBusinessTypes((prev) =>
          prev.map((t) =>
            t.id === selectedBusinessTypeId ? { ...t, status: revertedStatus } : t
          )
        );

        console.error('Failed to change status:', response.message);
        alert(response.message || 'Failed to change status');
      }
    } catch (error) {
      // Revert the UI if there's an error
      const revertedStatus = newStatus === 'Active' ? 'Inactive' : 'Active';

      setBusinessTypes((prev) =>
        prev.map((t) =>
          t.id === selectedBusinessTypeId ? { ...t, status: revertedStatus } : t
        )
      );

      setFilteredBusinessTypes((prev) =>
        prev.map((t) =>
          t.id === selectedBusinessTypeId ? { ...t, status: revertedStatus } : t
        )
      );

      console.error('Error changing status:', error);
      alert(error.message || 'Failed to change status');
    }
  };

  return (
    <Card>
      <CardHeader className="d-flex justify-content-between flex-wrap align-items-center">
        <div>
          <CardTitle as="h4">Business Types</CardTitle>
          <p className="text-muted fw-semibold mb-0">List of all business types</p>
        </div>
        <div>
          <Button variant="primary" className="me-2" onClick={handleAddNew}>
            <IconifyIcon height={20} width={20} icon="mdi:plus" className="pe-1 lh-1" />
            Add Business Type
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
                  <th>ID</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((businessType) => (
                  <tr key={businessType.id}>
                    <td>{businessType.id}</td>
                    <td>{businessType.title}</td>
                    <td>
                      <Button
                        variant={businessType.status === 'Inactive' ? 'outline-danger' : 'outline-success'}
                        size="sm"
                        onClick={() =>
                          handleStatusChange(
                            businessType.id,
                            businessType.status === 'Active' ? 'Inactive' : 'Active'
                          )
                        }
                      >
                        {businessType.status}
                      </Button>
                    </td>
                    <td className="text-center">
                      <div className="d-flex gap-2 justify-content-center">
                        <Button size="sm" variant="outline-info" onClick={() => handleView(businessType)}>
                          <IconifyIcon icon="mdi:eye-outline" height={18} width={18} />
                        </Button>
                        <Button size="sm" variant="outline-primary" onClick={() => handleEdit(businessType)}>
                          <IconifyIcon icon="mdi:pencil-outline" height={18} width={18} />
                        </Button>
                        <Button size="sm" variant="outline-danger" onClick={() => handleDelete(businessType.id)}>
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
            <p>You want to {newStatus === 'Inactive' ? 'inactivate' : 'activate'} this business type.</p>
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
          <Modal.Title>Filter Business Types</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Search</Form.Label>
              <Form.Control
                type="text"
                placeholder="Search by title"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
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
      <Modal show={showUpsertModal} onHide={() => setShowUpsertModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{upsertMode === 'create' ? 'Add Business Type' : 'Edit Business Type'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                value={formBusinessType?.title ?? ''}
                onChange={(e) =>
                  setFormBusinessType((prev) => (prev ? { ...prev, title: e.target.value } : prev))
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Image</Form.Label>
              <Form.Control
                type="file"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setFormBusinessType((prev) => (prev ? {
                      ...prev,
                      image: URL.createObjectURL(file),
                      imageFile: file
                    } : prev));
                  }
                }}
              />
              {formBusinessType?.image && (
                <div className="mt-2">
                  <img
                    src={formBusinessType.image}
                    alt="Preview"
                    style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '5px' }}
                  />
                </div>
              )}
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={formBusinessType?.status ?? 'Active'}
                onChange={(e) =>
                  setFormBusinessType((prev) => (prev ? { ...prev, status: e.target.value } : prev))
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </Form.Select>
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
          <Modal.Title>Business Type Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewBusinessType && (
            <div className="vstack gap-2">
              <div><strong>ID:</strong> {viewBusinessType.id}</div>
              <div><strong>Title:</strong> {viewBusinessType.title}</div>
              {viewBusinessType.image && (
                <div>
                  <strong>Image:</strong>
                  <img
                    src={viewBusinessType.image}
                    alt={viewBusinessType.title}
                    style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '5px' }}
                  />
                </div>
              )}
              <div>
                <strong>Status:</strong>
                <span
                  className={clsx(
                    'badge ms-2',
                    viewBusinessType.status === 'Inactive' ? 'bg-danger text-white' : 'bg-success text-white'
                  )}
                >
                  {viewBusinessType.status}
                </span>
              </div>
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

BusinessTypes.propTypes = {
  businessTypes: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      status: PropTypes.oneOf(['Active', 'Inactive']).isRequired,
    })
  ),
};

export default BusinessTypes;