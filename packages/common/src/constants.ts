import type { Request } from 'express';
import type { Session } from 'express-session';

export const BUCKET_DIRECTORY = {} as const;
export type TBucketDirectory = (typeof BUCKET_DIRECTORY)[keyof typeof BUCKET_DIRECTORY];

export const TIMESTAMP_FORMAT = 'YYYY-MM-DDTHH:mm:ss.sss';
export const DATE_FORMAT = 'YYYY-MM-DD';

export interface IBaseSession extends Session {
  user_id: number;
}
export interface IUserSession extends IBaseSession {}
export interface IAdminSession extends IBaseSession {}

export interface IBaseRequest extends Request {
  session: IBaseSession;
}
export interface IUserReq extends IBaseRequest {
  session: IUserSession;
}
export interface IAdminReq extends IBaseRequest {
  session: IAdminSession;
}

export const EMAIL_TYPE = {
  REGISTER: 0,
  FIND_PASSWORD: 1,
} as const;
export type TEmailType = (typeof EMAIL_TYPE)[keyof typeof EMAIL_TYPE];

export const ADMIN_CHANNEL = {
  USER: 'user',
  ADMIN: 'admin',
} as const;
export type TAdminChannel = (typeof ADMIN_CHANNEL)[keyof typeof ADMIN_CHANNEL];
