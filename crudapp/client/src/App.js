import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CustomerList from "./pages/CustomerList";
import CustomerForm from "./pages/CustomerForm";
import CustomerDetails from "./pages/CustomerDetails";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Customers</Link> |{" "}
        <Link to="/add">Add Customer</Link>
      </nav>

      <Routes>
        <Route path="/" element={<CustomerList />} />
        <Route path="/add" element={<CustomerForm />} />
        <Route path="/customers/:id" element={<CustomerDetails />} />
      </Routes>
    </Router>
  );
}

export default App;