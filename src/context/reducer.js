export const initialState = {
  id: null,
  first_name: null,
  last_name: null,
  phone: null,
  avatar: null,
  referral_code: null,
  balance: 0,
  round: 0,
  token: 0,
  point: 0,
  bank_name: null,
  account_holder_name: null,
  account_number: null,
  hasFinishedCurrentRound: null,
};

export const actionTypes = {
  SET_USER: "SET_USER",
  UPDATE_USER: "UPDATE_USER",
  FINISH_ROUND: "FINISH_ROUND",
};

const reducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_USER:
      return {
        ...state,
        id: action.id,
        first_name: action.first_name,
        last_name: action.last_name,
        phone: action.phone,
        avatar: action.avatar,
        referral_code: action.referral_code,
        balance: action.balance,
        round: action.round,
        point: action.point,
        token: action.token,
        bank_name: action.bank_name,
        account_holder_name: action.account_holder_name,
        account_number: action.account_number,
        hasFinishedCurrentRound: action.hasFinishedCurrentRound,
      };
    case actionTypes.UPDATE_USER:
      return {
        ...state,
        first_name: action.first_name,
        last_name: action.last_name,
        phone: action.phone,
        bank_name: action.bank_name,
        account_holder_name: action.account_holder_name,
        account_number: action.account_number,
      };
    case action.FINISH_ROUND:
      return {
        ...state,
        hasFinishedCurrentRound: action.hasFinishedCurrentRound,
      };
    default:
      return state;
  }
};

export default reducer;
