import { useStore } from "../store/StoreProvider"

export default function StoreCounter(props) {

    const [store, dispatch] = useStore();

    const handleIncrement = () => {
        dispatch({
            type:'increment-count'
        })
    }

    return (
        <div>
            <button onClick={() => handleIncrement()}>Increment</button>
            <button onClick={() => handleDecrement()}>Decrement</button>
            {store.counterValue}
        </div>
    )
}