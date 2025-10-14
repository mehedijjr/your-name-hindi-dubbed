import { resolve } from "path";
import { defineconfig } from "vite";

export default defineconfig {
    build: {
        rollupOptions: {
            input: {
                main: resolve("__dirname, index.html");
                second: resolve("__dirname, second.html");
                third: resolve("__dirname, third.html");
                four: resolve("__dirname, four.html");
                style: resolve("__dirname, style.css");
            }
        }
    }
}