# 🛒 E-Commerce Full Stack Application

This is a full-stack e-commerce application built using:

* 🔧 ASP.NET Core Web API (Backend)
* 🎨 Angular (Frontend)

---

# 📁 Project Structure

```
backend/   → ASP.NET Core API  
frontend/  → Angular App  
```

---

# 🚀 Features

## 🔐 Authentication

- Register / Login using JWT
- Role-based access control

---

## 👥 Roles and Permissions

### Administrator (Admin)
Manages product categories. Future enhancements will grant full system control.

### Product Owner
Creates and manages products. Access is limited to their own products only.  
*(Cart functionality is not available for this role.)*

### User
Browses products and filters by category.  
Has a personal cart with:
- Item-level subtotal  
- Overall total  
- Ability to increase, decrease, or remove items
  
## 🛍️ Products & Categories

- Admin: Manage categories  
- Product Owner: Manage own products  
- Users: Browse and filter products

---

## 🛒 Cart System

* Each user has one cart
* Add product to cart
* Update quantity
* Remove items
* View total price

---

# ⚙️ Backend Setup

1. Open `backend` folder in Visual Studio

2. Update connection string in:

```
appsettings.json
```

3. Run migration:

```
Update-Database
```

4. Run the project

Swagger:

```
https://localhost:7183/swagger
```

---

# 🌐 Frontend Setup

1. Open `frontend` folder

2. Install dependencies:

```
npm install
```

3. Run app:

```
ng serve
```

4. Open:

```
http://localhost:4200
```

---

# 🔗 API Summary

## Auth

* POST `/api/auth/login`
* POST `/api/auth/register`
## Categories

* POST `/api/Categories`
* GET `/api/Categories` => to get list of categories used in dropdown .
* Delete `/api/Categories?categoryId=1`
## Products
* GET `/api/products?categoryId=1`=> to return all product for user role
* GET `/api/products/my-products?categoryId=1` => to return all products for ProductOwner role
## Cart

* POST `/api/cart/add`
* GET `/api/cart`
* PUT `/api/cart/update`

---

# 👤 Test Credentials

```
Admin:
username: admin
password: 123456

ProductOwner:
username: owner1
password: 123456

User:
username: user1
password: 123456
```

---

# 🧠 Notes

* API responses follow:

```
{
  status,
  message,
  data,
  errors
}
```

* JWT token is required for secured endpoints

---

# 🚀 Future Improvements

Checkout & Orders System
Pagination & Search
Refresh Tokens
Wishlist Feature
Payment Integration

---

🔥 Developed as a full-stack learning project.
