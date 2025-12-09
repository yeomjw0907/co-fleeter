export interface IEmailTemplate {
  from: string;
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export abstract class EmailService {
  abstract send(data: IEmailTemplate): Promise<void>;
}
