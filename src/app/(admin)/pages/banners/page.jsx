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

const Banners = () => {
  const [banners, setBanners] = useState([]);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filteredBanners, setFilteredBanners] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showUpsertModal, setShowUpsertModal] = useState(false);
  const [upsertMode, setUpsertMode] = useState('create');
  const [formBanner, setFormBanner] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewBanner, setViewBanner] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedBannerId, setSelectedBannerId] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const itemsPerPage = 5;

  // Function to normalize image URLs
  const normalizeImageUrl = (imagePath) => {
    if (!imagePath) return "";

    // If path already contains base URL, return it as is
    if (imagePath.startsWith("http")) return imagePath;

    return `https://api.tapbill.in/${imagePath}`;
  };

  // Fetch banners from API
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const result = await fetchWithAuth('/api/banner/all');
        const mappedBanners = result.data.map((banner) => {
          const imageUrl = normalizeImageUrl(banner.image);
          const status = banner.is_active ? 'Active' : 'Inactive';
          return {
            id: banner.id,
            image: imageUrl,
            link: banner.link || '#',
            status: status,
          };
        });
        setBanners(mappedBanners);
        setFilteredBanners(mappedBanners);
      } catch (error) {
        console.error('Error fetching banners:', error);
      }
    };
    fetchBanners();
  }, []);

  // Filter banners by search term and status
  const handleFilter = () => {
    let filtered = [...banners];
    if (searchTerm) {
      filtered = filtered.filter((banner) =>
        banner.link.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (statusFilter !== 'All') {
      filtered = filtered.filter((banner) => banner.status === statusFilter);
    }
    setFilteredBanners(filtered);
    setShowFilterModal(false);
    setCurrentPage(1);
  };

  // Reset filter
  const handleResetFilter = () => {
    setFilteredBanners([]);
    setSearchTerm('');
    setStatusFilter('All');
    setCurrentPage(1);
  };

  // Helpers
  const rows = filteredBanners.length > 0 ? filteredBanners : banners;
  const getNextId = () => (banners.length ? Math.max(...banners.map((b) => b.id)) + 1 : 1);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = rows.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(rows.length / itemsPerPage);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // CRUD handlers
  const handleAddNew = () => {
    setUpsertMode('create');
    setFormBanner({
      id: 0,
      image: '',
      imageFile: null,
      link: '',
      status: 'Active',
    });
    setShowUpsertModal(true);
  };

  const handleView = (banner) => {
    setViewBanner(banner);
    setShowViewModal(true);
  };

  const handleEdit = (banner) => {
    setUpsertMode('edit');
    setFormBanner({ ...banner });
    setShowUpsertModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this banner?')) {
      try {
        const response = await fetchWithAuth(`/api/banner/delete/${id}`, {
          method: 'GET', // Change the method to GET
        });

        if (response.message === 'Banner deleted successfully') {
          setBanners((prev) => prev.filter((b) => b.id !== id));
        } else {
          console.error('Failed to delete banner:', response.message);
          alert(response.message || 'Failed to delete banner');
        }
      } catch (error) {
        console.error('Error deleting banner:', error);
        alert(error.message || 'Failed to delete banner');
      }
    }
  };


  const handleUpsertSave = async () => {
    if (!formBanner) return;
    if (!formBanner.link) return;
    try {
      const formData = new FormData();
      if (formBanner.imageFile) {
        formData.append('image', formBanner.imageFile);
      }
      formData.append('link', formBanner.link);
      formData.append('is_active', formBanner.status === 'Active' ? '1' : '0');
      let result;
      if (upsertMode === 'create') {
        result = await fetchWithAuth('/api/banner/add', {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json',
          },
        });
        if (result.message === 'Banner added successfully') {
          const newBanner = {
            id: result.banner.id,
            image: result.banner.image,
            link: result.banner.link,
            status: result.banner.is_active ? 'Active' : 'Inactive',
          };
          setBanners((prev) => [newBanner, ...prev]);
          setShowUpsertModal(false);
        }
      } else {
        // Handle update case if needed
      }
    } catch (error) {
      console.error('Error saving banner:', error);
      alert(error.message || 'Failed to save banner');
    }
  };

  const handleStatusChange = (bannerId, status) => {
    setSelectedBannerId(bannerId);
    setNewStatus(status);
    setShowStatusModal(true);
  };

  const confirmStatusChange = async () => {
    if (!selectedBannerId) return;
    
    // Update UI optimistically for both states
    setBanners(prevBanners =>
      prevBanners.map(banner =>
        banner.id === selectedBannerId ? { ...banner, status: newStatus } : banner
      )
    );
    
    setFilteredBanners(prevBanners =>
      prevBanners.map(banner =>
        banner.id === selectedBannerId ? { ...banner, status: newStatus } : banner
      )
    );
    
    setShowStatusModal(false);

    try {
      const response = await fetchWithAuth('/api/banner/change-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: selectedBannerId,
          status: newStatus === 'Active' ? 1 : 0,
        }),
      });

      if (response.status !== 'success') {
        // Revert the change if the API call fails
        const revertedStatus = newStatus === 'Active' ? 'Inactive' : 'Active';
        
        setBanners(prevBanners =>
          prevBanners.map(banner =>
            banner.id === selectedBannerId ? { ...banner, status: revertedStatus } : banner
          )
        );
        
        setFilteredBanners(prevBanners =>
          prevBanners.map(banner =>
            banner.id === selectedBannerId ? { ...banner, status: revertedStatus } : banner
          )
        );
        
        console.error('Failed to change status:', response.message);
        alert(response.message || 'Failed to change status');
      }
    } catch (error) {
      // Revert the change if there's an error
      const revertedStatus = newStatus === 'Active' ? 'Inactive' : 'Active';
      
      setBanners(prevBanners =>
        prevBanners.map(banner =>
          banner.id === selectedBannerId ? { ...banner, status: revertedStatus } : banner
        )
      );
      
      setFilteredBanners(prevBanners =>
        prevBanners.map(banner =>
          banner.id === selectedBannerId ? { ...banner, status: revertedStatus } : banner
        )
      );
      
      console.error('Error changing status:', error);
      alert(error.message || 'Failed to change status');
    }
    
    // Reset the selected banner ID
    setSelectedBannerId(null);
  };


  return (
    <Card>
      <CardHeader className="d-flex justify-content-between flex-wrap align-items-center">
        <div>
          <CardTitle as="h4">Banners</CardTitle>
          <p className="text-muted fw-semibold mb-0">List of all banners</p>
        </div>
        <div>
          <Button variant="primary" className="me-2" onClick={handleAddNew}>
            <IconifyIcon height={20} width={20} icon="mdi:plus" className="pe-1 lh-1" />
            Add Banner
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
                  <th>Link</th>
                  <th>Status</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((banner) => (
                  <tr key={banner.id}>
                    <td>
                      <img
                        src={banner.image}
                        alt={banner.link}
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      />
                    </td>
                    <td>
                      <OverlayTrigger
                        placement="top"
                        overlay={<Tooltip id={`tooltip-${banner.id}`}>{banner.link}</Tooltip>}
                      >
                        <span style={{ cursor: 'pointer', display: 'inline-block', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {banner.link}
                        </span>
                      </OverlayTrigger>
                    </td>
                    <td>
                      <Button
                        variant={banner.status === 'Inactive' ? 'outline-danger' : 'outline-success'}
                        size="sm"
                        onClick={() =>
                          handleStatusChange(
                            banner.id,
                            banner.status === 'Active' ? 'Inactive' : 'Active'
                          )
                        }
                      >
                        {banner.status}
                      </Button>
                    </td>
                    <td className="text-center">
                      <div className="d-flex gap-2 justify-content-center">
                        <Button size="sm" variant="outline-info" onClick={() => handleView(banner)}>
                          <IconifyIcon icon="mdi:eye-outline" height={18} width={18} />
                        </Button>
                        <Button size="sm" variant="outline-primary" onClick={() => handleEdit(banner)}>
                          <IconifyIcon icon="mdi:pencil-outline" height={18} width={18} />
                        </Button>
                        <Button size="sm" variant="outline-danger" onClick={() => handleDelete(banner.id)}>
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
            <p>You want to {newStatus === 'Inactive' ? 'inactivate' : 'activate'} this banner.</p>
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
          <Modal.Title>Filter Banners</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Search</Form.Label>
              <Form.Control
                type="text"
                placeholder="Search by link"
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
          <Modal.Title>{upsertMode === 'create' ? 'Add Banner' : 'Edit Banner'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="g-3">
              <Col md={12}>
                <Form.Group>
                  <Form.Label>Image</Form.Label>
                  <Form.Control
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      setFormBanner((prev) => (prev ? { ...prev, image: URL.createObjectURL(file), imageFile: file } : prev));
                    }}
                  />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group>
                  <Form.Label>Link</Form.Label>
                  <Form.Control
                    type="text"
                    value={formBanner?.link ?? ''}
                    onChange={(e) => setFormBanner((prev) => (prev ? { ...prev, link: e.target.value } : prev))}
                  />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group>
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    value={formBanner?.status ?? 'Active'}
                    onChange={(e) => setFormBanner((prev) => (prev ? { ...prev, status: e.target.value } : prev))}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </Form.Select>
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
          <Modal.Title>Banner Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewBanner && (
            <div className="vstack gap-2">
              <div><strong>ID:</strong> {viewBanner.id}</div>
              <div><strong>Image:</strong> <img src={viewBanner.image} alt={viewBanner.link} style={{ width: '100px', height: '100px', objectFit: 'cover' }} /></div>
              <div><strong>Link:</strong> {viewBanner.link}</div>
              <div>
                <strong>Status:</strong>
                <span
                  className={clsx(
                    'badge ms-2',
                    viewBanner.status === 'Inactive'
                      ? 'bg-danger text-white'
                      : 'bg-success text-white'
                  )}
                >
                  {viewBanner.status}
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

Banners.propTypes = {
  banners: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      image: PropTypes.string.isRequired,
      link: PropTypes.string.isRequired,
      status: PropTypes.oneOf(['Active', 'Inactive']).isRequired,
    })
  ),
};

export default Banners;
