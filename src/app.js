const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const cors = require('cors');

require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const foodRoutes = require('./routes/foodRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require ('./routes/paymentRoutes')


const app = express();
app.use(cors());
app.use(express.json({
    verify: (req, res, buf) => {
        if (req.originalUrl.split('?')[0] === '/api/payments/webhook') {
            req.rawBody = Buffer.from(buf);
        }
    }
}));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/payments', paymentRoutes);

// Handle invalid JSON in request body
app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ success: false, message: 'Invalid JSON in request body' });
    }
    return next(error);
});

// welcome route
app.get('/', (req, res) => {
    res.status(200).json({ success: true, message: 'Welcome to the Food Ordering App API' });
});

// auth routes
app.use('/api/auth', authRoutes);

// food routes
app.use('/api/foods', foodRoutes);

app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// Handle unknown routes
app.use(notFound);

// Global error handler
app.use(errorHandler);

module.exports = app;

