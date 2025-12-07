import React, { useEffect, useState ,useRef} from "react";

function App() {
  const [input, setInput] = useState("");
  const [items, setitems] = useState([]);
  const[showmore,setshowmore]=useState(false);
  const firstRender = useRef(true);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todoitem"));
    if (saved) setitems(saved);
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    localStorage.setItem("todoitem", JSON.stringify(items));
  }, [items]);

  const additem = () => {
    if (input.trim() === "") return;
    setitems([...items, input]);
    setInput("");
  };
  const deleteItem = (index) => {
    setitems(items.filter((item, idx) => idx !== index));
  };

  const firstfour=items.slice(0,4);
  const remeaining=items.slice(4);

  return (
    <>
      <div className="container">
        <div className="box">
          <form action="">
            <div className="input-group">
              <input
                type="search"
                className="myInput"
                placeholder="add list"
                value={input}
                onChange={(event) => setInput(event.target.value)}
              />
              <button type="button" className="btn-add" onClick={additem}>
                Add
              </button>
            </div>
          </form>
          {/* <h1>{input}</h1> */}
          <div className={`list-wraper ${showmore ?"expand":"collapse"}`}>
            {firstfour.map((item, idx) => (
              <div className="checkbox-container" key={idx}>
                <label className="check-lable">
                  <input type="checkbox" name="list-itm" />

                 <span>{item}</span>
                </label>
                <button className="delete-btn" onClick={() => deleteItem(idx)}>
                  Delete
                </button>
              </div>
            ))}

              {/* Show remaining tasks only if showMore=true */}
            {showmore && remeaining.map((item,idx)=>(
                            <div className="checkbox-container" key={idx+4}>
                <label className="check-lable">
                  <input type="checkbox" name="list-itm" />

                  <span>{item}</span>
                </label>
                <button className="delete-btn" onClick={() => deleteItem(idx+4)}>
                  Delete
                </button>
              </div>
           

            ))}

            {remeaining.length>0 && (
              <button onClick={()=>setshowmore(!showmore)}
              >{showmore ?"show less":"show more"}</button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
