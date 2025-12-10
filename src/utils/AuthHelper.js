import Cookies from 'universal-cookie';
import { STORAGE } from '../constants';
import { getLocalStorageObject } from '../utils/utility';

const cookie = new Cookies();
export default {
  isLogin: () => {
    // if (cookie.get(STORAGE.USER_TOKEN) && getLocalStorageObject(STORAGE.USER_INFO) && getLocalStorageObject(STORAGE.MENU_PERMISSION)) {
    //   return true;
    // }

    if (getLocalStorageObject('token')) {
      return true;
    }
    return false;
  },
  setToken: (token) => {
    cookie.set(STORAGE.USER_TOKEN, token);
  },
  getToken: () => {
    return cookie.get(STORAGE.USER_TOKEN);
  },
  getUserInfomation: () => {
    return getLocalStorageObject(STORAGE.USER_INFO);
  },
  setUserInfomation: (userInfomation) => {
    localStorage.setItem(STORAGE.USER_INFO, JSON.stringify(userInfomation));
  },
  setLogin(token, userInfomation) {
    this.setToken(token);
    this.setUserInfomation(userInfomation);
  },
  logout: () => {
    localStorage.clear();
    cookie.remove(STORAGE.USER_TOKEN, { path: '/' });
  }
};
