let express=require('express')
let STAF=require('../models/Staf')
const Book = require("../models/Books");
const Borrower = require("../models/Borrower");
const Lending = require("../models/Lending");
const upload = require("../config/multer");
let bcrypt=require('bcrypt')
let auth=require('../middleware/staf')

let router=express.Router()



async function issueBook(borrowerId, bookId) {
  const borrower = await Borrower.findById(borrowerId);
  const book = await Book.findById(bookId);

  if (!book || book.availableCopies <= 0)
    throw new Error("Book not available");

  const lending = await Lending.create({
    borrower: borrowerId,
    book: bookId,
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) 
  });

  borrower.borrowedBooks.push(bookId);
  await borrower.save();

  book.availableCopies -= 1;
  await book.save();

  return lending;
}


router.post("/register", async (req, res) => {
  try {
    let { email, password } = req.body;
    
    const existingUser = await STAF.findOne({ email: email.toLowerCase().trim() });
    
    if (existingUser) {
      return res.status(409).json({ 
        error: "Email already registered. Please use a different email or login." 
      });
    }
    
    let hashed = await bcrypt.hash(password, 10);
    
    let stafdata = new STAF({
      email: email.toLowerCase().trim(),
      password: hashed
    });

    await stafdata.save();
    console.log("User registered successfully:", stafdata.email);

    return res.status(201).json({ 
      success: true, 
      message: "Registration successful! Please login.",
      user: { email: stafdata.email }
    });
    
  } catch (error) {
    console.error("Registration error:", error);
    
    if (error.code === 11000) {
      return res.status(409).json({ 
        error: "Email already registered. Please use a different email." 
      });
    }
    
    return res.status(500).json({ 
      error: "Registration failed. Please try again." 
    });
  }
});
router.post('/login',async(req,res)=>{

     const { email, password } = req.body;
  const staf = await STAF.findOne({ email });
  if (!staf) return res.status(400).json({ error: "staf not found" });


  const isMatch = await bcrypt.compare(password, staf.password);
  if (!isMatch) return res.status(400).json({ error: "Invalid password" });

  req.session.user = {
    id: staf._id,
    email: staf.email,
  };

  console.log("SESSION SET:", req.session.user);


    return res.redirect("/");
     
})

router.get('/', auth,async(req,res)=>{

    try{
        let books=await Book.find()
        let user=await Borrower.find()
        console.log("all books finded");
        
    res.json({ books, user });


    }catch(error){
        console.error(error);
        
    }

})//give data to home page


router.post("/add-book",auth, upload.single("image"), async (req, res) => {
  try {
    const { title, author,totalCopies } = req.body;
// console.log(image);

    const newBook = new Book({
      title,
      author,
      totalCopies,
      availableCopies: totalCopies,
      image: req.file ? "/uploads/books/" + req.file.filename : null,
    });

    await newBook.save();
   console.log("Book saved successfully" );



    return res.status(201).json({ 
      success: true, 
      message: "Book added successfully",
      book: newBook 
    });
  } catch (err) {
    res.status(500).send("Error adding book: " + err.message);
  }
});

router.get('/user',auth,async(req,res)=>{
    try{
        let userdata=await Borrower.find()
        res.json({userdata})//set in react
        console.log("userdata:",userdata);
        
    }catch(error){
        console.error(error);
        
    }
})

router.post('/user-add',async(req,res)=>{
    let {name,email}=req.body
    try{
        const newBorrower=new Borrower({
            name,
            email
        })
        await newBorrower.save()
        res.json('user addedd')
    }catch(error){
        console.error(error);
    }
})//worked

router.get("/borrower/:id/history", async (req, res) => {
  try {
    const borrowerId = req.params.id;

    const borrower = await Borrower.findById(borrowerId);

    if (!borrower) {
      return res.status(404).send("Borrower not found");
    }

    const history = await Lending.find({ borrower: borrowerId })
      .populate("book", "title author")     
      .sort({ issueDate: -1 });// newest first

    res.json({ borrower, history });

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
});
router.get("/issued-books", async (req, res) => {
  try {
    const issuedList = await Lending.find()
      .populate("book", "title author")
      .populate("borrower", "name email")
      .sort({ issueDate: -1 });


    res.json(issuedList);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server Error" });
  }
});
router.get("/overdue-records", async (req, res) => {
  try {
    const today = new Date();

    await Lending.updateMany(
      { dueDate: { $lt: today }, status: "ISSUED" },
      { $set: { status: "OVERDUE" } }
    );

    const overdueList = await Lending.find({ status: "OVERDUE" })
      .populate("book", "title")
      .populate("borrower", "name email")
      .sort({ dueDate: 1 });

    res.json({overdueList})
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
});
router.get("/books",auth, async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error fetching books" });
  }
});
router.get("/borrowers", auth,async (req, res) => {
  try {
    const borrowers = await Borrower.find();
    res.json(borrowers); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error fetching borrowers" });
  }
});

router.post("/lend", async (req, res) => {
  try {
    const { borrowerId, bookId } = req.body;

    if (!borrowerId || !bookId) {
      return res.status(400).json({ 
        success: false, 
        message: "Borrower ID and Book ID are required" 
      });
    }

    const borrower = await Borrower.findById(borrowerId);
    if (!borrower) {
      return res.status(404).json({ 
        success: false, 
        message: "Borrower not found" 
      });
    }

    if (borrower.status === "BLOCKED") {
      return res.status(400).json({ 
        success: false, 
        message: "Borrower is blocked and cannot borrow books" 
      });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ 
        success: false, 
        message: "Book not found" 
      });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({ 
        success: false, 
        message: "Book not available" 
      });
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const lending = await Lending.create({
      borrower: borrowerId,
      book: bookId,
      issueDate: new Date(),
      dueDate: dueDate,
      status: "ISSUED",
    });

    book.availableCopies -= 1;
    await book.save();

    borrower.borrowedBooks.push(bookId);
    await borrower.save();

    res.status(201).json({ 
      success: true, 
      message: "Book issued successfully",
      lending: lending 
    });
  } catch (error) {
    console.error("Error issuing book:", error);
    res.status(500).json({ 
      success: false, 
      message: "Error issuing book", 
      error: error.message 
    });
  }
});
router.post("/return", async (req, res) => {
  try {
    const { lendingId } = req.body;

    const lending = await Lending.findById(lendingId)
      .populate("book")
      .populate("borrower");

    if (!lending) return res.status(404).json({ message: "Record not found" });
    if (lending.status === "RETURNED")
      return res.status(400).json({ message: "Book already returned" });

    lending.status = "RETURNED";
    lending.returnDate = new Date();
    lending.book.availableCopies += 1;
    await lending.book.save();

    await Borrower.findByIdAndUpdate(lending.borrower._id, {
      $pull: { borrowedBooks: lending.book._id },
    });

    await lending.save();

    res.json({ message: "Book returned successfully", lending });
  } catch (error) {
    res.status(500).json({ message: "Error returning book", error });
  }
});
router.get("/lend/active", async (req, res) => {
  try {
    const activeLendings = await Lending.find({ status: "ISSUED" })
      .populate("book", "title author")
      .populate("borrower", "name email")
      .sort({ dueDate: 1 }); 

    res.json(activeLendings);
  } catch (error) {
    console.error("Error fetching active lendings:", error);
    res.status(500).json({ error: "Server error fetching active lendings" });
  }
});


module.exports = router;
