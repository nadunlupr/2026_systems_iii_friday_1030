export const initialState = {
    counterValue: 0
}

export const reducer = (state, action) => {
    switch(action.type) {
        case "increment-count": 
            return {
                ...state,
                counterValue: state.counterValue + 1
            }
        case "decrement-count":
            return {
                ...state,
                counterValue: state.counterValue - 1
            }
        default:
            return {...state}
    }
}