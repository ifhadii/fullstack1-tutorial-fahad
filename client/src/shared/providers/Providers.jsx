import { Provider } from 'react-redux';
import { store } from '@states/store';
import RouteProvider from "./RouteProvider"

const Providers = () => {
  return (
    <Provider store={store}>
      <RouteProvider />
    </Provider>
  )
}

export default Providers
