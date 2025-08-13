import {useState} from 'react';

function Greeting(props) {
    return <h2>Hello, {props.name}!</h2>;
}

function Counter() {
    const [count, setCount] = useState(0);
    const increment = () => {setCount(count + 1);}
    const reset = () => {setCount(0);};

    return (
        <div>
            <p>Current count: {count}</p>
            <button onClick={increment}>Increase</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

function App() {
    return (
        <div style={{textAlign: 'center', marginTop: '2rem'}}>
            <Greeting name="React Learner"/>
            <Counter/>
        </div>
    );
}

export default App;