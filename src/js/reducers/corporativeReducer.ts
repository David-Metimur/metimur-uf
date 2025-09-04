import { ActionTypes } from "../contants/action";

interface CorporativeState {
  loading: boolean;
  data: any[];
  error: string | null;
}

const initialState: CorporativeState = {
  loading: false,
  data: [],
  error: null,
};

export const corporativeReducer = (state = initialState, action: any): CorporativeState => {
  switch (action.type) {
    case ActionTypes.GET_CORPORATIVE_STARTED:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case ActionTypes.GET_CORPORATIVE_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
      };
    case ActionTypes.GET_CORPORATIVE_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default corporativeReducer;