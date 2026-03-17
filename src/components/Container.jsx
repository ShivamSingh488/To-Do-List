
function Container(props) {
  return (
    <div className="bg-gradient-to-b from-blue-300 to-blue-700 w-full flex justify-center  bg#f3f4f6 min-h-screen items-start m-0 overflow-x-hidden ">
    <div className="overflow-x-hidden h-[90vh]  inline-block mt-7  bg-gradient-to-b from-blue-400 to-blue-500 shadow-lg rounded-lg pl-10 pr-10 pb-10">{props.children}</div>
    </div>
  )
}

export default Container         