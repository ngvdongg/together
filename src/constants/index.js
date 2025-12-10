// URL Config PRODUCTION
import env from '../utils/Environment';
const basePath = window.location.protocol + '//' + window.location.hostname;
// export const API_SERVER = env.getConfig(env.API_URL) ? env.getConfig(env.API_URL) : basePath;
// export const ADDRES_KEY = env.getConfig(env.ADDRESS_KEY);
// export const VENDOR_API_SERVER = env.getConfig(env.VENDOR_API_URL) ? env.getConfig(env.VENDOR_API_URL) : basePath;

// export const API_ADDRESS = 'https://www.juso.go.kr/addrlink/addrLinkApiJsonp.do';
// export const API_SERVER_URL = `${API_SERVER}admin-api/admin/`;
// export const API_SERVER_URL_COMMON = `${API_SERVER}admin-api/`;
// export const API_SERVER_URL_VENDOR = `${VENDOR_API_SERVER}vendor-api/vendor/`;

export const API_R_400 = 400;
export const API_R_401 = 401;
export const API_R_403 = 403;
export const API_R_404 = 404;
export const API_R_500 = 500;
export const API_R_409 = 409; //Duplicate Error when insert into Database

export const DEFAULT_PAGE_SIZE = 5;
export const DEFAULT_LANG = 'kr';

export class USER_AUTHORITIES { }

export class USER_ROLES { }

export class USER_TYPES { }

//Local store key
export const LSK_CURRENT_LANG = 'LSK_CURRENT_LANG';
export const LSK_CURRENT_SITE_ID = 'LSK_CURRENT_SITE_ID';

export const STORAGE = {
  USER_TOKEN: 'USER_TOKEN',
  USER_INFO: 'USER_INFO',
  MENU_PERMISSION: 'MENU_PERMISSION'
};

export const MESSAGE_TIMEOUT = 2.5;
export const BANNER_URL = '';

export const CREATE_EVENT = {
  DETAIL_EVENT: 'CREATE_DETAIL_EVENT',
  SMS_EVENT: 'CREATE_SMS_EVENT',
  GIFT_EVENT: 'CREATE_GIFT_EVENT',
};

export const VALUE_OF_TYPE = {
  TYPE_REPORT: 'TYPE_REPORT',
  STATUS_REPORT_EN: 'STATUS_REPORT_EN',
  METHOD_REPORT: 'METHOD_REPORT',
  COMPANY_REPORT: 'COMPANY_REPORT',
  CENTER_REPORT: 'CENTER_REPORT',
  TYPE_REPORT: 'TYPE_REPORT',
  PART_REPORT: 'PART_REPORT',
  CATEGORIES_REPORT: 'CATEGORIES_REPORT',
  OCCURE_REPORT: 'OCCURE_REPORT',
  RELATION_REPORT: 'RELATION_REPORT',
  SUBSIDIARY: 'SUBSIDIARY',
  CLASSIFY_ACTION_REPORT: 'CLASSIFY_ACTION_REPORT',
  METHOD_ACTION_REPORT: 'METHOD_ACTION_REPORT',
  STATUS_ACTION_REPORT: 'STATUS_ACTION_REPORT'
};

export const ROLES = {
  ADMINISTRATOR_MASTER: 'ROLE_ADMIN_MASTER',
  ADMINISTRATOR: 'ROLE_ADMIN',
  AUDITOR: 'ROLE_AUDITOR',
  PIC: 'ROLE_PIC'
};

export const STATUS = {
  ALL: 'All',
  ACTIVE: '활성',
  INACTIVE: '비활성',
  WAIT_FOR_APPROVED: '승인 대기',
  REJECTED: '거부'
};

export const STATUS_EVENT = {
  ALL: 'All',
  NEW: '신규',
  REJECTED: '반려',
  APPROVED: '승인',
  PUBLISHED: '게시됨',
  EXPIRED: '종료'
};

export const REPORT_STATUS = {
  NEW: '미확인', //1
  ON_PROCESSING: '결재중', //2
  TRANFER: '처리이관', //3
  DELIGATED: '이관', //4
  PROCESSING_COMPLETED: '처리완료', //5
  COMPLETED: '완료' //6
};

export const GROUP_M_A_P = [
  ROLES.ADMINISTRATOR_MASTER,
  ROLES.ADMINISTRATOR,
  ROLES.AUDITOR
];

export const RULES = {
  DATA_MASTER_MANAGEMENT: 'Data Master Management',
  SITE_MANAGEMENT: 'Site Management',
  CREATE_SITE_MANAGEMENT: 'Create Site Management',
  EDIT_SITE_MANAGEMENT: 'Edit Site Management',
  ACTIVE_SITE_MANAGEMENT: 'Active Site Management',
  GENERAL_CONTENT_MANAGEMENT: 'General Content Management',
  GENERAL_CONTENT_SEARCHING: 'General Content Searching',
  REPORT_MANAGEMENT_FOR_ADMIN: 'Report Management for Admin',
  REPORT_MANAGEMENT_FOR_PIC: 'Reoprt Management for PIC',
  MENU_MANAGEMENT: 'Menu Management',
  BANNER_MANAGEMENT: 'Banner Management',
  LOG_MANAGEMENT: 'Log Management',
  RULE_MANAGEMENT: 'Rule Management',
  ROLE_MANAGEMENT: 'Role Management',
  USER_MANAGEMENT: 'User Management',
  CREATE_USER: 'Create User',
  EDIT_USER: 'Edit User',
  DASHBOARD: 'Dashboard'
};

export const PERMISSIONMATRIX = {
  //----------------------------- Administrator Master || Administrator Subsidiary || Auditor || PIC
  [RULES.DATA_MASTER_MANAGEMENT]: [true, true, false, false],
  [RULES.SITE_MANAGEMENT]: [true, true, false, false],
  [RULES.CREATE_SITE_MANAGEMENT]: [true, false, false, false],
  [RULES.EDIT_SITE_MANAGEMENT]: [true, false, false, false],
  [RULES.ACTIVE_SITE_MANAGEMENT]: [true, false, false, false],
  [RULES.GENERAL_CONTENT_MANAGEMENT]: [true, true, true, false],
  [RULES.GENERAL_CONTENT_SEARCHING]: [true, true, true, false],
  [RULES.REPORT_MANAGEMENT_FOR_ADMIN]: [true, true, true, false],
  [RULES.REPORT_MANAGEMENT_FOR_PIC]: [true, true, false, true],
  [RULES.MENU_MANAGEMENT]: [true, true, true, false],
  [RULES.BANNER_MANAGEMENT]: [true, true, false, false],
  [RULES.LOG_MANAGEMENT]: [true, true, false, false],
  [RULES.RULE_MANAGEMENT]: [true, true, false, false],
  [RULES.ROLE_MANAGEMENT]: [true, true, false, false],
  [RULES.USER_MANAGEMENT]: [true, true, true, false],
  [RULES.CREATE_USER]: [true, true, false, false],
  [RULES.EDIT_USER]: [true, true, false, false],
  [RULES.DASHBOARD]: [true, true, true, false]
};
export const ROLE_KEYS = {
  [ROLES.ADMINISTRATOR_MASTER]: 0,
  [ROLES.ADMINISTRATOR]: 1,
  [ROLES.AUDITOR]: 2,
  [ROLES.PIC]: 3
};
export const GBSize = 1073741824;
export const MBSize = 1048576;

export const commonRefresh = 'COMMON_CODE_REFRESH';
