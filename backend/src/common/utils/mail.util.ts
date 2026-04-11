import * as nodemailer from 'nodemailer';
import { Logger } from '@nestjs/common';

export class MailUtil {
  private static readonly logger = new Logger(MailUtil.name);

  static async sendPasswordResetEmail(email: string, code: string) {
    const host = process.env.MAIL_HOST || 'localhost';
    const port = parseInt(process.env.MAIL_PORT || '1025', 10);
    const from = process.env.MAIL_FROM || 'forum@example.com';

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: false,
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mailOptions = {
      from,
      to: email,
      subject: 'Código de Recuperação de Senha - Fórum',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; text-align: center;">
          <h2 style="color: #333;">Recuperação de Senha</h2>
          <p>Use o código abaixo para redefinir sua senha:</p>
          <div style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #007bff; padding: 20px; background-color: #f8f9fa; border-radius: 8px; display: inline-block;">
            ${code}
          </div>
          <p style="margin-top: 20px; font-size: 0.9em; color: #666;">Se você não solicitou isso, ignore este e-mail.</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 0.8em; color: #999;">O código expira em 1 hora.</p>
        </div>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      this.logger.log(`Password reset email sent to ${email}`);
    } catch (error) {
      this.logger.error(`Failed to send password reset email to ${email}`, error);
      throw error;
    }
  }

  static async sendTestEmail(email: string) {
    const host = process.env.MAIL_HOST || 'localhost';
    const port = parseInt(process.env.MAIL_PORT || '1025', 10);
    const from = process.env.MAIL_FROM || 'forum@example.com';

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: false,
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mailOptions = {
      from,
      to: email,
      subject: 'E-mail de Teste - Fórum',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; text-align: center;">
          <h2 style="color: #333;">Configuração Confirmada! 🚀</h2>
          <p>O servidor de e-mail do seu Fórum está configurado e enviando mensagens corretamente.</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 0.8em; color: #999;">Este é um e-mail de teste gerado pela API.</p>
        </div>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      this.logger.log(`Test email sent to ${email}`);
    } catch (error) {
      this.logger.error(`Failed to send test email to ${email}`, error);
      throw error;
    }
  }
}
