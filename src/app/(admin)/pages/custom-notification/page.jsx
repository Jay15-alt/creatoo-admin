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

// Dummy data for custom notifications
const dummyNotifications = [
  {
    id: 1,
    subject: 'Chhath Puja Ki Shubhkamnayein 🌞🌅',
    notificationText: 'May Chhathi Maiya bless you with joy & rewards 🙏✨',
  },
  {
    id: 2,
    subject: 'Happy Diwali 🪔💫',
    notificationText: 'Wishing you a Diwali packed with happiness & perks 🎉💰',
  },
  {
    id: 3,
    subject: 'Happy Dhanteras 💰🪔',
    notificationText: 'Start your day with good fortune & sparkling rewards ✨💸',
  },
  {
    id: 4,
    subject: 'Vibes, lights, and delights! 💡💫',
    notificationText: 'Festive evenings, glowing rewards, get ready to celebrate big 🎊💰',
  },
  {
    id: 5,
    subject: 'More celebrations, more rewards 🎉💰',
    notificationText: 'Enjoy festive joy with every tap, earn, redeem, repeat! 📱💸',
  },
  {
    id: 6,
    subject: 'Wishing you a blessed Vijayadashami 🌿🏹',
    notificationText: "Let's celebrate the triumph of good over evil with positivity & strength 💪✨",
  },
  {
    id: 7,
    subject: 'Long weekend: initiated! 🌴🍹',
    notificationText: 'Time to chill, munch, & make the most of your rewards 🍕💸',
  },
  {
    id: 8,
    subject: 'Navratri Vibes On! 💃🕺',
    notificationText: 'Celebrate Navratri with colors, deals & surprises waiting for you 🎨🎁',
  },
  {
    id: 9,
    subject: 'Your cravings, now 20% lighter! 🍔💸',
    notificationText: 'Enjoy 20% off at Evara till 30th Sept. Grab it fast! ⏳🛒',
  },
  {
    id: 10,
    subject: 'Happy Ganesh Chaturthi 🐘🌺',
    notificationText: 'May blessings & good fortune fill your day. Celebrate with joy! 🙏🎉',
  },
];

const CustomNotifications = () => {
  const [notifications, setNotifications] = useState(dummyNotifications);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showUpsertModal, setShowUpsertModal] = useState(false);
  const [upsertMode, setUpsertMode] = useState('create');
  const [formNotification, setFormNotification] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter notifications by search term
  const handleFilter = () => {
    let filtered = [...notifications];
    if (searchTerm) {
      filtered = filtered.filter(
        (notification) =>
          notification.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
          notification.notificationText.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredNotifications(filtered);
    setCurrentPage(1);
  };

  // Reset filter
  const handleResetFilter = () => {
    setFilteredNotifications([]);
    setSearchTerm('');
    setCurrentPage(1);
  };

  // Helpers
  const rows = filteredNotifications.length > 0 ? filteredNotifications : notifications;
  const getNextId = () => (notifications.length ? Math.max(...notifications.map((n) => n.id)) + 1 : 1);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = rows.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(rows.length / itemsPerPage);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // CRUD handlers
  const handleAddNew = () => {
    setUpsertMode('create');
    setFormNotification({
      id: 0,
      subject: '',
      notificationText: '',
    });
    setShowUpsertModal(true);
  };

  const handleEdit = (notification) => {
    setUpsertMode('edit');
    setFormNotification({ ...notification });
    setShowUpsertModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this notification?')) {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }
  };

  const handleUpsertSave = () => {
    if (!formNotification) return;
    if (!formNotification.subject || !formNotification.notificationText) return;
    if (upsertMode === 'create') {
      const newNotification = { ...formNotification, id: getNextId() };
      setNotifications((prev) => [newNotification, ...prev]);
    } else {
      setNotifications((prev) =>
        prev.map((n) => (n.id === formNotification.id ? formNotification : n))
      );
    }
    setShowUpsertModal(false);
  };

  return (
    <Card>
      <CardHeader className="d-flex justify-content-between flex-wrap align-items-center">
        <div>
          <CardTitle as="h4">Custom Notifications</CardTitle>
          <p className="text-muted fw-semibold mb-0">List of all custom notifications</p>
        </div>
        <div>
          <Button variant="primary" className="me-2" onClick={handleAddNew}>
            <IconifyIcon height={20} width={20} icon="mdi:plus" className="pe-1 lh-1" />
            Add Notification
          </Button>
        </div>
      </CardHeader>
      <CardBody>
        <InputGroup className="mb-3">
          <Form.Control
            placeholder="Type in to Search"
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
                  <th>Id</th>
                  <th>Subject</th>
                  <th>Notification Text</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((notification) => (
                  <tr key={notification.id}>
                    <td>{notification.id}</td>
                    <td>{notification.subject}</td>
                    <td>{notification.notificationText}</td>
                    <td className="text-center">
                      <div className="d-flex gap-2 justify-content-center">
                        <Button
                          size="sm"
                          variant="success"
                          onClick={() => alert(`Notification "${notification.subject}" sent!`)}
                        >
                          Send
                        </Button>
                        <Button size="sm" variant="warning" onClick={() => handleEdit(notification)}>
                          Edit
                        </Button>
                        <Button size="sm" variant="danger" onClick={() => handleDelete(notification.id)}>
                          Delete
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
      {/* Create/Edit Modal */}
      <Modal show={showUpsertModal} onHide={() => setShowUpsertModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {upsertMode === 'create' ? 'Add Custom Notification' : 'Edit Custom Notification'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Subject</Form.Label>
              <Form.Control
                type="text"
                value={formNotification?.subject ?? ''}
                onChange={(e) =>
                  setFormNotification((prev) => (prev ? { ...prev, subject: e.target.value } : prev))
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Notification Text</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formNotification?.notificationText ?? ''}
                onChange={(e) =>
                  setFormNotification((prev) => (prev ? { ...prev, notificationText: e.target.value } : prev))
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={() => setShowUpsertModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpsertSave}>
            {upsertMode === 'create' ? 'Add' : 'Update'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Card>
  );
};

CustomNotifications.propTypes = {
  notifications: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      subject: PropTypes.string.isRequired,
      notificationText: PropTypes.string.isRequired,
    })
  ),
};

export default CustomNotifications;
