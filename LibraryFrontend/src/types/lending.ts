
export interface IBook {
  _id: string;
  title: string;
  author: string;
  image?: string;
  totalCopies: number;
  availableCopies: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  borrowedBooks: IBorrowedBook[];
  totalBorrowed: number;
  maxBooksLimit: number;
  canBorrow: boolean;
  overdueCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBorrowedBook {
  bookId: string;
  issueDate: Date;
  dueDate: Date;
  transactionId: string;
}

export interface ITransaction {
  _id: string;
  bookId: string;
  userId: string;
  action: 'issue' | 'return';
  issueDate: Date;
  dueDate: Date;
  returnDate?: Date;
  fine: number;
  status: 'active' | 'returned' | 'overdue';
  createdAt: Date;
  updatedAt: Date;
}

export interface IIssueRequest {
  bookId: string;
  userId: string;
}

export interface IReturnRequest {
  bookId: string;
  userId: string;
}

export interface IIssueResponse {
  success: boolean;
  message: string;
  transaction?: ITransaction;
  dueDate?: string;
}

export interface IReturnResponse {
  success: boolean;
  message: string;
  fine: number;
  returnDate?: string;
}

export interface IAvailabilityResponse {
  title: string;
  availableCopies: number;
  totalCopies: number;
  isAvailable: boolean;
}

export interface IUserBorrowedBooksResponse {
  user: {
    name: string;
    email: string;
    canBorrow: boolean;
    maxBooks: number;
  };
  borrowedBooks: {
    book: IBook;
    issueDate: Date;
    dueDate: Date;
    isOverdue: boolean;
    overdueDays: number;
    fine: number;
    transactionId: string;
  }[];
  totalBorrowed: number;
}