export interface Book {
  _id: string;
  title: string;
  author: string;
  image?: string;
  totalCopies: number;
  availableCopies: number;
}

export interface Borrower {
  _id: string;
  name: string;
  email: string;
  status: "ACTIVE" | "BLOCKED";
}

export interface Lending {
  _id: string;
  borrower: Borrower;
  book: Book;
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  status: "ISSUED" | "RETURNED" | "OVERDUE";
}
