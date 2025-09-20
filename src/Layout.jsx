import { Container, Navbar, Nav } from "react-bootstrap";
import { Outlet, Link } from "react-router-dom";
import { FaUser, FaTachometerAlt, FaHistory, FaCog, FaSignOutAlt } from "react-icons/fa";

function Layout() {
  return (
    <div className="d-flex flex-column vh-100">
      {/* Top Navbar */}
      <Navbar style={{ backgroundColor: "#29289f" }} variant="dark" expand="lg">
        <Container fluid>
          <Navbar.Brand href="#">CityAssist - Provider Dashboard</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/profile">
              <FaUser className="me-1" /> Profile
            </Nav.Link>
            <Nav.Link href="#">
              <FaSignOutAlt className="me-1" /> Logout
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <div
          className="text-white p-3"
          style={{ backgroundColor: "#29289f", width: "220px" }}
        >
          <h5 className="mb-4">Menu</h5>
          <Nav className="flex-column">
            <Nav.Link as={Link} to="/" className="text-white mb-2">
              <FaTachometerAlt className="me-2" /> Dashboard
            </Nav.Link>
            <Nav.Link as={Link} to="/requests" className="text-white mb-2">
              <FaUser className="me-2" /> Requests
            </Nav.Link>
            <Nav.Link as={Link} to="/history" className="text-white mb-2">
              <FaHistory className="me-2" /> History
            </Nav.Link>
            <Nav.Link as={Link} to="/settings" className="text-white mb-2">
              <FaCog className="me-2" /> Settings
            </Nav.Link>
          </Nav>
        </div>

        {/* Main Content */}
        <div className="flex-grow-1 p-4 bg-light">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;
