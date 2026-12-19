import React from 'react'

function StartScreen({ username, onStartQuiz }) {
    return (
        <div className="card flex relative flex-col bg-amber-950 p-10 rounded-2xl justify-center items-center min-h-64 w-1/2">
            <h1 className='px-4 py-1 border-2 border-amber-900 rounded-full text-center w-fit font-extrabold text-white bg-amber-900/30 m-5 absolute top-2'>QUIZ APP</h1>
            <p className='font-verdana text-2xl text-white '>This is what you were looking for, {username.toUpperCase()}!</p>
            <button className='m-2 my-5 absolute bottom-2 text-white text-bold border p-2 rounded-full px-4 bg-gray-800 active:bg-black hover:bg-gray-900' onClick={onStartQuiz}>Start the Quiz</button>
        </div>
    );
}

export default StartScreen