import { useEffect } from "react";
import ProductList from "./product-list";

export default function UseEffectDemo(props) {

    useEffect(() => {
        console.log('inside useEffect');

        // async function funcName(){}
        const callPizzaPromise = async () => {
            try {
                const res = await pizzaPromise;
                console.log('result: ', res);
                // Handle the result
                // 100 lines of code

            } catch(err) {
                console.log('error: ', err);
            }
        }

        // pizzaPromise
        //     .then((res) => {
        //         console.log('result: ', res);
        //         // Handle the result
        //         // 100 lines of code
        //     })
        //     .catch(err => {
        //         console.log('error: ', err);
        //     })

        callPizzaPromise();
        console.log('after calling the promise');
        
    }, [])

    console.log('rendering...');
    return (
        <div>
            <h1>Welcome to Promises and UseEffect</h1>
            <ProductList />
        </div>
    )
}

const isDoughAvailable = false;

const pizzaPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        if(isDoughAvailable) {
            resolve("Here's your pizza! Enjoyy!!");
        } else {
            reject("Sorry! we dont' have dough... So no Pizza");
        }
    }, 5000)
});