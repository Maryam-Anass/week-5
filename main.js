// This route is set up to recieve an ID and a SECRET from the URL
import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import { getProduct } from "file:///D:/Starter/products.js";

const app = express();
dotenv.config();
app.use(helmet());

const { PORT, DISCOUNT_SECRET } = process.env;
app.get("/product/:id/:userSecret", async (req, res) => {
    try{
        // req.params is a special object that holds the URL data
        const { id, userSecret } = req.params;
        const product = await getProduct(id);

        if (userSecret === DISCOUNT_SECRET) {
            res.send(
                `ADMIN UNLOCKED: ${product.name} is yours for $${product.discount}!`,
            );
        }else{
            res.send(
                `GUEST VIEW: ${product.name} is $${product.price}. (Secret Key Incorrect)`,
            );
        }

    } catch (error) {
        res.status(404).send({ error: "Product not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Vault Server is running on port ${PORT}`);
});