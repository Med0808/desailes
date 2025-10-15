import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage/index.js';
import { combineReducers } from '@reduxjs/toolkit';
import cartReducer from './cartSlice.js';

// Persist configuration for cart
const cartPersistConfig = {
  key: 'cart',
  storage,
  whitelist: ['items'] // Only persist the items array
};

// Root reducer
const rootReducer = combineReducers({
  cart: persistReducer(cartPersistConfig, cartReducer)
});

// Create store
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE']
      }
    })
});

// Create persistor
export const persistor = persistStore(store);
