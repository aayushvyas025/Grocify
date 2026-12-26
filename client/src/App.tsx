import { Toaster } from "react-hot-toast";
import MainRoutes from "./routes/MainRoutes";

function App() {
  return (
    <>
      <MainRoutes />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1B3022",
            color: "#fff",
            borderRadius: "12px",
            fontSize: "14px",
          },
        }}
        reverseOrder={false}
      />
    </>
  );
}

export default App;
