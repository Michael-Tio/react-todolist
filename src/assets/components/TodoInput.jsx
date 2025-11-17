function TodoInput( {value, onSend, onChange} ) {
  return (
    <div className="flex flex-row justify-center mb-5">
      <input
        className="w-full bg-white border border-gray-400 rounded-sm px-2 py-2 focus:outline-none"
        type="text"
        placeholder="Add a new task..."
        enterKeyHint="send"
        onChange={onChange}
        value={value}
      />
      <button onClick={onSend}>
        <PaperAirplaneIcon className="h-8 ml-2 w-8 text-[#32965D] hover:cursor-pointer hidden sm:inline-block" />
      </button>
    </div>
  );
}

export default TodoInput;
