import { useState } from 'react'
function ToDoInput({ toDoList, setToDoList }) {
    const [todo, settodo] = useState(null);
    const [date, setDate] = useState("");
    const [checkinputval, setChecksetInputVal] = useState(false);
    const [checkDate, setCheckDate] = useState(false)

    function inputToDo(event) {
        (event.target.value).trim() == "" ? setChecksetInputVal(false) : setChecksetInputVal(true);
        settodo((event.target.value).trim());
    }
    function inputDate(event) {
        (event.target.value) == "" ? setCheckDate(false) : setCheckDate(true);
        setCheckDate(true);
        setDate(event.target.value);
    }
    function addItems() {
        let same = toDoList.some(item => {
            return item.todo == todo && item.date == date
        })
        if (!same) {
            checkDate && checkinputval && setToDoList([...toDoList, { todo, date }]);
        }
    }
    return (
        <div className=' flex  flex-col items-center sm:flex-row  sm:justify-center mt-14 ' >
            <input onChange={(event) => {
                return inputToDo(event);
            }} placeholder="Please Enter your TODO" className=' bg-white sm:w-[400px] w-full border border-brown-100 p-2 w-[400px] mr-2 rounded' type="text" />
            <input onChange={(event) => {
                return inputDate(event);
            }} className='bg-white sm:w-[200px] w-full border border-brown-100 p-2 w-[400px] mr-2 rounded mt-2 sm:mt-0 sm:mr-1' type="date" />
            <button className=' bg-blue-600 sm:w-auto w-full px-5 py-2 border border-brown-100 rounded mt-3 sm:m-0' onClick={addItems}>Add</button>
        </div>
    )
}
export default ToDoInput