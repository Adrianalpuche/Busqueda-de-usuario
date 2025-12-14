import UserList from "./components/UserList.tsx";
import "./css/tailswind.css";
import "./App.css";

function App() {
  return (
    <>
      <div className="w-full max-w-3/4  rounded  shadow-lg bg-zinc-800 shadow-cyan-100 flex justify-center m-auto ">
        <UserList />
      </div>
    </>
  );
}

export default App;
