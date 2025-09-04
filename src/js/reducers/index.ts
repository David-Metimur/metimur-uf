import { combineReducers } from 'redux';
import { authReducer } from './authReducer';

const rootReducer = combineReducers({
  auth: authReducer,
  // Agrega otros reductores aquí si los necesitas
  // por ejemplo: products: productsReducer
});

export default rootReducer;