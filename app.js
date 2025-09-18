const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const categoryRoutes = require("./routes/categoryRoutes");
const variantRoutes = require("./routes/variantRoutes");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const marketingRoutes = require("./routes/marketingRoutes");
const orderRoutes = require("./routes/orderRoutes");
const couponRoutes = require("./routes/couponRoutes");
const categoryTypeRoutes = require("./routes/categoryTypeRoutes");
const connectDB = require("./config/db");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const Order = require("./models/Order");
const TempOrder = require("./models/TempOrder");
require("dotenv").config();

const app = express();
connectDB();
app.use(
  cors({
    origin: function (origin, callback) {
      if (
        !origin ||
        origin.endsWith("quindl.com") ||
        origin.endsWith("localhost:3000") ||
        origin.endsWith("localhost:3001")
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);
app.use((req, res, next) => {
  res.setHeader("Content-Type", "application/json");
  next();
});
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use("/categories", categoryRoutes);
app.use("/variants", variantRoutes);
app.use("/products", productRoutes);
app.use("/marketing", marketingRoutes);
app.use("/orders", orderRoutes);
app.use("/coupons", couponRoutes);
app.use("/categorytypes", categoryTypeRoutes);

app.use("/auth", authRoutes);
app.use("/api/admin", adminRoutes);

app.get("/checkout-session/:id", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.id);
    res.status(200).json(session);
  } catch (err) {
    console.error(err);
    res.status(400).send({
      error: {
        message: err.message,
      },
    });
  }
});

app.post("/create-checkout-session", async (req, res) => {
  try {
    const { productName, price, quantity, customerEmail } = req.body;

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: price * 100,
            product_data: {
              name: productName,
            },
          },
          quantity: quantity,
        },
      ],
      mode: "payment",
      billing_address_collection: "required",
      customer_email: customerEmail,
      success_url: `${process.env.REACT_APP_BASE_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.REACT_APP_BASE_URL}/payment-cancel`,
    });

    res.status(200).json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(400).json({
      error: {
        message: err.message,
      },
    });
  }
});

app.post(
  "/webhook",
  bodyParser.raw({ type: "application/json" }),
  async (req, res) => {
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
    const sig = req.headers["stripe-signature"];

    let event;
    try {
      event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    } catch (err) {
      console.log(`Webhook signature verification failed: ${err.message}`);
      return res.sendStatus(400);
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      try {
        const tempOrder = await TempOrder.findById(
          session.metadata.tempOrderId
        );
        if (!tempOrder) {
          throw new Error("Temporary order not found");
        }

        const order = new Order({
          ...tempOrder.orderData,
          isPaid: true,
          paidAt: new Date(),
          paymentMethod: "online",
        });

        await order.save();

        await TempOrder.findByIdAndDelete(tempOrder._id);

        console.log("Order created successfully:", order._id);
      } catch (error) {
        console.error("Error creating order:", error);
      }
    }

    res.status(200).send("Webhook received");
  }
);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message });
});

// const PORT = 8888;
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

module.exports = app;
