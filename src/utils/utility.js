// import * as aesjs from 'aes-js';
import {
  LSK_CURRENT_LANG,
  DEFAULT_LANG
} from '../constants';
import { USER_AUTHORITIES, USER_ROLES, USER_TYPES } from '../constants';

/**
 * Update Object with deep copy object
 * @param oldObject
 * @param updatedProperties
 * @return {{}}
 */
export const updateObject = (oldObject, updatedProperties) => {
  return {
    ...oldObject,
    ...updatedProperties
  };
};

/**
 * Check Validate form
 * @param value
 * @param rules
 * @return {boolean}
 */
export const checkValidity = (value, rules) => {
  let isValid = true;
  if (!rules) {
    return true;
  }

  if (rules.required) {
    isValid = value.trim() !== '' && isValid;
  }

  if (rules.minLength) {
    isValid = value.length >= rules.minLength && isValid;
  }

  if (rules.maxLength) {
    isValid = value.length <= rules.maxLength && isValid;
  }

  if (rules.isEmail) {
    // eslint-disable-next-line
    const pattern = /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;
    const result = value.match(pattern);
    isValid = result && result.length === 1 && result[0] === value && isValid;
  }

  if (rules.isNumeric) {
    const pattern = /^\d+$/;
    isValid = pattern.test(value) && isValid;
  }

  if (rules.hasUpperCase) {
    // eslint-disable-next-line
    const pattern = /[A-Z]/;
    isValid = pattern.test(value) && isValid;
  }

  if (rules.isPassword) {
    // eslint-disable-next-line
    const pattern = /(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])[#@£$-\/:-?{-~!"^_`\[\]a-zA-Z0-9]/;
    isValid = pattern.test(value) && isValid;
  }

  if (rules.hasSpecialCharacter) {
    // eslint-disable-next-line
    const pattern = /[ !@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;
    isValid = pattern.test(value) && isValid;
  }

  return isValid;
};

export const formatUserRoles = (userRole, translate) => {
  switch (userRole) {
    case USER_ROLES.ROLE_ADMIN:
    case USER_ROLES.ROLE_IO_ADMIN_READWRITE:
    case USER_ROLES.ROLE_COMPANY_USER_READWRITE:
    case USER_ROLES.ROLE_END_USER_READWRITE:
      return translate('userManagement.authorityToWrite');
    case USER_ROLES.ROLE_IO_ADMIN_READONLY:
    case USER_ROLES.ROLE_COMPANY_USER_READONLY:
    case USER_ROLES.ROLE_END_USER_READONLY:
      return translate('userManagement.authorityToRead');
    default:
      return userRole;
  }
};

const checkTitle = title => {
  const linkReportProcessing = ['/processing-status-inquiry'];
  const reportInformation = ['/report-information'];
  const linkReport = [
    '/report-list',
    '/report-list/edit',
    '/report-list/detail',
    '/report-list/create'
  ];
  const linkMyAssign = ['/my-assigned', '/my-assigned/detail'];
  if (
    title.includes(linkReport[0]) ||
    title.includes(linkReport[1]) ||
    title.includes(linkReport[2]) ||
    title.includes(linkReport[3])
  ) {
    return '/report';
  }
  if (title.includes(linkReportProcessing[0])) {
    return '/processing';
  }
  if (title.includes(linkMyAssign[0]) || title.includes(linkMyAssign[1])) {
    return '/my-assign';
  }
  if (title.includes(reportInformation[0])) {
    return '/information';
  }
  return title;
};

export const formatTitle = title => {
  const maptitle = checkTitle(title);
  switch (maptitle) {
    case '/home':
      return '제보 관리';
    case '/system-parameter':
      return '데이터 마스터';
    case '/site':
      return '사이트 관리';
    case '/rule-management':
      return '규칙';
    case '/role-management':
      return '역할';
    case '/user-management':
      return '사용자';
    case '/menu':
      return '메뉴 관리';
    case '/banner-management':
      return '배너 관리';
    case '/log-management':
      return '로그 관리';
    case '/role-management':
      return '역할';
    case '/user-management':
      return '사용자';
    case '/content-management':
      return '콘텐츠 관리';
    case '/report':
      return '제보 목록';
    case '/report-management':
      return '제보 관리';
    case '/my-assign':
      return '내 맡긴 제보';
    case '/processing':
      return '처리현황 조회';
    case '/information':
      return '제보열람기록';
  }
};

export const getUserType = user => {
  if (user.indexOf(USER_ROLES.ROLE_ADMIN) >= 0) {
    return USER_TYPES.ADMIN;
  } else if (user.indexOf(USER_ROLES.ROLE_END_USER) >= 0) {
    return USER_TYPES.END_USER;
  } else {
    return USER_TYPES.COMPANY;
  }
};

export const getUserAuthority = user => {
  switch (user) {
    case USER_ROLES.ROLE_IO_ADMIN_READWRITE:
    case USER_ROLES.ROLE_COMPANY_USER_READWRITE:
    case USER_ROLES.ROLE_END_USER_READWRITE:
      return USER_AUTHORITIES.READ_WRITE;
    default:
      return USER_AUTHORITIES.READONLY;
  }
};

/**
 * Get Default Language
 * @return {string}
 */
export const getDefaultLanguage = () => {
  // Get Language in local storage
  const lang = localStorage.getItem('language');
  if (lang) {
    return lang;
  } else {
    const browserLang = navigator.language.substr(0, 2);
    const defaultLang =
      browserLang === 'jp' || browserLang === 'en' ? browserLang : 'jp';
    localStorage.setItem('language', defaultLang);
    return browserLang;
  }
};

// Secret key
const BIT_128_KEY = [1, 12, 13, 2, 3, 4, 5, 14, 7, 8, 9, 10, 11, 15, 16, 6];

/**
 * Encrypt Data
 * @param value
 * @return {*}
 */
export const encryptData = value => {
  const textBytes = aesjs.utils.utf8.toBytes(value);
  const aesCtr = new aesjs.ModeOfOperation.ctr(
    BIT_128_KEY,
    new aesjs.Counter(5)
  );
  const encryptedBytes = aesCtr.encrypt(textBytes);
  return aesjs.utils.hex.fromBytes(encryptedBytes);
};

/**
 * Set Cookie
 * @param name
 * @param value
 * @param days
 * @param path
 */
export const setCookie = (name, value, days = 0.5, path = '/') => {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie =
    name +
    '=' +
    encryptData(value) +
    ';expires=' +
    expires +
    '; path=' +
    path +
    ';samesite=strict;';
};

/**
 * Decrypt Data
 * @param encryptedHex
 * @return {*}
 */
export const decryptData = encryptedHex => {
  const encryptedBytes = aesjs.utils.hex.toBytes(encryptedHex);
  const aesCtr = new aesjs.ModeOfOperation.ctr(
    BIT_128_KEY,
    new aesjs.Counter(5)
  );
  const decryptedBytes = aesCtr.decrypt(encryptedBytes);
  return aesjs.utils.utf8.fromBytes(decryptedBytes);
};

/**
 * Get Cookie
 * @param name
 * @return {string}
 */
export const getCookie = name => {
  return document.cookie.split('; ').reduce((r, v) => {
    const parts = v.split('=');
    return parts[0] === name ? decryptData(parts[1]) : r;
  }, '');
};

/**
 * Delete Cookie
 * @param name
 * @param path
 */
export const deleteCookie = (name, path) => {
  setCookie(name, '', -1, path);
};

/**
 * Format Number
 * @param x
 * @return {string}
 */
export const formatNumber = x => {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export const getSortColumn = column => {
  switch (column) {
    case 'userEmail':
      return 'email';
    case 'companyCode':
      return 'company_code';
    case 'companyName':
      return 'company_name';
    case 'role':
      return 'authority';
    default:
      return column;
  }
};

export const getCurrentLanguage = () => {
  return localStorage.getItem(LSK_CURRENT_LANG) != null
    ? localStorage.getItem(LSK_CURRENT_LANG)
    : DEFAULT_LANG;
};


export const getLocalStorageObject = (itemName, defaultValue = null) => {
  console.log(localStorage);
  let stringValue = localStorage.getItem(itemName);
  if (stringValue && typeof stringValue === 'string' && stringValue.toLowerCase() != 'undefine') {
    return jsonParse(stringValue);
  }
  // console.error(`localStorage key ${itemName} not exist or incorrect value`);
  return defaultValue;
};

export const jsonParse = (jsonString) => {
  try {
    let result = JSON.parse(jsonString);
    return result;
  } catch(err) {
    // console.error(err);
    return null;
  }
};

export const fsParseInt = (value, defaultValue = -1) => {
  try {
    let result = parseInt(value);
    return result;
  } catch(err) {
    console.error(err);
    return defaultValue;
  }
  
};

export const simulate = (element, eventName) => {
    var options = extend(defaultOptions, {});
    var oEvent, eventType = null;

    for (var name in eventMatchers)
    {
        if (eventMatchers[name].test(eventName)) { eventType = name; break; }
    }

    if (!eventType)
        throw new SyntaxError('Only HTMLEvents and MouseEvents interfaces are supported');

    if (document.createEvent)
    {
        oEvent = document.createEvent(eventType);
        if (eventType == 'HTMLEvents')
        {
            oEvent.initEvent(eventName, options.bubbles, options.cancelable);
        }
        else
        {
            oEvent.initMouseEvent(eventName, options.bubbles, options.cancelable, document.defaultView,
            options.button, options.pointerX, options.pointerY, options.pointerX, options.pointerY,
            options.ctrlKey, options.altKey, options.shiftKey, options.metaKey, options.button, element);
        }
        element.dispatchEvent(oEvent);
    }
    else
    {
        options.clientX = options.pointerX;
        options.clientY = options.pointerY;
        var evt = document.createEventObject();
        oEvent = extend(evt, options);
        element.fireEvent('on' + eventName, oEvent);
    }
    return element;
};

function extend(destination, source) {
    for (var property in source)
      destination[property] = source[property];
    return destination;
}

var eventMatchers = {
    'HTMLEvents': /^(?:load|unload|abort|error|select|change|submit|reset|focus|blur|resize|scroll)$/,
    'MouseEvents': /^(?:click|dblclick|mouse(?:down|up|over|move|out))$/
};
var defaultOptions = {
    pointerX: 0,
    pointerY: 0,
    button: 0,
    ctrlKey: false,
    altKey: false,
    shiftKey: false,
    metaKey: false,
    bubbles: true,
    cancelable: true
};
