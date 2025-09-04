import { UserActionTypes } from '../contants/userActions';

interface AuthState {
  isAuthenticated: boolean;
  loading: boolean;
  user: any | null;
  error: any | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  loading: false,
  user: null,
  error: null,
};

export const authReducer = (state = initialState, action: any): AuthState => {
  switch (action.type) {
    case UserActionTypes.USER_LOGIN_STARTED:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case UserActionTypes.USER_LOGIN_SUCCESS:
      return {
        ...state,
        isAuthenticated: true,
        loading: false,
        user: action.user,
        error: null,
      };
    case UserActionTypes.USER_LOGIN_FAILURE:
      return {
        ...state,
        isAuthenticated: false,
        loading: false,
        error: action.error,
      };
    case UserActionTypes.USER_LOGOUT_SUCCESS:
      return {
        ...initialState,
      };
    default:
      return state;
  }
};