const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");
const session = require("express-session");

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

app.use(session({
    secret: "srms_secret_key",
    resave: false,
    saveUninitialized: false
}));

// DATABASE
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "SRMS"
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("Database Connected");
    }
});

// HOME
app.get("/", (req, res) => {
    res.send("SRMS API Running...");
});


// ==========================
// REGISTER USER
// ==========================

app.post("/register", async (req, res) => {

    const { username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql =
        "INSERT INTO users(username,password) VALUES (?,?)";

    db.query(
        sql,
        [username, hashedPassword],
        (err, result) => {

            if (err) {
                return res.json({ message: "Error" });
            }

            res.json({ message: "User Registered" });

        });
});


// ==========================
// LOGIN
// ==========================

app.post("/login", (req, res) => {

    const { username, password } = req.body;

    const sql =
        "SELECT * FROM users WHERE username=?";

    db.query(sql, [username], async (err, result) => {

        if (err) {
            return res.json({ message: "Error" });
        }

        if (result.length === 0) {
            return res.json({ message: "User not found" });
        }

        const match =
            await bcrypt.compare(
                password,
                result[0].password
            );

        if (!match) {
            return res.json({
                message: "Wrong Password"
            });
        }

        req.session.user = result[0];

        res.json({
            message: "Login Success"
        });

    });
});


// ==========================
// LOGOUT
// ==========================

app.get("/logout", (req, res) => {

    req.session.destroy();

    res.json({
        message: "Logged Out"
    });

});


// ==========================
// CUSTOMER
// ==========================

app.post("/customer", (req, res) => {

    const {
        firstName,
        lastName,
        telephone,
        address
    } = req.body;

    const sql = `
    INSERT INTO customer
    (firstName,lastName,telephone,address)
    VALUES (?,?,?,?)
    `;

    db.query(
        sql,
        [
            firstName,
            lastName,
            telephone,
            address
        ],
        (err, result) => {

            if (err) {
                return res.json(err);
            }

            res.json({
                message: "Customer Added"
            });

        });
});


// ==========================
// PRODUCT
// ==========================

app.post("/product", (req, res) => {

    const {
        productName,
        quantitySold,
        unitPrice
    } = req.body;

    const sql = `
    INSERT INTO product
    (productName,quantitySold,unitPrice)
    VALUES (?,?,?)
    `;

    db.query(
        sql,
        [
            productName,
            quantitySold,
            unitPrice
        ],
        (err, result) => {

            if (err) {
                return res.json(err);
            }

            res.json({
                message: "Product Added"
            });

        });
});


// ==========================
// SALE INSERT
// ==========================

app.post("/sale", (req, res) => {

    const {
        customerNumber,
        productCode,
        salesDate,
        paymentMethod,
        totalAmountPaid
    } = req.body;

    const sql = `
    INSERT INTO sale
    (
    customerNumber,
    productCode,
    salesDate,
    paymentMethod,
    totalAmountPaid
    )
    VALUES (?,?,?,?,?)
    `;

    db.query(
        sql,
        [
            customerNumber,
            productCode,
            salesDate,
            paymentMethod,
            totalAmountPaid
        ],
        (err, result) => {

            if (err) {
                return res.json(err);
            }

            res.json({
                message: "Sale Added"
            });

        });
});


// ==========================
// VIEW SALES
// ==========================

app.get("/sales", (req, res) => {

    const sql = `
    SELECT sale.*,
    customer.firstName,
    customer.lastName,
    product.productName
    FROM sale
    JOIN customer
    ON sale.customerNumber=
    customer.customerNumber

    JOIN product
    ON sale.productCode=
    product.productCode
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.json(err);
        }

        res.json(result);

    });
});


// ==========================
// UPDATE SALE
// ==========================

app.put("/sale/:id", (req, res) => {

    const id = req.params.id;

    const {
        customerNumber,
        productCode,
        salesDate,
        paymentMethod,
        totalAmountPaid
    } = req.body;

    const sql = `
    UPDATE sale
    SET
    customerNumber=?,
    productCode=?,
    salesDate=?,
    paymentMethod=?,
    totalAmountPaid=?
    WHERE invoiceNumber=?
    `;

    db.query(
        sql,
        [
            customerNumber,
            productCode,
            salesDate,
            paymentMethod,
            totalAmountPaid,
            id
        ],
        (err, result) => {

            if (err) {
                return res.json(err);
            }

            res.json({
                message: "Sale Updated"
            });

        });
});


// ==========================
// DELETE SALE
// ==========================

app.delete("/sale/:id", (req, res) => {

    const id = req.params.id;

    const sql =
        "DELETE FROM sale WHERE invoiceNumber=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.json(err);
        }

        res.json({
            message: "Sale Deleted"
        });

    });

});


// ==========================
// DAILY REPORT
// ==========================

app.get("/daily-report", (req, res) => {

    const sql = `
    SELECT * FROM sale
    WHERE salesDate = CURDATE()
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.json(err);
        }

        res.json(result);

    });

});


// ==========================
// WEEKLY REPORT
// ==========================

app.get("/weekly-report", (req, res) => {

    const sql = `
    SELECT * FROM sale
    WHERE salesDate >=
    DATE_SUB(CURDATE(),INTERVAL 7 DAY)
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.json(err);
        }

        res.json(result);

    });

});


// ==========================
// MONTHLY REPORT
// ==========================

app.get("/monthly-report", (req, res) => {

    const sql = `
    SELECT * FROM sale
    WHERE MONTH(salesDate)=MONTH(CURDATE())
    AND YEAR(salesDate)=YEAR(CURDATE())
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.json(err);
        }

        res.json(result);

    });

});


app.get("/customer", (req, res) => {

  const sql = "SELECT * FROM Customer";

  db.query(sql, (err, results) => {

    if (err) {
      return res.json({ message: "Error fetching customers" });
    }

    res.json(results);

  });

});



app.get("/product", (req, res) => {

  const sql = "SELECT * FROM Product";

  db.query(sql, (err, results) => {

    if (err) {
      return res.json({ message: "Error fetching products" });
    }

    res.json(results);

  });

});



// SERVER
app.listen(5000, () => {

    console.log(
        "Server Running On Port 5000"
    );

});