import { React, useState } from 'react'

function QuizScreen({ data }) {
    const [id, setId] = useState(1);
    const [res, setRes] = useState("quiz");

    function validate(option) {
        if (data[id - 1].options[option] == data[id - 1].answer) {
            setRes("correct");
        } else if (data[id - 1].options[option] !== data[id - 1].answer) {
            setRes("wrong")
        }
    }

    function next(id) {
        var newId = id + 1
        setRes("quiz");
        setId(newId);
    }

    return (
        <div className="card flex relative flex-col bg-amber-950 p-10 rounded-2xl justify-center items-center min-h-64 w-1/2" >
            <h1>{data[id - 1].id}) {data[id - 1].question}</h1>
            <button onClick={() => validate(0)}>{data[id - 1].options[0]}</button>
            <button onClick={() => validate(1)}>{data[id - 1].options[1]}</button>
            <button onClick={() => validate(2)}>{data[id - 1].options[2]}</button>
            <button onClick={() => validate(3)}>{data[id - 1].options[3]}</button>
            {res == "correct" && <div><p>correct</p><button onClick={() => next(id)}>next</button></div>}
            {res == "wrong" && <p>Wrong!</p>}
            {res == "quiz" && <p>...</p>}
        </ div>
    )
}
export default QuizScreen;