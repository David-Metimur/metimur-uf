import { ActionTypes } from "../contants/action";
import { AppDispatch } from "../store";
import getToken from "@/src/helpers/auth";

const getConfig = () => {
  return {
    headers: {
      Authorization: `Bearer ${getToken()}`,
      'content-type': 'multipart/form-data',
    },
  };
};

export const showCorporatives = () => {
  return async (dispatch: AppDispatch) => {
    dispatch({ type: ActionTypes.GET_CORPORATIVE_STARTED });
    try {
      const response = await fetch('https://api.dev.metimur.mx/api/corporatives', getConfig());
      const data = await response.json();
      dispatch({ type: ActionTypes.GET_CORPORATIVE_SUCCESS, payload: data });
    } catch (error) {
      dispatch({ type: ActionTypes.GET_CORPORATIVE_FAILURE, payload: error });
    };
  };
};
