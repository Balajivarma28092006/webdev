import React , {useState} from "react";

function SimpleListApp() {
    const [item, setItems] = useState(['']);
    const [inputValue, setInputValue] = useState('');

    const handleInput = (e) => {
        setInputValue(e.target.value);
    };

    const handleAddItem = (e) => {
        e.preventDefault();
        if(inputValue.trim() === '') return;

        setItems([...item, inputValue]);
        setInputValue('');
    };

    return (
        <>
            <div style={{padding: '20px', fontFamily: 'Arial'}}>
                <h2>Simple list</h2>

                {/*form on submit*/}
                <form onSubmit={handleAddItem}>
                    <input
                        type="text"
                        value = {inputValue}
                        onChange={handleInput}
                    />
                    <button type="submit">Add Item</button>
                </form>

                <ul>
                    {item.map((ite, index) => (
                        <li key={index}>{ite}</li>
                    ))}
                </ul>
            </div>
        </>
    );
}

export default SimpleListApp;