import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import productRouter from "./router/product.routes"
import wishlistRouter from "./router/wishlist.routes"
import cartRouter from "./router/cart.routes"
import { searchProducts } from "./controller/search.controller"
import searchRouter from "./router/search.routes"

dotenv.config()
const PORT = process.env.PORT || 3000

const app = express()

app.use(cors())
app.use(express.json())

/// ROUTER
app.use(productRouter)
app.use(wishlistRouter)
app.use(cartRouter)
app.use(searchRouter)

app.listen(PORT, () => {
    console.log(`Server is running at: ${PORT}`)
})