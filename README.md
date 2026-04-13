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

* Register / Login using JWT
* Role-based system:

  * Admin
  * ProductOwner
  * User

---

## 🛍️ Products & Categories

* Admin:

  * Add Categories
* ProductOwner:

  * Add Products
  * View only their products
* Users:

  * View all products
  * Filter by category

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

## Products

* GET `/api/products`
* GET `/api/products?categoryId=1`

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

* Orders system
* Payment integration
* UI enhancements

---

🔥 Developed as a full-stack learning project.
