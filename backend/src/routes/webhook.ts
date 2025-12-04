import { Router } from 'express';

const router = Router();

router.post('/', (req, res) => {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

    // TODO: Verify Razorpay signature here
    // const shasum = crypto.createHmac('sha256', secret);
    // shasum.update(JSON.stringify(req.body));
    // const digest = shasum.digest('hex');
    // if (digest === req.headers['x-razorpay-signature']) { ... }

    console.log('Received Razorpay webhook event:', req.body.event);

    res.status(200).json({ status: 'ok' });
});

export default router;
