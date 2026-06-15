import axios from "axios";

export const getQuestions = () => {
  const res = axios.get("https://opentdb.com/api.php?amount=10");
  return res;
};
