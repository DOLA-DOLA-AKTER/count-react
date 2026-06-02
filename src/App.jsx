import Counter from "./Components/Counter";
import CounterProvider from "./Components/CounterProvider";

function App() {
  return (
    <CounterProvider>
      <Counter/>
    </CounterProvider>
  );
}

export default App;