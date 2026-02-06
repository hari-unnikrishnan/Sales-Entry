import { Provider } from 'react-redux';
import { store } from './store/store';
import SalesEntry from './pages/SalesEntry';
import './App.css'

function App() {
  return (
    <Provider store={store}>
      <SalesEntry />
    </Provider>
  )
}

export default App
