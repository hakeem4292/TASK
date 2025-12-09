let express=require('express')
let mongoose=require('mongoose')
let stafroute=require('./routes/Stafroute')
let cors=require('cors')
const session = require("express-session");

let app=express()

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'hbs');
app.set('views', __dirname + '/views');
app.use(express.static(__dirname + '/public'));
app.use("/uploads", express.static("uploads"));

app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true,        
  })
);

mongoose
  .connect("mongodb://localhost:27017/merntask")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ Connection error:", err));

  
  app.use(session({
      secret: "secret123",  
      resave: false,
      saveUninitialized: false,
      cookie: {
          maxAge: 1000 * 60 * 60 * 24, 
      }
  }));


app.use('/',stafroute)




app.listen(4000, () => {
    console.log("🚀 HTTP Server http://localhost:4000");
    
});