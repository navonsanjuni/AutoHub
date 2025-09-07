
import Footer from '../components/Footer';
import './Checkout.css';
import { useSelector, useDispatch } from 'react-redux';
import { useState, useMemo } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import api from '../api/client';
import { clearCart } from '../features/cart/cartSlice';
import Alert from '@mui/material/Alert';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';

const times = ['10 AM', '11 AM', '12 PM'];
const districts = ['Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Galle', 'Matara', 'Jaffna', 'Matale', 'Kurunegala', 'Puttalam'];
const paymentTypes = ['Credit Card', 'PayPal', 'Cash on Delivery'];

const paymentDetailsFields = {
    'Credit Card': [
        { name: 'cardNumber', label: 'Card Number', type: 'text' },
        { name: 'cardName', label: 'Name on Card', type: 'text' },
        { name: 'expiry', label: 'Expiry Date', type: 'month' },
        { name: 'cvv', label: 'CVV', type: 'password' },
    ],
    'PayPal': [
        { name: 'paypalEmail', label: 'PayPal Email', type: 'email' },
    ],
    'Cash on Delivery': [],
};

function toISODate(d) { const z = new Date(d); z.setHours(0, 0, 0, 0); return z.toISOString().slice(0, 10); }

export default function Checkout() {
    const items = useSelector(s => s.cart.items);
    const { getAccessTokenSilently } = useAuth0();
    const [form, setForm] = useState({
        dateOfPurchase: toISODate(new Date()),
        deliveryTime: '10 AM',
        deliveryLocation: 'Colombo',
        message: '',
        paymentType: 'Credit Card',
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvv: '',
        paypalEmail: '',
    });
    const [msg, setMsg] = useState(''); 
    const dispatch = useDispatch();

    const payload = useMemo(() => {
        const details = {};
        if (form.paymentType === 'Credit Card') {
            details.cardNumber = form.cardNumber;
            details.cardName = form.cardName;
            details.expiry = form.expiry;
            details.cvv = form.cvv;
        } else if (form.paymentType === 'PayPal') {
            details.paypalEmail = form.paypalEmail;
        }
        return {
            dateOfPurchase: form.dateOfPurchase,
            deliveryTime: form.deliveryTime,
            deliveryLocation: form.deliveryLocation,
            message: form.message,
            paymentType: form.paymentType,
            paymentDetails: details,
            items: items.map(i => ({ carId: i.car._id, quantity: i.quantity }))
        };
    }, [form, items]);

    const submit = async () => {
        try {
            const token = await getAccessTokenSilently();
            const { data } = await api.post('/orders', payload, { headers: { Authorization: `Bearer ${token}` } });
            setMsg('Order placed: ' + data._id);
            dispatch(clearCart());
        } catch (e) {
            setMsg(e.response?.data?.error || e.message);
        }
    };

    return (
        <div className="checkoutPage">
            <div className="checkoutTitle">Checkout</div>
            {msg && <Alert sx={{ mb: 2 }} severity={msg.startsWith('Order placed') ? 'success' : 'error'}>{msg}</Alert>}
            <form className="checkoutForm">
                <Grid container spacing={2}>
                    <Grid item xs={12} md={3}>
                        <TextField type="date" fullWidth label="Date of Purchase" InputLabelProps={{ shrink: true }} value={form.dateOfPurchase} onChange={e => setForm({ ...form, dateOfPurchase: e.target.value })} />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <TextField select fullWidth label="Delivery Time" value={form.deliveryTime} onChange={e => setForm({ ...form, deliveryTime: e.target.value })}>
                            {times.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                        </TextField>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <TextField select fullWidth label="Payment Type" value={form.paymentType} onChange={e => setForm({ ...form, paymentType: e.target.value })}>
                            {paymentTypes.map(pt => <MenuItem key={pt} value={pt}>{pt}</MenuItem>)}
                        </TextField>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <TextField select fullWidth label="Delivery Location" value={form.deliveryLocation} onChange={e => setForm({ ...form, deliveryLocation: e.target.value })}>
                            {districts.map(d => <MenuItem key={d} value={d}>{d}</MenuItem>)}
                        </TextField>
                    </Grid>
                    {paymentDetailsFields[form.paymentType].map(field => (
                        <Grid item xs={12} md={6} key={field.name}>
                            <TextField
                                type={field.type}
                                fullWidth
                                label={field.label}
                                value={form[field.name]}
                                onChange={e => setForm({ ...form, [field.name]: e.target.value })}
                            />
                        </Grid>
                    ))}
                    <Grid item xs={12}>
                        <TextField fullWidth label="Message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                    </Grid>
                </Grid>
                <Button className="placeOrderBtn" sx={{ mt: 2 }} variant="contained" disabled={!items.length} onClick={submit}>Place Order</Button>
            </form>
        </div>
    );
}
