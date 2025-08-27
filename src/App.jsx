import Admin from "./components/Admin";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Admin />;
      <Toaster position="top-right" reverseOrder={false} />
    </>
  );
}

export default App;
