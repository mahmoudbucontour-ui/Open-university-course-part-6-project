

function App() {
  return (
    <div>
      <h1>Anecdotes</h1>
      <p>Filter</p> <input type="text" placeholder="Searching for what?"/>
          <p>The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of <br/> the code accounts for the other 90 percent of the develpment time.</p>
         <p>Has 4 votes</p><button>Vote</button>
        <p>Debugging is the twice as hard as writing the code in the first place.Therefore, if you write the code as cleverly as possible,<br /> you are , by defination , not smart enough to debug it.</p>
        <p>Has 0 votes</p><button>Vote</button>
       <h1>Create a new anecdote</h1>
        <input type="text" placeholder="Create new"/>
        <button>Create</button>
    </div>
  )
}

export default App
