
import BecomeSeller from "../features/admin/components/BecomeSeller/BecomeSeller";
import YourOrders from "../features/admin/components/Your Orders/YourOrders";
import Admin from "../features/admin/pages/Admin";
import Login from "../features/auth/pages/login/Login";
import Register from "../features/auth/pages/register/Register";
import Cart from "../features/cart/Cart";
import Home from "../features/home/pages/Home";
import PaymentGateway from "../features/payments/PaymentGateway";
import PaymentSuccess from "../features/payments/PaymentSuccess";
import AllProducts from "../features/products/pages/AllProducts/AllProducts";
import ProductDetails from "../features/products/pages/ProductDetails";
import SearchPage from "../features/SearchPage/SearchPage";

const routes = [
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        path: "/cart",
        element: <Cart />
    },
    {
        path: "/account",
        element: <Admin />
    },
    {
        path: "/becomeSeller",
        element: <BecomeSeller />
    },
    {
        path: "/product/:id",
        element: <ProductDetails />
    },
    {
        path: "/search_page",
        element: <SearchPage />
    },
    {
        path: "/product",
        element: <AllProducts />
    },
    {
        path: "/payment",
        element: <PaymentGateway />
    },
    {
        path:"/payment-success",
        element:<PaymentSuccess />
    }
    
];

export default routes;