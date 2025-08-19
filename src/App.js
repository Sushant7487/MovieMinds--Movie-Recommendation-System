import { Provider } from "react-redux";
import Body from "./components/Body";
import appStore from "./utils/appStore";

// 🔥 Add these lines:
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <Provider store={appStore}>
      <Body />
      {/* 👇 Add this ToastContainer below your main component */}
      <ToastContainer position="top-center" autoClose={2000} />
    </Provider>
  );
}

export default App;
