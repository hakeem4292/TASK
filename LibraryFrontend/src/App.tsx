import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './style/App.css'
import BooksPage from './pages/BooksPage'
import Layout from './Components/Layout'
import UsersPage from './pages/UsersPage'
import AddUserPage from './pages/AddUser'
import IssuedBooks from './pages/IssuedBooks'
import BorrowerHistory from './pages/BorrowerHistory'
import AddBook from './pages/AddBook'
import OverdueBooks from './pages/OverdueRecords'
import IssueBook from './pages/IssueBook'
import ReturnBook from './pages/ReturnBook'
import LoginPage from './pages/LoginPage'
import Register from './pages/Register'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={<Layout />}>
          <Route index element={<BooksPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="adduser" element={<AddUserPage />} />
          <Route path="addbook" element={<AddBook />} />
          <Route path="issued-books" element={<IssuedBooks />} />
          <Route path="overdue-records" element={<OverdueBooks />} />
          <Route path="borrower/:id/history" element={<BorrowerHistory />} />
          <Route path="issue-book" element={<IssueBook />} />
          <Route path="return-book" element={<ReturnBook />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App