import { useState } from 'react';

export default function Counter() {

    // const arr = useState();
    // const count = arr[0];
    // const setCount = arr[1];

    const initialState = {
        count: 0,
        text: undefined
    }
    const [state, setState] = useState(initialState);

    // const [count, setCount] = useState(0);
    // const [text, setText] = useState();

    const handleClick = () => {
        setState({
            ...state, 
            count: state.count + 1
        });
        
        // const newState = {state};
        // newState.count = state.count + 1
        // setState(newState);
    }

    const onTextChange = (text) => {
        setState({
            ...state,
            text
        });
    }

    return (
        <div>
            <button onClick={() => handleClick()} >Click Me!</button>
            <p>You Clicked me {state.count}  times</p>
            <input type='text'
                onChange={({
                    target: {
                        value
                    } = {}
                }) => onTextChange(value)} />
            <p>{state.text}</p>
        </div>
    )
}