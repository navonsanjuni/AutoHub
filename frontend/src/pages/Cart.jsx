import React from 'react';
import './Cart.css';
import { useSelector, useDispatch } from 'react-redux';
import { List, ListItem, ListItemText, IconButton, Typography, Button } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { removeFromCart, clearCart } from '../features/cart/cartSlice.js';
import { Link } from 'react-router-dom';


export default function Cart() {
    const items = useSelector(s => s.cart.items);
    const dispatch = useDispatch();
    const total = items.reduce((n, i) => n + i.car.price * i.quantity, 0);
    return (
        <div className="cartPage">
            <div className="cartTitle">Your Cart</div>
            <List className="cartList">
                {items.map(i => (
                    <ListItem className="cartItem" key={i.car._id} secondaryAction={<IconButton edge="end" onClick={() => dispatch(removeFromCart(i.car._id))}><DeleteIcon /></IconButton>}>
                        <img src={i.car.image} alt={i.car.name} style={{ width: 80, marginRight: 16, borderRadius: 8 }} />
                        <ListItemText
                            primary={
                                <>
                                    <strong>{i.car.name}</strong> <span style={{ color: '#888' }}>({i.car.brand}, {i.car.year})</span>
                                </>
                            }
                            secondary={
                                <>
                                    <span>Transmission: {i.car.transmission} | Body: {i.car.body}</span><br />
                                    <span>${i.car.price.toLocaleString()} × {i.quantity}</span>
                                </>
                            }
                        />
                    </ListItem>
                ))}
            </List>
            <div className="cartTotal">Total: ${total.toLocaleString()}</div>
            <div className="cartActions">
                <Button sx={{ mr: 1 }} variant="outlined" onClick={() => dispatch(clearCart())}>Clear</Button>
                <Button className="checkoutBtn" variant="contained" component={Link} to="/checkout">Checkout</Button>
            </div>
          
        </div>
    );
}