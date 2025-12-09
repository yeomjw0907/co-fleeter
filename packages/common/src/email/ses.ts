import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { config } from '../config.js';
import { EmailService, IEmailTemplate } from './email.service.js';

export class SESService implements EmailService {
  private readonly client;
  constructor() {
    this.client = new SESv2Client({ region: config.EMAIL_REGION });
  }

  async send({ from, to, subject, text, html }: IEmailTemplate): Promise<void> {
    const sendEmailCommand = new SendEmailCommand({
      Destination: { ToAddresses: [to] },
      Content: {
        Simple: {
          Subject: { Charset: 'UTF-8', Data: subject },
          Body: { Text: { Charset: 'UTF-8', Data: text }, Html: html ? { Charset: 'UTF-8', Data: html } : undefined },
        },
      },
      FromEmailAddress: from,
    });

    await this.client.send(sendEmailCommand);
  }
}
