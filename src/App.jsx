import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Card";
import { FaSearch } from "react-icons/fa";
import Details from "./Details";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [searchOpn, setSearch] = useState(false);
  async function fetchUsers() {
    await axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <div className="container">
      <header>
        <h1>Nombre d'utilisateurs: {users.length} </h1>
        <h1 className="search-icon" onClick={() => setSearch(true)}>
          Details
          <FaSearch />
        </h1>
      </header>

      <div className="container-cards">
        {users.map((item) => {
          return <Card key={item.id} info={item} />;
        })}
      </div>
      {searchOpn ? <Details close={setSearch} /> : null}
    </div>
  );
}

export default App;
