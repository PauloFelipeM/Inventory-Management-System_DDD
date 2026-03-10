import { Entity } from "./Entity.js";

type NotificationChannel = "email" | "system";

interface NotificationProps {
  recipient: string;
  channel: NotificationChannel;
  message: string;
  sentAt: Date;
  read: boolean;
}

export class Notification extends Entity<NotificationProps> {
  static create(
    props: Omit<NotificationProps, "sentAt" | "read">,
    id?: string,
  ): Notification {
    return new Notification(
      { ...props, sentAt: new Date(), read: false },
      id,
    );
  }

  get recipient(): string {
    return this.props.recipient;
  }

  get channel(): NotificationChannel {
    return this.props.channel;
  }

  get message(): string {
    return this.props.message;
  }

  get sentAt(): Date {
    return this.props.sentAt;
  }

  get read(): boolean {
    return this.props.read;
  }

  markAsRead(): void {
    this.props.read = true;
  }
}
