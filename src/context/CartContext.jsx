import { createContext, useContext, useMemo,useState } from "react";

const CartContext = createContext(null);

export function CartProvider({children}){
    const [items, setItems] = useState([]);
    const addToCart = (product) => {
        setItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.productId === product.id
        );
        if (existingItem){
            return currentItems.map((item)=>item.productId === product.id
        ?{...item,quantity:item.quantity + 1}
     : item
    );
        }
        return [
            ...currentItems,
            {
            productId : product.id,
            name : product.name,
            price : product.price,
            imageUrl : product.imageUrl ?? null,
            vendorId : product.vendorId,
            vendorName : product.vendorName ?? null,
            quantity : 1,
        }
        ];
        });
    };

    const removeFromCart = (productId) =>{
        setItems((currentItems) => currentItems.filter((item)=>item.productId !=productId)
    );
    };

    const updateQuantity = (productId , quantity) =>{
        if (quantity < 1){
            removeFromCart(productId);
            return;
        }
        setItems((currentItems)=>currentItems.map((item)=>item.productId === productId
    ? { ...item,quantity}
    : item
    )
    );
    };

    const clearCart = () => setItems([]);
    const itemCount = useMemo(
        () => items.reduce((total ,item) => total + item.quantity ,0),
        [items]
    );
    const subtotal = useMemo(
        () => items.reduce(
            (total ,item) => total + item.price * item.quantity,0
        ),
        [items]
    );

    const value = {items,addToCart,removeFromCart,updateQuantity,clearCart,itemCount,subtotal,};

    return (
        <CartContext.Provider value = {value}>
            {children}
        </CartContext.Provider>
    );}


    export function useCart(){
        const context = useContext(CartContext);
        if (!context){
            throw new Error("useCart must be within a CartProvider");
        }
        return context;
    }
    
